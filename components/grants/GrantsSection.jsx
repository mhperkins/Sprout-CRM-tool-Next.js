"use client";
// components/grants/GrantsSection.jsx — the Grants sidebar item (built 2026-12-07 to the wireframe
// docs/wireframes/2026-12-07_grants-finder.html, Full version).
//   Finder    scored cards from /grants scan; Track / Watch funder / Dismiss (reason required)
//   Funders   the lasting record: yearly cycle strip, what they fund, eligibility, brief, openings
//   Pipeline  openings by deadline: Active, Opening soon, Submitted and decided, Missed
//   Workspace one opening: Intake → Strategy → Draft → Sign off (Word copy)
//   Rules     the free filter the import runs before anything reaches the Finder
// 2026-12-09: no Claude API calls from the app (they billed Max's own API account). Every Claude
// button copies a /grants command for Claude Code (.claude/skills/grants), which saves its work
// to the same tables; the Workspace's Reload pulls it in.

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { fetchGrantsAll, fetchScans, fetchGrant, updateLead, saveFunder, createFunder, saveGrant, trackLead, saveRules, grantsApi } from "../../lib/grantsData";
import { SCOPES, TYPES, MONTHS, todayNY, daysBetween, isISO, grantGroup, GRANT_STATUS, STAGES, withDefaults } from "../../lib/grantsRules";
import { grantNumbersText } from "../../lib/grantNumbers";

const fmtDate = (d) => (isISO(d) ? new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "");
const money = (n) => (Number.isFinite(Number(n)) && n !== null && n !== "" ? "$" + Number(n).toLocaleString("en-US") : "");
const ago = (iso) => {
  if (!iso) return "";
  const m = Math.round((Date.now() - Date.parse(iso)) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 36) return `${h} hr ago`;
  return new Date(iso).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
};
const uid = () => Math.random().toString(36).slice(2, 9);

/** Copy a /grants command for Claude Code. */
async function copyCommand(cmd, showToast, after = "") {
  try {
    await navigator.clipboard.writeText(cmd);
    showToast?.(`Copied ${cmd}. Paste it into Claude Code.${after}`);
  } catch {
    showToast?.(`Couldn't copy. Type this in Claude Code: ${cmd}`, "err");
  }
}

const CSS = `
.gr{display:flex;flex-direction:column;gap:14px}
.gr-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.gr-muted{color:var(--g600);font-size:12.5px}
.gr-seg{display:inline-flex;flex-wrap:wrap;gap:2px;background:var(--g100);border-radius:8px;padding:3px}
.gr-seg button{all:unset;cursor:pointer;padding:6px 12px;border-radius:6px;font-size:13px;font-weight:700;color:var(--g600)}
.gr-seg button.on{background:#fff;color:var(--black);box-shadow:var(--sh-sm)}
.gr-seg button:focus-visible{outline:2px solid var(--cyan)}
.gr-scan{display:flex;flex-wrap:wrap;gap:10px;align-items:center;background:var(--cyan-lt);border-radius:9px;padding:10px 14px;font-size:13px}
.gr-scan.err{background:var(--fuchsia-lt)}
.gr-dot{width:9px;height:9px;border-radius:50%;background:var(--cyan);animation:grp 1.2s infinite}
@keyframes grp{50%{opacity:.25}}
@media (prefers-reduced-motion:reduce){.gr-dot{animation:none}}
.gr-card{background:#fff;border:1px solid var(--g200);border-radius:10px;padding:14px 16px;display:grid;grid-template-columns:58px minmax(0,1fr) auto;gap:6px 16px;align-items:start;box-shadow:var(--sh-sm)}
.gr-score{width:58px;height:58px;border-radius:9px;background:var(--g100);display:grid;place-items:center;font-weight:900;font-size:21px;font-variant-numeric:tabular-nums;color:var(--g800)}
.gr-score.hi{background:var(--cyan);color:#06262d}.gr-score.mid{background:var(--banana-lt)}
.gr-card h4{margin:0;font-size:15.5px;font-weight:900}
.gr-meta{color:var(--g600);font-size:12.5px;margin-top:2px}
.gr-angle{font-size:13.5px;margin-top:6px;line-height:1.5}
.gr-act{display:flex;flex-direction:column;gap:6px;min-width:128px}
.gr-chip{font-size:11px;font-weight:700;background:var(--g100);border-radius:999px;padding:2px 9px;white-space:nowrap}
.gr-chip.ok{background:var(--acid-lt)}.gr-chip.warn{background:var(--banana-lt)}.gr-chip.bad{background:var(--fuchsia-lt)}
.gr-elig{display:flex;flex-direction:column;gap:2px;margin-top:6px;font-size:12.5px}
.gr-dis{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:var(--g50);border:1px solid var(--g200);border-radius:8px;padding:8px}
.gr-dis input{flex:1 1 260px}
.gr-empty{border:2px dashed var(--g200);border-radius:12px;padding:30px;text-align:center;color:var(--g600)}
.gr-empty b{color:var(--black);display:block;margin-bottom:4px;font-size:15px}
.gr-grid2{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:14px;align-items:start}
.gr-box{background:#fff;border:1px solid var(--g200);border-radius:10px;padding:14px}
.gr-box h5{margin:0 0 8px;font-size:12px;font-weight:900;color:var(--g600);text-transform:none}
.gr-cyc{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:3px}
.gr-cyc button,.gr-cyc span{all:unset;cursor:pointer;font-size:11px;text-align:center;padding:8px 0;background:var(--g100);border-radius:4px;color:var(--g600)}
.gr-cyc .open{background:var(--cyan);color:#06262d;font-weight:900}
.gr-cyc .due{background:var(--fuchsia);color:#fff;font-weight:900}
.gr-cyc .now{outline:2px solid var(--black);outline-offset:-2px}
.gr-cyc.small span{padding:3px 0;font-size:9px;cursor:default}
.gr-list{display:flex;flex-direction:column}
.gr-li{all:unset;cursor:pointer;display:flex;gap:10px;align-items:center;padding:9px 10px;border-bottom:1px solid var(--g100);font-size:13.5px}
.gr-li:hover{background:var(--g50)}.gr-li.on{background:var(--cyan-lt)}
.gr-li .grow{flex:1;min-width:0}
.gr-tbl{width:100%;border-collapse:collapse;font-size:13px}
.gr-tbl th{text-align:left;color:var(--g600);font-size:11.5px;font-weight:700;padding:7px 8px;border-bottom:1px solid var(--g200)}
.gr-tbl td{padding:9px 8px;border-bottom:1px solid var(--g100);vertical-align:top}
.gr-tbl td.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.gr-tbl tr.grp td{background:var(--g50);font-weight:900;font-size:12.5px}
.gr-tbl tr.click{cursor:pointer}.gr-tbl tr.click:hover td{background:var(--cyan-lt)}
.gr-days{display:inline-block;font-size:11px;font-weight:900;border-radius:999px;padding:1px 8px;background:var(--g100);margin-right:6px}
.gr-days.soon{background:var(--fuchsia);color:#fff}.gr-days.mid{background:var(--banana)}
.gr-steps{display:flex;flex-wrap:wrap;gap:4px}
.gr-steps button{all:unset;cursor:pointer;flex:1 1 100px;text-align:center;font-size:12.5px;font-weight:700;padding:8px 4px;background:var(--g100);border-radius:7px;color:var(--g600)}
.gr-steps button.done{background:var(--g200);color:var(--black)}.gr-steps button.on{background:var(--cyan);color:#06262d}
.gr-q{border:1px solid var(--g200);border-radius:9px;padding:12px;background:#fff;display:flex;flex-direction:column;gap:8px}
.gr-q textarea{min-height:120px}
.gr-count{font-size:11.5px;font-variant-numeric:tabular-nums;color:var(--g600)}.gr-count.over{color:var(--fuchsia);font-weight:900}
.gr-chat{display:flex;flex-direction:column;gap:8px;max-height:560px;overflow-y:auto;padding-right:2px}
.gr-msg{border-radius:9px;padding:9px 11px;font-size:13.5px;line-height:1.5;white-space:pre-wrap;max-width:94%}
.gr-msg.user{background:var(--g100);align-self:flex-end}.gr-msg.assistant{background:var(--cyan-lt);align-self:flex-start}
.gr-pre{white-space:pre-wrap;font-size:13.5px;line-height:1.55}
.gr-check{display:flex;gap:8px;align-items:center;font-size:13.5px;padding:3px 0}
.gr-check input{width:18px;height:18px}
.gr-busy{opacity:.6;pointer-events:none}
@media(max-width:900px){.gr-grid2{grid-template-columns:minmax(0,1fr)}}
@media(max-width:640px){.gr-card{grid-template-columns:48px minmax(0,1fr)}.gr-score{width:48px;height:48px;font-size:17px}.gr-act{grid-column:1/-1;flex-direction:row;flex-wrap:wrap}
 .gr-tbl.stack thead{display:none}.gr-tbl.stack tr{display:grid;padding:6px 0;border-bottom:1px solid var(--g100)}.gr-tbl.stack td{border:0;padding:2px 8px}.gr-tbl.stack td.n{text-align:left}}
`;

