// POST /api/grants/ai — staff only. Claude for the Grants workspace.
//   { action: "chat",     grantId, messages: [{role,text}], numbers? }  -> { text }
//   { action: "strategy", grantId, numbers? }                          -> { text }  one-sheet
//   { action: "draft",    grantId, questionId, numbers? }              -> { text }  one answer
//   { action: "brief",    funderId }                                   -> { text }  saved to the funder
// The page saves chat, strategy and drafts on the grant itself; the brief is saved here because a
// web-search brief takes a minute or two and should survive the page closing.

import Anthropic from "@anthropic-ai/sdk";
import { requireStaff } from "@/lib/staffAuth";
import { svc } from "@/lib/portalDb";
import { todayNY } from "@/lib/grantsRules";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

const MODEL = "claude-opus-5-5";
const BETAS = ["server-side-fallback-2026-07-01"];

const VOICE = `Write in Sprout Society's voice: warm, plain, specific, peer to peer. Active voice. Never use em dashes (restructure the sentence instead). No hype words. Never invent facts, numbers, names, quotes or outcomes: use only what is in the context below, and where something is missing write a short bracketed placeholder like [number of volunteers] and say what is needed.`;

function profileText(p = {}) {
  return [
    `Organization: ${p.legalName || "Sprout Society"}, 501(c)(3), EIN ${p.ein || ""}, founded ${p.founded || ""}`,
    `Address: ${p.address || ""}. Service area: ${p.serviceArea || ""}`,
    `Budget: ${p.annualBudget || ""}. Staff: ${p.numStaff || ""}. Volunteers: ${p.numVolunteers || ""}`,
    `Contact: ${p.contactName || ""}, ${p.contactTitle || ""}`,
    `Mission: ${p.mission || ""}`,
    `Programs: ${p.programs || ""}`,
    `Who we serve: ${p.population || ""}`,
  ].join("\n");
}

function grantText(g, f) {
  const qs = (g.questions || []).map((q, i) => `Q${i + 1} [id ${q.id}]${q.charLimit ? ` (limit ${q.charLimit} characters)` : ""}: ${q.question}${q.hint ? `\n   Hint: ${q.hint}` : ""}${q.draft ? `\n   Current draft: ${q.draft}` : ""}`).join("\n");
  return [
    `FUNDER: ${g.funder || f?.name || ""}${f?.data?.website ? ` (${f.data.website})` : ""}`,
    f?.data?.what_they_fund ? `What they fund: ${f.data.what_they_fund}` : "",
    `OPENING: ${g.grantName || ""}. Amount: ${g.amount || g.amount_text || "not set"}. Deadline: ${g.deadline || "not set"}. Application: ${g.applicationUrl || ""}`,
    g.framingNotes ? `Framing notes: ${g.framingNotes}` : "",
    g.notes ? `Notes: ${g.notes}` : "",
    g.intake ? `INTAKE (Max's answers):\n${Object.entries(g.intake).filter(([, v]) => v).map(([k, v]) => `- ${k}: ${v}`).join("\n")}` : "",
    g.strategy?.text ? `STRATEGY ONE-SHEET${g.strategy.signed_off ? " (signed off)" : " (draft)"}:\n${g.strategy.text}` : "",
    f?.data?.brief ? `FUNDER RESEARCH BRIEF:\n${f.data.brief}` : (g.funderBrief ? `FUNDER RESEARCH BRIEF:\n${g.funderBrief}` : ""),
    qs ? `APPLICATION QUESTIONS:\n${qs}` : "APPLICATION QUESTIONS: none entered yet.",
  ].filter(Boolean).join("\n\n");
}

async function load(grantId) {
  const db = svc();
  const [{ data: g }, { data: p }] = await Promise.all([
    db.from("sprout_grants").select("data").eq("id", grantId).maybeSingle(),
    db.from("sprout_profile").select("data").eq("id", "profile").maybeSingle(),
  ]);
  if (!g) throw new Error("Grant not found");
  const grant = g.data;
  let funder = null;
  if (grant.funder_id) ({ data: funder } = await db.from("sprout_funders").select("*").eq("id", grant.funder_id).maybeSingle());
  return { grant, funder, profile: p?.data || {} };
}

// Only the text after the last search: earlier text is Claude narrating ("Let me read…").
const textOf = (msg) => {
  const last = msg.content.reduce((at, b, i) => (b.type !== "text" && b.type !== "thinking" ? i : at), -1);
  return msg.content.slice(last + 1).filter((b) => b.type === "text").map((b) => b.text).join("").trim();
};

async function ask(anthropic, { system, messages, effort = "medium", search = false, max = 16000 }) {
  const all = [];
  let msg;
  const convo = [...messages];
  for (let i = 0; i < (search ? 5 : 1); i++) {
    msg = await anthropic.beta.messages.stream({
      model: MODEL, max_tokens: max, betas: BETAS, fallbacks: "default",
      output_config: { effort }, system, messages: convo,
      ...(search ? { tools: [{ type: "web_search_20260209", name: "web_search", max_uses: 15 }] } : {}),
    }).finalMessage();
    all.push(...msg.content);
    if (msg.stop_reason !== "pause_turn") break;
    if (convo[convo.length - 1].role === "assistant") convo.pop();
    convo.push({ role: "assistant", content: [...all] });
  }
  if (msg.stop_reason === "refusal") throw new Error("Claude declined this request");
  return textOf({ content: all });
}

