// node scripts/grants/context.mjs scan            what a Finder scan needs (profile, rules, watched,
//                                                 known openings, dismissal reasons, leads to score)
// node scripts/grants/context.mjs grant <id>      one Pipeline grant, its funder, profile, numbers
// node scripts/grants/context.mjs funder <id|name>
// node scripts/grants/context.mjs list            open grants and funders, with ids
import { db, out, fail } from "./db.mjs";
import { loadContext } from "../../lib/grantsImport.js";

const [kind, ...rest] = process.argv.slice(2);
const arg = rest.join(" ").trim();
const c = db();

async function profile() {
  const { data } = await c.from("sprout_profile").select("data").eq("id", "profile").maybeSingle();
  return data?.data || {};
}

try {
  if (kind === "scan") {
    const x = await loadContext(c);
    out({
      today: x.today,
      profile: x.profile,
      rules: x.rules,
      watched: x.funders.filter((f) => f.watched).map((f) => ({ name: f.name, website: f.data?.website || "", cycle: f.data?.cycle || null })),
      known_openings: x.leads.slice(0, 200).map((l) => `${l.funder_name}: ${l.title}`),
      dismissed: x.leads.filter((l) => l.status === "dismissed" && l.reason).slice(0, 40).map((l) => `${l.funder_name}: ${l.title} (dismissed: ${l.reason})`),
      waiting_to_score: x.leads.filter((l) => l.status === "waiting").map((l) => ({ id: l.id, funder: l.funder_name, title: l.title, amount: l.data?.amount_text, deadline: l.data?.deadline, what_they_fund: l.data?.what_they_fund, eligibility: l.data?.eligibility_text })),
    });
  } else if (kind === "grant") {
    if (!arg) fail("give a grant id (grt_…)");
    const { data: g } = await c.from("sprout_grants").select("id,data,updated_at").eq("id", arg).maybeSingle();
    if (!g) fail("no grant with id " + arg);
    let funder = null;
    if (g.data.funder_id) ({ data: funder } = await c.from("sprout_funders").select("*").eq("id", g.data.funder_id).maybeSingle());
    const { chat, ...grant } = g.data;
    out({ grant: { ...grant, id: g.id }, funder, profile: await profile() });
  } else if (kind === "funder") {
    if (!arg) fail("give a funder id (fnd_…) or name");
    let { data: f } = await c.from("sprout_funders").select("*").eq("id", arg).maybeSingle();
    if (!f) ({ data: f } = await c.from("sprout_funders").select("*").ilike("name", `%${arg}%`).limit(1).maybeSingle());
    if (!f) fail("no funder matching " + arg);
    out({ funder: f, profile: await profile() });
  } else if (kind === "list") {
    const [{ data: gs }, { data: fs }] = await Promise.all([
      c.from("sprout_grants").select("id,data"),
      c.from("sprout_funders").select("id,name,watched"),
    ]);
    out({
      grants: (gs || []).map((g) => ({ id: g.id, funder: g.data.funder, name: g.data.grantName, status: g.data.status, deadline: g.data.deadline, questions: (g.data.questions || []).map((q) => ({ id: q.id, question: q.question })) })),
      funders: (fs || []).map((f) => ({ id: f.id, name: f.name, watched: f.watched })),
    });
  } else fail("usage: context.mjs scan | grant <id> | funder <id|name> | list");
} catch (e) { fail(e?.message || String(e)); }