/* ─── shared bits ─────────────────────────────────────────────────────────── */

function DueBadge({ deadline, rolling }) {
  if (rolling && !deadline) return <span className="gr-days">Rolling</span>;
  if (!isISO(deadline)) return <span className="gr-muted">No date yet</span>;
  const d = daysBetween(todayNY(), deadline);
  const cls = d < 0 ? "" : d <= 30 ? "soon" : d <= 60 ? "mid" : "";
  return <span><span className={`gr-days ${cls}`}>{d < 0 ? "Passed" : d === 0 ? "Today" : `${d} days`}</span>{fmtDate(deadline)}</span>;
}

function CycleStrip({ cycle, onChange, small }) {
  const open = new Set(cycle?.open || []), due = new Set(cycle?.due || []);
  const nowM = Number(todayNY().slice(5, 7));
  const click = (m) => {
    if (!onChange) return;
    const o = new Set(open), d = new Set(due);
    if (d.has(m)) d.delete(m); else if (o.has(m)) { o.delete(m); d.add(m); } else o.add(m);
    onChange({ open: [...o].sort((a, b) => a - b), due: [...d].sort((a, b) => a - b) });
  };
  return (
    <span className={`gr-cyc ${small ? "small" : ""}`} aria-label="Yearly cycle">
      {MONTHS.map((n, i) => {
        const m = i + 1;
        const cls = [due.has(m) ? "due" : open.has(m) ? "open" : "", m === nowM ? "now" : ""].join(" ");
        // Read-only strips sit inside a list button, so they use spans (no button inside a button).
        if (!onChange) return <span key={m} className={cls}>{small ? n[0] : n}</span>;
        return <button key={m} type="button" className={cls} onClick={() => click(m)} title="Click: open → due → off">{n}</button>;
      })}
    </span>
  );
}

/** Months until the next open or due month (0 = this month), or null. */
function nextCycle(cycle) {
  const nowM = Number(todayNY().slice(5, 7));
  const dist = (m) => (m - nowM + 12) % 12;
  const o = (cycle?.open || []).map(dist), d = (cycle?.due || []).map(dist);
  return { open: o.length ? Math.min(...o) : null, due: d.length ? Math.min(...d) : null };
}

function cycleNote(cycle) {
  const n = nextCycle(cycle);
  if (n.open === null && n.due === null) return "Cycle not known yet. Click months to set it.";
  const m = (k) => MONTHS[(Number(todayNY().slice(5, 7)) - 1 + k) % 12];
  const parts = [];
  if (n.open !== null) parts.push(n.open === 0 ? "Open this month" : `Opens in ${m(n.open)}`);
  if (n.due !== null) parts.push(n.due === 0 ? "Due this month" : `Due in ${m(n.due)}`);
  return parts.join(" · ");
}

/* ─── Finder ──────────────────────────────────────────────────────────────── */

function LeadCard({ lead, funder, onTrack, onWatch, onDismiss, onRestore, busy }) {
  const d = lead.data || {};
  const [dis, setDis] = useState(false);
  const [why, setWhy] = useState("");
  const s = lead.score;
  const link = d.link;
  return (
    <div className={`gr-card ${busy ? "gr-busy" : ""}`}>
      <div className={`gr-score ${s >= 75 ? "hi" : s >= 60 ? "mid" : ""}`} title="Fit score">{s ?? "–"}</div>
      <div>
        <h4>{lead.funder_name}</h4>
        <div className="gr-meta">{lead.title}{d.amount_text ? ` · ${d.amount_text}` : ""}</div>
        <div className="gr-row" style={{ marginTop: 6 }}>
          <DueBadge deadline={d.deadline} rolling={d.rolling} />
          {(d.tags || []).map((t) => <span key={t} className="gr-chip">{t}</span>)}
          {link?.ok === true && <span className="gr-chip ok">✓ Link checked live {new Date(link.checked_at).toLocaleDateString("en-US", { month: "numeric", day: "numeric" })}</span>}
          {link?.ok === null && <span className="gr-chip warn">Site blocks checks: open it to confirm</span>}
          {link?.ok === false && <span className="gr-chip bad">{link.note}</span>}
          {funder?.watched && <span className="gr-chip">Watched funder</span>}
        </div>
        {d.angle && <div className="gr-angle"><b>Angle:</b> {d.angle}</div>}
        {lead.status === "filtered" && <div className="gr-angle"><b>Filtered:</b> {lead.reason}</div>}
        {lead.status === "dismissed" && <div className="gr-angle"><b>Dismissed:</b> {lead.reason}</div>}
        {(d.eligibility || []).length > 0 && (
          <div className="gr-elig">
            {d.eligibility.map((e, i) => <div key={i}>{e.ok === "yes" ? "✓" : e.ok === "no" ? "✗" : "?"} {e.text}</div>)}
          </div>
        )}
        {lead.url && <div style={{ marginTop: 6 }}><a href={lead.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13 }}>Open the application page ↗</a></div>}
      </div>
      <div className="gr-act">
        {lead.status === "review" || lead.status === "waiting" ? <>
          <button className="btn btn-blk btn-sm" onClick={onTrack}>Track</button>
          {!funder?.watched && <button className="btn btn-ghost btn-sm" onClick={onWatch}>Watch funder</button>}
          <button className="btn btn-ghost btn-sm" onClick={() => setDis((v) => !v)}>Dismiss</button>
        </> : lead.status === "tracked" ? <span className="gr-chip ok">Tracked</span>
          : <button className="btn btn-ghost btn-sm" onClick={onRestore}>Move to review</button>}
      </div>
      {dis && (
        <form className="gr-dis" onSubmit={(e) => { e.preventDefault(); if (why.trim().length < 3) return; onDismiss(why.trim()); }}>
          <input className="fi" autoFocus aria-label="Why dismiss this?" value={why} onChange={(e) => setWhy(e.target.value)}
            placeholder="Why not? This teaches the next scan (e.g. they only fund youth programs)" />
          <button className="btn btn-blk btn-sm" disabled={why.trim().length < 3}>Dismiss with reason</button>
          <span className="gr-muted">A reason is required.</span>
        </form>
      )}
    </div>
  );
}