export async function POST(req) {
  const denied = await requireStaff(req);
  if (denied) return denied;
  if (!process.env.ANTHROPIC_API_KEY) return Response.json({ error: "ANTHROPIC_API_KEY is not set" }, { status: 503 });
  const body = await req.json().catch(() => ({}));
  const anthropic = new Anthropic();
  const numbers = typeof body.numbers === "string" && body.numbers.trim() ? `\n\nSPROUT'S CURRENT NUMBERS (from Grant Metrics; use these exact figures):\n${body.numbers.slice(0, 6000)}` : "";

  try {
    if (body.action === "brief") {
      const db = svc();
      const { data: f } = await db.from("sprout_funders").select("*").eq("id", body.funderId).maybeSingle();
      if (!f) return Response.json({ error: "Funder not found" }, { status: 404 });
      const { data: p } = await db.from("sprout_profile").select("data").eq("id", "profile").maybeSingle();
      const text = await ask(anthropic, {
        search: true, effort: "medium",
        system: `You research grant funders for Sprout Society. Today is ${todayNY()}. Use web search for every claim and cite the page (as a plain URL) after each section. Never state anything from memory. Where you cannot find something, say "Not found".`,
        messages: [{ role: "user", content: `Write a Funder Research Brief on ${f.name}${f.data?.website ? ` (${f.data.website})` : ""} for this applicant:\n${profileText(p?.data)}\n\nSections, in this order, short and plain:\n1. Why they fund: the problem they are trying to solve, in one or two sentences.\n2. What they fund: programs, typical award size, multi-year or not, general operating or project.\n3. Who they funded lately: 3 to 6 recent grantees like Sprout (size, borough, focus) and what they have in common.\n4. Fit and go/no-go: honest fit for Sprout, the strongest angle, the biggest risk.\n5. How they talk: words and phrases from their own pages to echo, and words to avoid.\n6. Application mechanics: cycle months, deadline, LOI or full proposal, portal, required attachments.\n7. People: program officers or staff named publicly, and one good question to ask them.` }],
      });
      const data = { ...(f.data || {}), brief: text, brief_at: new Date().toISOString() };
      await db.from("sprout_funders").update({ data, updated_at: new Date().toISOString() }).eq("id", f.id);
      return Response.json({ text });
    }

    const { grant, funder, profile } = await load(body.grantId);
    const context = `${VOICE}\n\nABOUT SPROUT SOCIETY\n${profileText(profile)}${numbers}\n\n${grantText(grant, funder)}`;

    if (body.action === "chat") {
      const msgs = (Array.isArray(body.messages) ? body.messages : []).slice(-30)
        .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.text === "string" && m.text.trim())
        .map((m) => ({ role: m.role, content: m.text.slice(0, 8000) }));
      if (!msgs.length || msgs[msgs.length - 1].role !== "user") return Response.json({ error: "Nothing to send" }, { status: 400 });
      const text = await ask(anthropic, {
        effort: "medium",
        system: `You help Max write a grant application for Sprout Society. Be concise and practical. If he asks for wording, give the wording itself.\n\n${context}`,
        messages: msgs,
      });
      return Response.json({ text });
    }

    if (body.action === "strategy") {
      const text = await ask(anthropic, {
        effort: "high",
        system: context,
        messages: [{ role: "user", content: `Write the strategy one-sheet for this application, under 300 words, as short labeled lines:\nLead with: the one idea the whole application hangs on.\nFrame the ask as: general operating or project, and the amount.\nProof: the 3 strongest facts or numbers we have (only from the context).\nTheir words to echo: 3 to 5 phrases from the funder's own language.\nRisks: what could sink it and how we answer it.\nOpen questions: anything Max must decide or find out before drafting.` }],
      });
      return Response.json({ text });
    }

    if (body.action === "draft") {
      const q = (grant.questions || []).find((x) => x.id === body.questionId);
      if (!q) return Response.json({ error: "Question not found" }, { status: 404 });
      const text = await ask(anthropic, {
        effort: "high",
        system: context,
        messages: [{ role: "user", content: `Draft the answer to this question, following the strategy one-sheet.\nQuestion: ${q.question}${q.hint ? `\nHint: ${q.hint}` : ""}${q.charLimit ? `\nHard limit: ${q.charLimit} characters including spaces. Stay under it.` : ""}\nReply with the answer text only, no heading and no commentary.` }],
      });
      return Response.json({ text });
    }

    if (body.action === "polish") {
      const q = (grant.questions || []).find((x) => x.id === body.questionId);
      const draft = typeof body.text === "string" ? body.text.slice(0, 20000) : "";
      if (!q || !draft.trim()) return Response.json({ error: "Nothing to polish" }, { status: 400 });
      const text = await ask(anthropic, {
        effort: "medium",
        system: context,
        messages: [{ role: "user", content: `Polish this draft answer: tighten it, make it clearer and warmer, keep every fact and number exactly, add nothing new.${q.charLimit ? ` Stay under ${q.charLimit} characters including spaces.` : ""}\nQuestion: ${q.question}\n\nDRAFT:\n${draft}\n\nReply with the polished answer only.` }],
      });
      return Response.json({ text });
    }

    return Response.json({ error: "Unknown action" }, { status: 400 });
  } catch (e) {
    console.error("grants ai failed:", e?.message || e);
    return Response.json({ error: e?.message || "Claude request failed" }, { status: 500 });
  }
}