function Finder({ data, reload, showToast, setView, scanning }) {
  const [tab, setTab] = useState("review");
  const [sort, setSort] = useState("score");
  const [shown, setShown] = useState(10);
  const [busyId, setBusyId] = useState(null);
  const fById = useMemo(() => new Map(data.funders.map((f) => [f.id, f])), [data.funders]);
  const groups = useMemo(() => {
    const g = { review: [], filtered: [], dismissed: [], tracked: [] };
    for (const l of data.leads) (l.status === "waiting" ? g.review : g[l.status])?.push(l);
    return g;
  }, [data.leads]);
  const list = useMemo(() => {
    const arr = [...(groups[tab] || [])];
    if (sort === "score") arr.sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
    else arr.sort((a, b) => (a.data?.deadline || "9999").localeCompare(b.data?.deadline || "9999"));
    return arr;
  }, [groups, tab, sort]);
  useEffect(() => setShown(10), [tab, sort]);

  const lastDone = data.scans.find((s) => s.status === "done");
  const lastFail = data.scans.find((s) => s.status === "failed");
  const failNewer = lastFail && (!lastDone || lastFail.started_at > lastDone.started_at);
  const watchedN = data.funders.filter((f) => f.watched).length;

  const act = async (lead, fn, msg) => {
    setBusyId(lead.id);
    const r = await fn();
    setBusyId(null);
    if (r?.error) return showToast(r.error, "err");
    showToast(msg);
    reload();
  };

  return (
    <div className="gr">
      <div className="pg-hd">
        <div><div className="pg-ttl">Finder</div>
          <div className="pg-sub">{lastDone ? `Last scan ${ago(lastDone.finished_at || lastDone.started_at)}` : "No scan yet"} · {watchedN} funders watched · scans run in Claude Code</div></div>
        <div className="gr-row">
          <button className="btn btn-ghost" onClick={() => setView("grules")}>Rules</button>
          <button className="btn btn-ghost" onClick={reload}>Refresh</button>
          <button className="btn btn-blk" onClick={() => copyCommand("/grants scan", showToast, " Then click Refresh here.")}>Copy scan command</button>
        </div>
      </div>

      {scanning.length > 0 && (
        <div className="gr-scan" role="status"><span className="gr-dot" />
          Claude Code is importing a scan (started {ago(scanning[0].started_at)}). This page updates when it finishes.
        </div>
      )}
      {!scanning.length && failNewer && (
        <div className="gr-scan err" role="alert">The last import stopped: {lastFail.error || "unknown error"}. Run /grants scan in Claude Code again.</div>
      )}

      <div className="gr-row">
        <div className="gr-seg" role="tablist">
          {[["review", "To review"], ["filtered", "Filtered out by rule"], ["dismissed", "Dismissed"], ["tracked", "Tracked"]].map(([id, label]) =>
            <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? "on" : ""} onClick={() => setTab(id)}>{label} ({groups[id].length})</button>)}
        </div>
        <span className="gr-muted" style={{ marginLeft: "auto" }}>Sort</span>
        <div className="gr-seg">
          <button className={sort === "score" ? "on" : ""} onClick={() => setSort("score")}>Score</button>
          <button className={sort === "deadline" ? "on" : ""} onClick={() => setSort("deadline")}>Deadline</button>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="gr-empty">
          {tab === "review" ? <><b>Nothing new to review.</b>{lastDone ? `The last scan found no new openings that passed the rules.` : "Run the first scan to find openings."} Copy the scan command and paste it into Claude Code.
            <div className="gr-row" style={{ justifyContent: "center", marginTop: 12 }}>
              <button className="btn btn-blk" onClick={startScan} disabled={scanning.length > 0}>Scan now</button>
              <button className="btn btn-ghost" onClick={() => setView("gfunders")}>Watch a funder</button>
            </div></>
            : <><b>None here.</b>{tab === "filtered" ? "Openings the rules drop show up here with the reason, so a rule that is too strict is easy to spot." : tab === "dismissed" ? "Dismissed openings keep your reason; the next scan reads them." : "Tracked openings move to Pipeline."}</>}
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {list.slice(0, shown).map((l) => (
            <LeadCard key={l.id} lead={l} funder={fById.get(l.funder_id)} busy={busyId === l.id}
              onTrack={() => act(l, () => trackLead(l, fById.get(l.funder_id)), "Tracked: it's in Pipeline ✓")}
              onWatch={() => { const f = fById.get(l.funder_id); if (f) act(l, () => saveFunder({ ...f, watched: true }), `Watching ${f.name} ✓`); }}
              onDismiss={(why) => act(l, () => updateLead(l.id, { status: "dismissed", reason: why, decided_at: new Date().toISOString() }), "Dismissed. The next scan will read your reason.")}
              onRestore={() => act(l, () => updateLead(l.id, { status: l.score == null ? "waiting" : "review", reason: null, decided_at: null }), "Moved to review")}
            />
          ))}
          {list.length > shown && <div className="gr-row" style={{ justifyContent: "center" }}><button className="btn btn-ghost" onClick={() => setShown((n) => n + 10)}>Show 10 more ({list.length - shown} left)</button></div>}
        </div>
      )}
    </div>
  );
}

/* ─── Funders ─────────────────────────────────────────────────────────────── */

function Funders({ data, reload, showToast, orgs, openGrant, selected, setSelected }) {
  const [q, setQ] = useState("");
  const [only, setOnly] = useState("watched");
  const [adding, setAdding] = useState(false);
  const [nf, setNf] = useState({ name: "", website: "" });
  const list = data.funders.filter((f) => (only === "all" || f.watched) && f.name.toLowerCase().includes(q.toLowerCase()));
  const f = data.funders.find((x) => x.id === selected) || null;
  const [draft, setDraft] = useState(null);
  useEffect(() => setDraft(f ? JSON.parse(JSON.stringify(f)) : null), [f?.id, f?.updated_at]); // eslint-disable-line

  const leadsFor = (id) => data.leads.filter((l) => l.funder_id === id);
  const grantsFor = (id) => data.grants.filter((g) => g.funder_id === id);
  const save = async (next, msg = "Saved ✓") => {
    setDraft(next);
    const r = await saveFunder(next);
    if (r.error) return showToast(r.error, "err");
    showToast(msg);
    reload();
  };
  const setData = (k, v) => setDraft((d) => ({ ...d, data: { ...d.data, [k]: v } }));
  const blurSave = () => draft && JSON.stringify(draft) !== JSON.stringify(f) && save(draft);

  const add = async (e) => {
    e.preventDefault();
    if (!nf.name.trim()) return;
    const r = await createFunder(nf.name, nf.website.trim());
    if (r.error) return showToast(r.error, "err");
    setAdding(false); setNf({ name: "", website: "" }); setOnly("watched");
    showToast(`Watching ${r.funder.name}. The next scan checks it.`);
    await reload(); setSelected(r.funder.id);
  };
  const brief = () => copyCommand(`/grants brief ${f.id}`, showToast, " Click Refresh when it's saved.");
  const startApp = async () => {
    const g = { id: `grt_${f.id.replace(/^fnd_/, "")}_${uid()}`, funder: f.name, funder_id: f.id, grantName: `${f.name} application ${todayNY().slice(0, 4)}`, status: "not_started", stage: "intake", applicationUrl: f.data?.website || "", questions: [], tasks: [], createdAt: new Date().toISOString() };
    const r = await saveGrant(g);
    if (r.error) return showToast(r.error, "err");
    await reload(); openGrant(g.id);
  };

  const topLead = f ? leadsFor(f.id).filter((l) => l.score != null).sort((a, b) => b.score - a.score)[0] : null;
  const funderOrgs = [...orgs].sort((a, b) => ((b.category === "funder") - (a.category === "funder")) || (a.name || "").localeCompare(b.name || ""));

  return (
    <div className="gr">
      <div className="pg-hd">
        <div><div className="pg-ttl">Funders</div><div className="pg-sub">Each funder is the lasting record. Watched funders are checked on every scan.</div></div>
        <button className="btn btn-blk" onClick={() => setAdding((v) => !v)}>+ Watch a funder</button>
      </div>
      {adding && (
        <form className="gr-box gr-row" onSubmit={add}>
          <input className="fi" style={{ flex: "1 1 220px" }} placeholder="Funder name" aria-label="Funder name" value={nf.name} onChange={(e) => setNf({ ...nf, name: e.target.value })} autoFocus />
          <input className="fi" style={{ flex: "1 1 220px" }} placeholder="Website (optional)" aria-label="Website" value={nf.website} onChange={(e) => setNf({ ...nf, website: e.target.value })} />
          <button className="btn btn-blk" disabled={!nf.name.trim()}>Add and watch</button>
        </form>
      )}
      <div className="gr-grid2" style={{ gridTemplateColumns: "minmax(0,0.8fr) minmax(0,1.6fr)" }}>
        <div className="gr-box" style={{ padding: 0 }}>
          <div className="gr-row" style={{ padding: 10 }}>
            <input className="fi" style={{ flex: 1 }} placeholder="Search funders" aria-label="Search funders" value={q} onChange={(e) => setQ(e.target.value)} />
            <div className="gr-seg"><button className={only === "watched" ? "on" : ""} onClick={() => setOnly("watched")}>Watched</button><button className={only === "all" ? "on" : ""} onClick={() => setOnly("all")}>All</button></div>
          </div>
          <div className="gr-list">
            {list.length === 0 && <div className="gr-muted" style={{ padding: 14 }}>{only === "watched" ? "No watched funders match. Switch to All or watch one." : "No funders match."}</div>}
            {list.map((x) => (
              <button key={x.id} className={`gr-li ${x.id === selected ? "on" : ""}`} onClick={() => setSelected(x.id)}>
                <span aria-hidden>{x.watched ? "★" : "☆"}</span>
                <span className="grow"><b>{x.name}</b><span style={{ display: "block", marginTop: 4 }}><CycleStrip cycle={x.data?.cycle} small /></span></span>
                <span className="gr-muted">{grantsFor(x.id).length || ""}</span>
              </button>
            ))}
          </div>
        </div>

        {!draft ? (
          <div className="gr-empty"><b>Pick a funder</b>See its yearly cycle, what it funds, how Sprout fits, and every opening.</div>
        ) : (
          <div className="gr" style={{ gap: 12 }}>
            <div className="gr-row">
              <h3 style={{ margin: 0, fontSize: 20, fontWeight: 900, marginRight: "auto" }}>{draft.name}</h3>
              {topLead && <span className="gr-chip">Fit {topLead.score}</span>}
              <button className="btn btn-ghost btn-sm" onClick={() => save({ ...draft, watched: !draft.watched }, draft.watched ? "No longer watched" : "Watching ✓")}>{draft.watched ? "★ Watched" : "☆ Watch"}</button>
              <button className="btn btn-blk btn-sm" onClick={startApp}>Start an application</button>
            </div>
            <div className="gr-box">
              <h5>Yearly cycle</h5>
              <CycleStrip cycle={draft.data?.cycle} onChange={(c) => save({ ...draft, data: { ...draft.data, cycle: c } }, "Cycle saved ✓")} />
              <div className="gr-muted" style={{ marginTop: 8 }}>{cycleNote(draft.data?.cycle)} · <span style={{ color: "var(--cyan)" }}>■</span> open <span style={{ color: "var(--fuchsia)" }}>■</span> due</div>
            </div>
            <div className="gr-grid2">
              <div className="gr" style={{ gap: 12 }}>
                <div className="gr-box">
                  <h5>What they fund</h5>
                  <textarea className="fta" rows={3} value={draft.data?.what_they_fund || ""} onChange={(e) => setData("what_they_fund", e.target.value)} onBlur={blurSave} aria-label="What they fund" />
                  <div className="fl" style={{ marginTop: 8 }}>Website</div>
                  <input className="fi" value={draft.data?.website || ""} onChange={(e) => setData("website", e.target.value)} onBlur={blurSave} aria-label="Website" />
                  {draft.data?.website && <a href={draft.data.website} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13 }}>Open ↗</a>}
                </div>
                <div className="gr-box">
                  <h5>Openings</h5>
                  {grantsFor(draft.id).length === 0 && leadsFor(draft.id).length === 0 ? <div className="gr-muted">None yet. Start an application, or wait for a scan to find one.</div> : (
                    <table className="gr-tbl stack"><thead><tr><th>Opening</th><th>Status</th><th>Due</th></tr></thead><tbody>
                      {grantsFor(draft.id).map((g) => <tr key={g.id} className="click" onClick={() => openGrant(g.id)}><td>{g.grantName}</td><td>{GRANT_STATUS.find((s) => s.id === g.status)?.label || g.status}</td><td>{fmtDate(g.deadline) || "–"}</td></tr>)}
                      {leadsFor(draft.id).filter((l) => l.status !== "tracked").map((l) => <tr key={l.id}><td>{l.title}</td><td>Finder: {l.status}</td><td>{fmtDate(l.data?.deadline) || (l.data?.rolling ? "Rolling" : "–")}</td></tr>)}
                    </tbody></table>
                  )}
                </div>
                <div className="gr-box">
                  <h5>Research brief {draft.data?.brief_at && <span className="gr-muted">· {ago(draft.data.brief_at)}</span>}</h5>
                  {draft.data?.brief ? <div className="gr-pre">{draft.data.brief}</div> : <div className="gr-muted">Not written yet. Claude reads their site and recent grantees: why they fund, who they funded, how they talk, how to apply.</div>}
                  <div className="gr-row" style={{ marginTop: 10 }}><button className="btn btn-ghost btn-sm" onClick={brief}>{draft.data?.brief ? "Copy command: redo the brief" : "Copy command: research brief"}</button><button className="btn btn-ghost btn-sm" onClick={reload}>Refresh</button></div>
                </div>
              </div>
              <div className="gr" style={{ gap: 12 }}>
                <div className="gr-box">
                  <h5>Eligibility vs Sprout</h5>
                  {topLead?.data?.eligibility?.length ? topLead.data.eligibility.map((e, i) => <div key={i} className="gr-check">{e.ok === "yes" ? "✓" : e.ok === "no" ? "✗" : "?"} {e.text}</div>)
                    : <div className="gr-muted">Filled in by the scan when it scores one of their openings.</div>}
                  {topLead?.data?.eligibility_text && <div className="gr-muted" style={{ marginTop: 6 }}>{topLead.data.eligibility_text}</div>}
                </div>
                <div className="gr-box">
                  <h5>In the CRM</h5>
                  <select className="fi" value={draft.org_id || ""} onChange={(e) => save({ ...draft, org_id: e.target.value || null }, "Linked ✓")} aria-label="Linked organization">
                    <option value="">Not linked to an organization</option>
                    {funderOrgs.map((o) => <option key={o.id} value={o.id}>{o.name}{o.category === "funder" ? " (Funder)" : ""}</option>)}
                  </select>
                  <div className="gr-muted" style={{ marginTop: 6 }}>Link the funder to its organization in People to keep program officers and touchpoints there.</div>
                </div>
                <div className="gr-box">
                  <h5>Notes</h5>
                  <textarea className="fta" rows={4} value={draft.data?.notes || ""} onChange={(e) => setData("notes", e.target.value)} onBlur={blurSave} aria-label="Notes" placeholder="Program officer, past conversations, anything worth remembering" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Pipeline ────────────────────────────────────────────────────────────── */

const NEXT_STEP = { intake: "Fill the intake", strategy: "Sign off the one-sheet", draft: "Draft the answers", signoff: "Submit it" };

function Pipeline({ data, openGrant, setSelectedFunder, setView, reload, showToast }) {
  const [showMissed, setShowMissed] = useState(false);
  const today = todayNY();
  const g = { active: [], submitted: [], missed: [] };
  for (const x of data.grants) g[grantGroup(x, today)].push(x);
  const byDue = (a, b) => (a.deadline || "9999").localeCompare(b.deadline || "9999");
  g.active.sort(byDue); g.submitted.sort(byDue); g.missed.sort((a, b) => (b.deadline || "").localeCompare(a.deadline || ""));
  const activeFunders = new Set(g.active.map((x) => x.funder_id));
  const soon = data.funders.filter((f) => f.watched && !activeFunders.has(f.id)).map((f) => ({ f, n: nextCycle(f.data?.cycle) }))
    .filter(({ n }) => (n.open !== null && n.open <= 3) || (n.due !== null && n.due <= 3))
    .sort((a, b) => Math.min(a.n.open ?? 99, a.n.due ?? 99) - Math.min(b.n.open ?? 99, b.n.due ?? 99));
  const asked = g.active.reduce((t, x) => t + (Number(x.amount) || 0), 0);
  const nextDue = g.active.find((x) => isISO(x.deadline));

  const addOpening = async () => {
    const id = `grt_manual_${uid()}`;
    const r = await saveGrant({ id, funder: "", grantName: "New opening", status: "not_started", stage: "intake", questions: [], tasks: [], createdAt: new Date().toISOString() });
    if (r.error) return showToast(r.error, "err");
    await reload(); openGrant(id);
  };

  const row = (x) => (
    <tr key={x.id} className="click" onClick={() => openGrant(x.id)}>
      <td><b>{x.funder || "No funder yet"}</b> · {x.grantName}</td>
      <td>{x.status === "submitted" || x.status === "awarded" || x.status === "rejected" ? GRANT_STATUS.find((s) => s.id === x.status)?.label : STAGES.find((s) => s.id === (x.stage || "intake"))?.label}</td>
      <td><DueBadge deadline={x.deadline} rolling={x.rolling} /></td>
      <td className="n">{money(x.amount) || x.amount_text || "–"}</td>
      <td>{x.status === "awarded" ? `Awarded ${money(x.awarded_amount) || ""}` : x.status === "submitted" ? (x.check_back ? `Check back ${fmtDate(x.check_back)}` : "Waiting to hear") : NEXT_STEP[x.stage || "intake"]}</td>
    </tr>
  );

  return (
    <div className="gr">
      <div className="pg-hd">
        <div><div className="pg-ttl">Pipeline</div>
          <div className="pg-sub">{g.active.length} active · {money(asked) || "$0"} asked{nextDue ? ` · next due ${fmtDate(nextDue.deadline)}` : ""}</div></div>
        <button className="btn btn-ghost" onClick={addOpening}>+ Add an opening</button>
      </div>
      {data.grants.length === 0 && soon.length === 0 ? (
        <div className="gr-empty"><b>No openings yet.</b>Run a scan in Finder, or start an application from a funder you already know.
          <div className="gr-row" style={{ justifyContent: "center", marginTop: 12 }}><button className="btn btn-blk" onClick={() => setView("gfinder")}>Go to Finder</button></div></div>
      ) : (
        <div className="gr-box" style={{ padding: 0, overflowX: "auto" }}>
          <table className="gr-tbl stack">
            <thead><tr><th>Funder · opening</th><th>Stage</th><th>Due</th><th className="n">Ask</th><th>Next step</th></tr></thead>
            <tbody>
              <tr className="grp"><td colSpan={5}>Active ({g.active.length})</td></tr>
              {g.active.length ? g.active.map(row) : <tr><td colSpan={5} className="gr-muted">Nothing active. Track an opening in Finder.</td></tr>}
              <tr className="grp"><td colSpan={5}>Opening soon: watched funders ({soon.length})</td></tr>
              {soon.length ? soon.map(({ f, n }) => (
                <tr key={f.id} className="click" onClick={() => { setSelectedFunder(f.id); setView("gfunders"); }}>
                  <td><b>{f.name}</b></td><td>Not started</td><td colSpan={2}>{cycleNote(f.data?.cycle)}</td><td>Look at their next cycle</td>
                </tr>)) : <tr><td colSpan={5} className="gr-muted">No watched funder opens or closes in the next 3 months, as far as their cycles are set.</td></tr>}
              <tr className="grp"><td colSpan={5}>Submitted and decided ({g.submitted.length})</td></tr>
              {g.submitted.length ? g.submitted.map(row) : <tr><td colSpan={5} className="gr-muted">None yet. Submitted openings wait here until you hear back.</td></tr>}
              <tr className="grp click" onClick={() => setShowMissed((v) => !v)}><td colSpan={5}>Missed ({g.missed.length}) · {showMissed ? "hide" : "show"}</td></tr>
              {showMissed && g.missed.map(row)}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ─── Workspace ───────────────────────────────────────────────────────────── */

const INTAKE = [
  ["ask", "How much are we asking for, and for what?"],
  ["feature", "Which program or story should lead?"],
  ["format", "Letter of inquiry or full proposal? Any portal account needed?"],
  ["attachments", "Attachments they ask for (budget, 990, board list, letters)"],
  ["notes", "Anything else Claude should know"],
];

function Workspace({ grant, data, back, reload, showToast, events, contacts, orgs, profile, goFunder }) {
  const [g, setG] = useState(grant);
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState(null);
  const [numbers, setNumbers] = useState(null);
  const [stale, setStale] = useState(false);
  const timer = useRef(null);
  const latest = useRef(g);
  latest.current = g;
  const base = useRef(grant.updatedAt || null); // the version this page last loaded or saved
  const funder = data.funders.find((f) => f.id === g.funder_id);

  // Claude Code saves to this grant from outside the page. Never write over its work: if the
  // database copy changed since this page last loaded or saved, stop and ask for a Reload.
  const persist = useCallback(async (next) => {
    setSaving(true);
    const cur = await fetchGrant(next.id);
    if (!cur.error && (cur.grant.updatedAt || null) !== base.current) {
      setSaving(false);
      setStale(true);
      showToast("Claude Code changed this grant. Click Reload to see it (your last edit wasn't saved).", "err");
      return { error: "stale" };
    }
    const r = await saveGrant(next);
    setSaving(false);
    if (r.error) showToast("Save failed: " + r.error, "err");
    else base.current = r.grant.updatedAt;
    return r;
  }, [showToast]);
  const update = (patch, now = false) => {
    const next = { ...latest.current, ...patch };
    setG(next);
    clearTimeout(timer.current);
    if (stale) return; // saving waits for Reload
    if (now) persist(next); else timer.current = setTimeout(() => persist(latest.current), 700);
  };
  useEffect(() => () => { clearTimeout(timer.current); persist(latest.current); reload(); }, []); // eslint-disable-line

  const stage = g.stage || "intake";
  const stageIdx = STAGES.findIndex((s) => s.id === stage);
  const getNumbers = async () => {
    if (numbers) return numbers;
    const t = await grantNumbersText({ events, contacts, orgs, profile });
    setNumbers(t);
    return t;
  };
  /** Save the page plus a fresh Grant Metrics snapshot (Claude Code reads it), then copy the command. */
  const claude = async (cmd, key) => {
    clearTimeout(timer.current);
    setBusy(key);
    const nums = await getNumbers().catch(() => "");
    const next = { ...latest.current, ...(nums ? { numbers: { text: nums, at: new Date().toISOString() } } : {}) };
    setG(next);
    const r = await persist(next);
    setBusy(null);
    if (r?.error) return;
    await copyCommand(cmd, showToast, " Click Reload here when it's done.");
  };
  const refresh = async () => {
    clearTimeout(timer.current);
    setBusy("reload");
    const r = await fetchGrant(g.id);
    setBusy(null);
    if (r.error) return showToast(r.error, "err");
    base.current = r.grant.updatedAt || null;
    latest.current = r.grant;
    setG(r.grant);
    setStale(false);
    showToast("Reloaded ✓");
  };

  const setQ = (id, patch, now) => update({ questions: (g.questions || []).map((q) => (q.id === id ? { ...q, ...patch } : q)) }, now);
  const addQ = () => update({ questions: [...(g.questions || []), { id: uid(), question: "", hint: "", charLimit: null, draft: "", versions: [] }] }, true);
  const delQ = (id) => update({ questions: (g.questions || []).filter((q) => q.id !== id) }, true);
  const saveVersion = (q) => setQ(q.id, { versions: [...(q.versions || []), { at: new Date().toISOString(), text: q.draft || "" }] }, true);

  const runStrategy = () => claude(`/grants strategy ${g.id}`, "strategy");
  const runDraft = (q) => claude(`/grants draft ${g.id} ${q.id}`, "draft:" + q.id);
  const runPolish = (q) => claude(`/grants polish ${g.id} ${q.id}`, "polish:" + q.id);
  const insertNumbers = async (q) => {
    setBusy("nums:" + q.id);
    try { const t = await getNumbers(); setQ(q.id, { draft: (q.draft ? q.draft + "\n\n" : "") + t }, true); showToast("Grant Metrics numbers added"); }
    catch { showToast("Couldn't load the numbers", "err"); }
    setBusy(null);
  };

  const wordCopy = async () => {
    setBusy("word");
    try {
      const { Document, Packer, Paragraph, HeadingLevel, TextRun } = await import("docx");
      const kids = [
        new Paragraph({ text: `${g.funder || ""}: ${g.grantName || ""}`, heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ children: [new TextRun({ text: [g.deadline ? `Due ${fmtDate(g.deadline)}` : "", money(g.amount) ? `Ask ${money(g.amount)}` : "", g.applicationUrl || ""].filter(Boolean).join(" · "), italics: true })] }),
      ];
      (g.questions || []).forEach((q, i) => {
        kids.push(new Paragraph({ text: `${i + 1}. ${q.question || "Question"}`, heading: HeadingLevel.HEADING_2 }));
        String(q.draft || "").split(/\n+/).forEach((p) => kids.push(new Paragraph({ text: p })));
      });
      const blob = await Packer.toBlob(new Document({ sections: [{ children: kids }] }));
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${todayNY()}_${(g.funder || "grant").replace(/[^a-z0-9]+/gi, "-")}.docx`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      update({ stage: "signoff", signed_off_at: new Date().toISOString() }, true);
      showToast("Signed off. The Word copy is downloading.");
    } catch (e) { showToast("Word copy failed: " + (e?.message || e), "err"); }
    setBusy(null);
  };

  const filled = INTAKE.filter(([k]) => (g.intake || {})[k]).length;

  return (
    <div className="gr">
      <div className="pg-hd">
        <div style={{ flex: 1, minWidth: 0 }}>
          <button className="btn btn-ghost btn-sm" onClick={back}>← Pipeline</button>
          <div className="gr-row" style={{ marginTop: 8 }}>
            <input className="fi" style={{ flex: "1 1 260px", fontSize: 18, fontWeight: 900 }} value={g.grantName || ""} onChange={(e) => update({ grantName: e.target.value })} aria-label="Opening name" />
          </div>
          <div className="gr-row gr-muted" style={{ marginTop: 6 }}>
            <input className="fi" style={{ width: 220 }} value={g.funder || ""} onChange={(e) => update({ funder: e.target.value })} placeholder="Funder" aria-label="Funder" />
            <label className="gr-row">Due <input type="date" className="fi" style={{ width: 160 }} value={g.deadline || ""} onChange={(e) => update({ deadline: e.target.value || null })} /></label>
            <label className="gr-row">Ask $ <input type="number" min="0" className="fi" style={{ width: 120 }} value={g.amount ?? ""} onChange={(e) => update({ amount: e.target.value === "" ? null : Number(e.target.value) })} /></label>
            <select className="fi" style={{ width: 150 }} value={g.status || "not_started"} onChange={(e) => update({ status: e.target.value }, true)} aria-label="Status">
              {GRANT_STATUS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
            <span>{stale ? "Not saved: Reload" : saving ? "Saving…" : "Saved"}</span>
          </div>
        </div>
        <div className="gr-row">
          <button className={`btn btn-sm ${stale ? "btn-blk" : "btn-ghost"}`} onClick={refresh} disabled={busy === "reload"}>{busy === "reload" ? "Reloading…" : "Reload"}</button>
          {funder &&<button className="btn btn-ghost btn-sm" onClick={() => goFunder(funder.id)}>Funder</button>}
          {g.applicationUrl && <a className="btn btn-ghost btn-sm" href={g.applicationUrl} target="_blank" rel="noopener noreferrer">Application ↗</a>}
          <button className="btn btn-blk btn-sm" onClick={wordCopy} disabled={busy === "word" || !(g.questions || []).length}>Sign off → Word</button>
        </div>
      </div>

      <div className="gr-steps">
        {STAGES.map((s, i) => (
          <button key={s.id} className={i === stageIdx ? "on" : i < stageIdx ? "done" : ""} onClick={() => update({ stage: s.id }, true)}>
            {s.label}{i < stageIdx ? " ✓" : ""}{s.id === "draft" ? ` ${(g.questions || []).filter((q) => (q.draft || "").trim()).length} of ${(g.questions || []).length}` : ""}
          </button>
        ))}
      </div>

      <div className="gr-grid2">
        <div className="gr" style={{ gap: 12 }}>
          <details className="gr-box" open={stage === "intake"}>
            <summary style={{ cursor: "pointer", fontWeight: 900 }}>Intake <span className="gr-muted">{filled} of {INTAKE.length} answered</span></summary>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 10 }}>
              {INTAKE.map(([k, label]) => (
                <label key={k}><div className="fl">{label}</div>
                  <textarea className="fta" rows={2} value={(g.intake || {})[k] || ""} onChange={(e) => update({ intake: { ...(g.intake || {}), [k]: e.target.value } })} /></label>
              ))}
              {g.framingNotes && <div className="gr-muted"><b>From the Finder:</b> {g.framingNotes}</div>}
              <div className="gr-row"><button className="btn btn-blk btn-sm" onClick={runStrategy} disabled={!!busy || stale}>{busy === "strategy" ? "Saving…" : "Done: copy the one-sheet command"}</button></div>
            </div>
          </details>

          <div className="gr-box">
            <h5>Strategy one-sheet {g.strategy?.signed_off ? <span className="gr-chip ok">Signed off</span> : g.strategy?.text ? <span className="gr-chip warn">Draft</span> : null}</h5>
            {g.strategy?.text ? (
              <textarea className="fta" rows={10} value={g.strategy.text} onChange={(e) => update({ strategy: { ...g.strategy, text: e.target.value, signed_off: false } })} aria-label="Strategy one-sheet" />
            ) : <div className="gr-muted">Fill the intake, then Claude Code writes the one-sheet: the lead idea, the ask, our proof, their words, the risks.</div>}
            <div className="gr-row" style={{ marginTop: 8 }}>
              <button className="btn btn-ghost btn-sm" onClick={runStrategy} disabled={!!busy || stale}>{busy === "strategy" ? "Saving…" : g.strategy?.text ? "Copy command: rewrite" : "Copy command: one-sheet"}</button>
              {g.strategy?.text && !g.strategy.signed_off && <button className="btn btn-blk btn-sm" onClick={() => update({ strategy: { ...g.strategy, signed_off: true }, stage: "draft" }, true)}>Sign off the one-sheet</button>}
            </div>
          </div>

          <div className="gr-row"><h3 style={{ margin: 0, fontSize: 16, fontWeight: 900, marginRight: "auto" }}>Questions</h3><button className="btn btn-ghost btn-sm" onClick={addQ}>+ Add a question</button></div>
          {(g.questions || []).length === 0 && <div className="gr-empty"><b>No questions yet.</b>Paste each question from the application with its character limit, then draft them here.</div>}
          {(g.questions || []).map((q, i) => {
            const len = (q.draft || "").length;
            const over = q.charLimit && len > q.charLimit;
            return (
              <div key={q.id} className="gr-q">
                <div className="gr-row">
                  <b>{i + 1}.</b>
                  <input className="fi" style={{ flex: "1 1 260px" }} value={q.question || ""} onChange={(e) => setQ(q.id, { question: e.target.value })} placeholder="The question, as the funder wrote it" aria-label={`Question ${i + 1}`} />
                  <label className="gr-row gr-muted">Limit <input type="number" min="0" className="fi" style={{ width: 90 }} value={q.charLimit ?? ""} onChange={(e) => setQ(q.id, { charLimit: e.target.value === "" ? null : Number(e.target.value) })} aria-label="Character limit" /></label>
                </div>
                {q.hint && <div className="gr-muted">Hint: {q.hint}</div>}
                <textarea className="fta" value={q.draft || ""} onChange={(e) => setQ(q.id, { draft: e.target.value })} placeholder={g.strategy?.signed_off ? "Draft here, or ask Claude to draft it from the one-sheet" : "Sign off the one-sheet first for the best Claude draft, or write here"} aria-label={`Answer ${i + 1}`} />
                <div className="gr-row">
                  <span className={`gr-count ${over ? "over" : ""}`}>{len.toLocaleString()}{q.charLimit ? ` / ${q.charLimit.toLocaleString()}` : ""} characters</span>
                  <span style={{ marginLeft: "auto" }} />
                  <button className="btn btn-ghost btn-sm" onClick={() => runDraft(q)} disabled={!!busy || stale || !q.question}>{busy === "draft:" + q.id ? "Saving…" : q.draft ? "Copy command: redraft" : "Copy command: draft"}</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => runPolish(q)} disabled={!!busy || stale || !q.draft}>{busy === "polish:" + q.id ? "Saving…" : "Copy command: ✨ polish"}</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => insertNumbers(q)} disabled={!!busy}>{busy === "nums:" + q.id ? "Loading…" : "Insert Grant Metrics numbers"}</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => saveVersion(q)} disabled={!q.draft}>Save version</button>
                  {(q.versions || []).length > 0 && (
                    <select className="fi" style={{ width: 170 }} value="" onChange={(e) => { const v = q.versions[Number(e.target.value)]; if (v) setQ(q.id, { draft: v.text, versions: [...q.versions, { at: new Date().toISOString(), text: q.draft || "" }] }, true); }} aria-label="Restore a version">
                      <option value="">Versions ({q.versions.length})</option>
                      {q.versions.map((v, vi) => <option key={vi} value={vi}>Restore {new Date(v.at).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</option>)}
                    </select>
                  )}
                  <button className="btn btn-ghost btn-sm" onClick={() => delQ(q.id)} aria-label={`Remove question ${i + 1}`}>Remove</button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="gr-box" style={{ position: "sticky", top: 12 }}>
          <h5>Claude Code</h5>
          <div className="gr-muted">Claude works on this application in Claude Code and saves its work here. Each button saves this page and your Grant Metrics numbers, then copies a command. Paste it into Claude Code, then click Reload.</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
            <button className="btn btn-ghost btn-sm" onClick={runStrategy} disabled={!!busy || stale}>Copy: write the one-sheet</button>
            <button className="btn btn-ghost btn-sm" onClick={() => claude(`/grants draft ${g.id} all`, "draft:all")} disabled={!!busy || stale || !(g.questions || []).length}>Copy: draft every empty answer</button>
            <button className="btn btn-ghost btn-sm" onClick={() => claude(`/grants work on ${g.id}`, "talk")} disabled={!!busy || stale}>Copy: talk it through in Claude Code</button>
            <button className={`btn btn-sm ${stale ? "btn-blk" : "btn-ghost"}`} onClick={refresh} disabled={busy === "reload"}>Reload Claude's changes</button>
          </div>
          {(g.chat || []).length > 0 && (
            <details style={{ marginTop: 12 }}>
              <summary className="gr-muted" style={{ cursor: "pointer" }}>Earlier chat ({g.chat.length})</summary>
              <div className="gr-chat" style={{ marginTop: 8 }}>{g.chat.map((m, i) => <div key={i} className={`gr-msg ${m.role}`}>{m.text}</div>)}</div>
            </details>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Rules ───────────────────────────────────────────────────────────────── */

function Rules({ data, reload, showToast }) {
  const [r, setR] = useState(() => withDefaults(data.rules));
  const [busy, setBusy] = useState(false);
  useEffect(() => setR(withDefaults(data.rules)), [data.rules]);
  const counts = useMemo(() => {
    const c = {};
    for (const l of data.leads) if (l.status === "filtered" && l.data?.rule) c[l.data.rule] = (c[l.data.rule] || 0) + 1;
    return c;
  }, [data.leads]);
  const toggle = (k, id) => setR((x) => ({ ...x, [k]: x[k].includes(id) ? x[k].filter((v) => v !== id) : [...x[k], id] }));
  const save = async (recheck) => {
    setBusy(true);
    const s = await saveRules(r);
    if (s.error) { setBusy(false); return showToast(s.error, "err"); }
    if (recheck) {
      const x = await grantsApi("/api/grants/scan", { action: "recheck" });
      setBusy(false);
      if (x.error) return showToast(x.error, "err");
      showToast(`Rules saved. ${x.revived} back in review, ${x.newlyFiltered} newly filtered.${x.revived ? " Run /grants score in Claude Code to score the ones back in review." : ""}`);
    } else { setBusy(false); showToast("Rules saved ✓"); }
    reload();
  };
  const row = (label, setting, rule) => <tr><td>{label}</td><td>{setting}</td><td className="n">{counts[rule] || 0}</td></tr>;
  return (
    <div className="gr">
      <div className="pg-hd">
        <div><div className="pg-ttl">Finder rules</div><div className="pg-sub">The free filter that runs before Claude scores anything. Nothing is deleted: a filtered opening keeps its reason.</div></div>
        <div className="gr-row"><button className="btn btn-ghost" onClick={() => save(false)} disabled={busy}>Save</button><button className="btn btn-blk" onClick={() => save(true)} disabled={busy}>{busy ? "Working…" : "Save and re-check filtered"}</button></div>
      </div>
      <div className="gr-grid2">
        <div className="gr-box">
          <h5>Where applicants must be</h5>
          {SCOPES.map((s) => <label key={s.id} className="gr-check"><input type="checkbox" checked={r.scopes.includes(s.id)} onChange={() => toggle("scopes", s.id)} />{s.label}</label>)}
          <div className="frow" style={{ marginTop: 12 }}>
            <label className="fg"><div className="fl">Our annual budget ($)</div><input type="number" className="fi" value={r.our_budget} onChange={(e) => setR({ ...r, our_budget: Number(e.target.value) || 0 })} /></label>
            <label className="fg"><div className="fl">Year founded</div><input type="number" className="fi" value={r.founded_year} onChange={(e) => setR({ ...r, founded_year: Number(e.target.value) || 2019 })} /></label>
            <label className="fg"><div className="fl">Deadline at least (days out)</div><input type="number" className="fi" value={r.min_days_to_deadline} onChange={(e) => setR({ ...r, min_days_to_deadline: Number(e.target.value) || 0 })} /></label>
          </div>
          <h5 style={{ marginTop: 14 }}>We never apply for</h5>
          {TYPES.filter((t) => t.id !== "other").map((t) => <label key={t.id} className="gr-check"><input type="checkbox" checked={r.never_types.includes(t.id)} onChange={() => toggle("never_types", t.id)} />{t.label}</label>)}
        </div>
        <div className="gr" style={{ gap: 12 }}>
          <div className="gr-box">
            <h5>What we are looking for (Claude reads this when searching and scoring)</h5>
            <textarea className="fta" rows={7} value={r.looking_for} onChange={(e) => setR({ ...r, looking_for: e.target.value })} aria-label="What we are looking for" />
          </div>
          <div className="gr-box" style={{ padding: 0 }}>
            <table className="gr-tbl"><thead><tr><th>Rule</th><th>Setting</th><th className="n">Filtered now</th></tr></thead><tbody>
              {row("Where", r.scopes.map((s) => SCOPES.find((x) => x.id === s)?.label).join(", "), "scope")}
              {row("Budget cap at least", money(r.our_budget), "budget")}
              {row("Years in operation", `Founded ${r.founded_year}`, "years")}
              {row("Deadline", `At least ${r.min_days_to_deadline} days out`, "deadline")}
              {row("Never", r.never_types.map((t) => TYPES.find((x) => x.id === t)?.label).join(", "), "never")}
              {row("Link check", "The application page must load", "link")}
            </tbody></table>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── section shell ───────────────────────────────────────────────────────── */

export default function GrantsSection({ tab, setView, events = [], contacts = [], orgs = [], profile = {}, showToast }) {
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);
  const [grantId, setGrantId] = useState(null);
  const [funderId, setFunderId] = useState(null);

  const reload = useCallback(async () => {
    const r = await fetchGrantsAll();
    if (r.error) { setErr(r.error); return; }
    setErr(null); setData(r);
  }, []);
  useEffect(() => { reload(); }, [reload]);

  const scanning = (data?.scans || []).filter((s) => s.status === "running" && Date.now() - Date.parse(s.started_at) < 10 * 60 * 1000);
  // While a scan runs, check every 8 seconds; reload everything when it finishes.
  useEffect(() => {
    if (!scanning.length) return;
    const t = setInterval(async () => {
      const scans = await fetchScans();
      const still = scans.some((s) => s.status === "running" && Date.now() - Date.parse(s.started_at) < 10 * 60 * 1000);
      if (!still) { clearInterval(t); await reload(); const last = scans[0]; showToast?.(last?.status === "failed" ? "The scan stopped. See the note in Finder." : "Scan finished ✓"); }
      else setData((d) => (d ? { ...d, scans } : d));
    }, 8000);
    return () => clearInterval(t);
  }, [scanning.length]); // eslint-disable-line

  useEffect(() => { if (tab !== "gpipeline") setGrantId(null); }, [tab]);

  if (err) return <div className="page"><style>{CSS}</style><div className="gr-empty"><b>Couldn't load Grants.</b>{err}<div style={{ marginTop: 10 }}><button className="btn btn-ghost" onClick={reload}>Try again</button></div></div></div>;
  if (!data) return <div className="page"><style>{CSS}</style><div className="gr-muted">Loading Grants…</div></div>;

  const grant = grantId ? data.grants.find((x) => x.id === grantId) : null;
  return (
    <div className="page">
      <style>{CSS}</style>
      {tab === "gfinder" && <Finder data={data} reload={reload} showToast={showToast} setView={setView} scanning={scanning} />}
      {tab === "gfunders" && <Funders data={data} reload={reload} showToast={showToast} orgs={orgs} selected={funderId} setSelected={setFunderId}
        openGrant={(id) => { setGrantId(id); setView("gpipeline"); }} />}
      {tab === "gpipeline" && (grant
        ? <Workspace key={grant.id} grant={grant} data={data} reload={reload} showToast={showToast} events={events} contacts={contacts} orgs={orgs} profile={profile}
            back={() => setGrantId(null)} goFunder={(id) => { setFunderId(id); setView("gfunders"); }} />
        : <Pipeline data={data} reload={reload} showToast={showToast} setView={setView} openGrant={setGrantId} setSelectedFunder={setFunderId} />)}
      {tab === "grules" && <Rules data={data} reload={reload} showToast={showToast} />}
    </div>
  );
}
