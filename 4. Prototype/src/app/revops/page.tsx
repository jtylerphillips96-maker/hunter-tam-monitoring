"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { org } from "@/data/org";
import { aeAccounts, sdrAccounts } from "@/data/accounts";
import { JobChangesRules } from "@/components/signals/JobChanges";
import { EarningsRules } from "@/components/signals/Earnings";
import { HiringRules } from "@/components/signals/Hiring";
import { Peek } from "@/components/finder";
import { Toast, useToast } from "@/components/ui";
import { useStory } from "@/state/story";

/* Steps: 0 landing · 1 sources read · 2 signals proposed · 3 created in org + ask dashboards
   4 brief artifact v1 · 5 feedback given (v2) · 6 published → guardrails · 7 guardrails saved */

const presets = [
  { id: "tam", title: "Build TAM monitoring", sub: "Watch all 200K accounts for the signals that win", live: true },
  { id: "brief", title: "Update daily brief for sellers", sub: "What AEs and SDRs see at 7:30" },
  { id: "qp", title: "Conduct quarterly planning", sub: "Tiers, books and territories" },
  { id: "report", title: "Build a report for leadership", sub: "Pipeline from signals, by team" },
];

const sources = [
  { name: "Salesforce CRM", got: "12 won deals · 200K accounts in 400 books" },
  { name: "Call recordings", got: "1.4k calls on those deals" },
  { name: "Email + calendar", got: "10.8k emails and meetings" },
  { name: "Apollo · Data Gateway", got: "Job changes, job postings, contacts" },
  { name: "Earnings transcripts", got: "4,800 public accounts on the calendar" },
  { name: "Exa", got: "Verify lookups: JDs, bios, press" },
];

const signalDefs = [
  { id: "job", name: "Champion job changes", stat: "4 of 12 wins", sub: "1,240 people at 380 customers" },
  { id: "earnings", name: "Earnings calls", stat: "3 of 4 public wins", sub: "3 live themes · 1 below the 80% gate" },
  { id: "hiring", name: "Hiring surges", stat: "5 of 12 wins", sub: "≥2× the 90-day average · size floor" },
];

const feedbackChips = ["Add sales manager notes", "Show activity history on each account", "Give SDRs 10 accounts a day"];
const feedbackReply: Record<string, string> = {
  "Add sales manager notes": "Added. A manager's note shows on the account, above the next step. Managers write them from their own list.",
  "Show activity history on each account": "Added. Each account shows recent touches between Navan and the account, from email, calendar and calls.",
  "Give SDRs 10 accounts a day": "Done. SDRs get up to 10 a day: the AE's hand-offs first, then Tier 3–4 by signal strength.",
};

export default function RevOpsPage() {
  const { s, set, push } = useStory();
  const { msg, notify } = useToast();
  const [panel, setPanel] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [on, setOn] = useState<Record<string, boolean>>({ job: true, earnings: true, hiring: true });
  const [tab, setTab] = useState<"ae" | "sdr">("ae");
  const log = useRef<HTMLDivElement>(null);
  const n = s.buildStep;
  const fb = s.briefFeedback;
  useEffect(() => {
    const id = setTimeout(() => log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" }), 60);
    return () => clearTimeout(id);
  }, [n, fb.length, s.published]);

  const go = (step: number) => set({ buildStep: Math.max(n, step) });
  const start = (id: string) => {
    if (id !== "tam") { notify("In this demo, TAM monitoring is the flow that's wired up."); return; }
    go(1);
  };
  const giveFeedback = (f: string) => { push("briefFeedback", f); go(5); };
  const publish = () => { set({ published: true, buildStep: 6 }); notify("Published to West MM: 8 AEs, 3 SDRs. First brief tomorrow at 7:30."); };
  const count = Object.values(on).filter(Boolean).length;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const t = draft.trim();
    setDraft("");
    if (n === 0) return start("tam");
    if (n === 4 || n === 5) { if (t) giveFeedback(t); return; }
    if (n === 1) go(2); else if (n === 2) go(3); else if (n === 3) go(4); else if (n === 6) go(7);
  };

  /* ---------- Landing ---------- */
  if (n === 0) {
    return (
      <div className="rv-home">
        <Toast msg={msg} />
        <div className="eyebrow">Riley Chen · RevOps · Navan</div>
        <h1 className="hero-title rv-q">What would you like to build today?</h1>
        <form className="composer composer-xl" onSubmit={send}>
          <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Describe it, or pick one below" aria-label="Describe what to build" />
          <button className="send" type="submit" aria-label="Send">↑</button>
        </form>
        <div className="presets">
          {presets.map((p) => (
            <button key={p.id} className={`preset ${p.live ? "" : "preset-dim"}`} onClick={() => start(p.id)}>
              <span className="preset-title">{p.title}</span><span className="preset-sub">{p.sub}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  /* ---------- Chat turns ---------- */
  const turns: { me?: string; ai?: ReactNode }[] = [];
  turns.push({ me: "Set up signals for my TAM" });
  turns.push({ ai: <>
    <p>First I learned what wins for you. Here&apos;s what I read:</p>
    <div className="srcgrid">{sources.map((x) => <div key={x.name} className="src"><span className="dot" style={{ background: "#34c759" }} /><div><b>{x.name}</b><div className="w-meta">{x.got}</div></div></div>)}</div>
    <p><b>What came before your wins:</b></p>
    <ul><li>4 of 12 started with a former champion changing jobs</li><li>3 of 4 public wins named a T&amp;E initiative on an earnings call</li><li>5 of 12 had a finance ops or field hiring surge first</li></ul>
    <p className="w-meta">Median 38 days from first signal to opp. <button className="link" onClick={() => setPanel("playbook")}>See the playbook and tiers</button></p>
    {n === 1 && <div className="ai-actions"><button className="btn btn-sm btn-primary" onClick={() => go(2)}>Show me the signals</button></div>}
  </> });
  if (n >= 2) {
    turns.push({ me: "Show me the signals" });
    turns.push({ ai: <>
      <p>These three, ranked by how often they came before a win. Turn any off, or open the rules.</p>
      <div className="sigs">{signalDefs.map((g) => (
        <div key={g.id} className={`sig ${on[g.id] ? "" : "sig-off"}`}>
          <div style={{ flex: 1 }}><b>{g.name}</b> <span className="tag tag-green">{g.stat}</span><div className="w-meta">{g.sub}</div><button className="link" style={{ fontSize: ".82rem" }} onClick={() => setPanel(g.id)}>See rules + example</button></div>
          <label className="slds-checkbox_toggle slds-grid"><input type="checkbox" checked={on[g.id]} disabled={n > 2} onChange={(e) => setOn({ ...on, [g.id]: e.target.checked })} aria-label={g.name} /><span className="slds-checkbox_faux_container"><span className="slds-checkbox_faux" /></span></label>
        </div>
      ))}</div>
      <p className="w-meta">One earnings theme, <i>automate the finance close</i>, is at 74%, below the 80% eval gate, so it stays off until it passes.</p>
      {n === 2 && <div className="ai-actions"><button className="btn btn-sm btn-primary" disabled={!count} onClick={() => go(3)}>Confirm {count} signal{count === 1 ? "" : "s"}</button></div>}
    </> });
  }
  if (n >= 3) {
    turns.push({ me: `Confirm ${count} signals` });
    turns.push({ ai: <>
      <p>Done. Here&apos;s what I created in your org:</p>
      <ul className="receipt-list">
        <li>✓ {count} signal definitions, saved as Signal records</li>
        <li>✓ Apollo hiring push: one subscription for your org, no Apollo contract needed</li>
        <li>✓ Earnings watch on 4,800 public accounts</li>
        <li>✓ Champion list: 1,240 people at 380 customers</li>
      </ul>
      <p className="w-meta"><button className="link" onClick={() => setPanel("data")}>What we send to Apollo</button></p>
      <p><b>Would you like to add this to your sellers&apos; dashboards?</b></p>
      {n === 3 && <div className="ai-actions"><button className="btn btn-sm btn-primary" onClick={() => go(4)}>Yes, add to dashboards</button><button className="btn btn-sm btn-soft" onClick={() => notify("Saved. Signals run, but sellers won't see them until you add the brief.")}>Not yet</button></div>}
    </> });
  }
  if (n >= 4) {
    turns.push({ me: "Yes, add to dashboards" });
    turns.push({ ai: <>
      <p>I drafted the <b>daily brief</b> and opened it on the left. AEs get Tier 1–2; SDRs get Tier 3–4 plus the AE&apos;s hand-offs. It lands at 7:30 local in Salesforce and Slack.</p>
      <p>What would you change?</p>
      {n <= 5 && !s.published && <div className="followups" style={{ marginLeft: 0 }}>{feedbackChips.filter((f) => !fb.includes(f)).map((f) => <button key={f} className="followup" onClick={() => giveFeedback(f)}>{f}</button>)}</div>}
    </> });
  }
  fb.forEach((f) => {
    turns.push({ me: f });
    turns.push({ ai: <p>{feedbackReply[f] ?? <>Got it: “{f}.” I applied it to the brief.</>} <span className="w-meta">Now v{fb.indexOf(f) + 2}.</span></p> });
  });
  if (n >= 5 && !s.published) turns.push({ ai: <><p>Ready when you are. Publishing sends it to <b>West MM</b> (8 AEs, 3 SDRs). Their manager approves the signal set.</p><div className="ai-actions"><button className="btn btn-sm btn-primary" onClick={publish}>Publish to West MM</button></div></> });
  if (n >= 6) {
    turns.push({ me: "Publish to West MM" });
    turns.push({ ai: <>
      <p><b>Published.</b> The first brief goes out tomorrow at 7:30. Last step: <b>what can Hunter do without asking?</b> I turned your usual policy into switches.</p>
      <Guardrails locked={n >= 7} onCaps={() => setPanel("caps")} />
      {n === 6 && <div className="ai-actions"><button className="btn btn-sm btn-primary" onClick={() => go(7)}>Save guardrails</button></div>}
    </> });
  }
  if (n >= 7) {
    turns.push({ me: "Save guardrails" });
    turns.push({ ai: <><p>Saved. Customer-facing messages always wait for the rep. Internal work runs inside an 8M-credit ceiling (an estimated 6.1M a month, about $76 per AE), and Tier 4 slows down first if you get close.</p><div className="ai-actions"><Link className="btn btn-sm btn-primary" href="/ae">See Jordan&apos;s brief →</Link></div></> });
  }

  const showArtifact = n >= 4;
  const version = 1 + fb.length;
  const withNotes = fb.includes("Add sales manager notes");
  const withActivity = fb.includes("Show activity history on each account");

  return (
    <div className={`rv ${showArtifact ? "rv-split" : ""}`}>
      <Toast msg={msg} />
      {showArtifact && (
        <section className="artifact" aria-label="Daily brief artifact">
          <header className="artifact-head">
            <div><b>Daily brief</b> <span className="w-meta">· v{version}</span> {s.published ? <span className="tag tag-green">Published</span> : <span className="tag">Draft</span>}</div>
            <div className="seg seg-sm"><button className={tab === "ae" ? "on" : ""} onClick={() => setTab("ae")}>AE</button><button className={tab === "sdr" ? "on" : ""} onClick={() => setTab("sdr")}>SDR</button></div>
          </header>
          <div className="artifact-body">
            <div className="eyebrow">{tab === "ae" ? "Jordan Lee · AE · 7:30" : "Maya Okafor · SDR · 7:30"}</div>
            <div className="artifact-title">{tab === "ae" ? "Good morning, Jordan." : "Morning, Maya."}</div>
            {(["approve", "you", "next"] as const).map((l) => {
              const rows = (tab === "ae" ? aeAccounts : sdrAccounts).filter((a) => a.lane === l).slice(0, tab === "sdr" && fb.includes("Give SDRs 10 accounts a day") ? 6 : 3);
              if (!rows.length) return null;
              return (
                <div key={l} className="mini-group">
                  <div className="label">{l === "approve" ? "Hunter prepared · needs approval" : l === "you" ? "Your moves" : "Coming next"}</div>
                  {rows.map((a) => (
                    <div key={a.id} className="mini-row">
                      <span className={`who ${a.who === "Hunter" ? "who-h" : "who-y"}`}>{a.who === "Hunter" ? "H" : "You"}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div><b>{a.name}</b> <span className="w-meta">· {a.line}</span></div>
                        <div className="w-meta">{a.short}</div>
                        {withNotes && a.managerNote && <div className="mini-add">📝 {a.managerNote}</div>}
                        {withActivity && a.activity[0] && <div className="mini-add">↺ {a.activity[0].date}: {a.activity[0].text}</div>}
                      </div>
                      {a.action && <span className="btn btn-sm btn-primary" aria-hidden="true">{a.action}</span>}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="rv-chat">
        <div className="chat-scroll" ref={log}>
          <div className="chat-col">
            {turns.map((t, i) => t.me
              ? <div key={i} className="turn-user">{t.me}</div>
              : <div key={i} className="turn-ai"><span className="ai-avatar">H</span><div className="ai-body">{t.ai}</div></div>)}
          </div>
        </div>
        <div className="composer-wrap">
          <form className="composer" onSubmit={send}>
            <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={n === 4 || n === 5 ? "Tell Hunter what to change in the brief…" : "Reply to Hunter…"} aria-label="Message Hunter" />
            <button className="send" type="submit" aria-label="Send">↑</button>
          </form>
          <div className="composer-note">Demo: sending a message moves to the next step.</div>
        </div>
      </section>

      <Peek open={panel === "playbook"} title="Your winning playbook" sub={org.retro.lookback} onClose={() => setPanel(null)}>
        {org.retro.findings.map((f) => <div key={f.signal} className="signal-row"><b>{f.signal}</b><div className="w-meta">{f.note}</div></div>)}
        {org.inferred.map((i) => <div key={i.label} className="signal-row"><div className="label">{i.label}</div><div>{i.value}</div><div className="w-meta">From: {i.from}</div></div>)}
        <table className="ftable"><thead><tr><th>Tier</th><th>Share</th><th>Accounts</th><th>Signals go to</th></tr></thead>
          <tbody>{org.tiers.map((t) => <tr key={t.tier}><td>Tier {t.tier}</td><td>{t.share}</td><td>{t.accounts.toLocaleString()}</td><td>{t.focus === "SDR queue" ? "SDR list" : "AE list"}</td></tr>)}</tbody></table>
      </Peek>
      <Peek open={panel === "job"} title="Champion job changes" sub="What counts as a meaningful match" onClose={() => setPanel(null)}><JobChangesRules /></Peek>
      <Peek open={panel === "earnings"} title="Earnings calls" sub="What to listen for, and a passage that qualifies" onClose={() => setPanel(null)}><EarningsRules /></Peek>
      <Peek open={panel === "hiring"} title="Hiring surges" sub="Which roles count, and what makes it meaningful" onClose={() => setPanel(null)}><HiringRules /></Peek>
      <Peek open={panel === "caps"} title="Spend ceiling and caps" sub="Value first, then cost" onClose={() => setPanel(null)}>
        <div><div className="label">Value</div>10 of your last 12 wins had one of these signals first, a median of 38 days before the opp.</div>
        <table className="ftable"><thead><tr><th>Credits per account / month</th><th>Verify</th><th>Act</th></tr></thead><tbody>{org.caps.map((c) => <tr key={c.tier}><td>{c.tier}</td><td>{c.verify}</td><td>{c.act}</td></tr>)}</tbody></table>
        <div className="w-meta">1 credit = $0.005 · charged only on a hit · a quiet account costs ~$0 <span className="assumption">[assumption]</span></div>
      </Peek>
      <Peek open={panel === "data"} title="What we send to Apollo" onClose={() => setPanel(null)}>
        <ul className="list-dots">
          <li><b>Fields:</b> account domain, D-U-N-S, LinkedIn company URL, function filters. No tiers, themes or deal data.</li>
          <li><b>Subscription:</b> one per org; no Apollo account needed (admin credential at install).</li>
          <li><b>Region and retention:</b> the org&apos;s data region; 90 days, then expired.</li>
          <li><b>Deletion:</b> removing an account stops events the next day and purges it at the vendor.</li>
          <li><b>Job changes:</b> vendor outputs only, never scraping; EU contacts get GDPR Art. 14 notice.</li>
        </ul>
      </Peek>
    </div>
  );
}

const rules: { key: string; label: string; sub: string; locked?: boolean }[] = [
  { key: "approveCustomerFacing", label: "Reps approve anything customer-facing", sub: "Emails, LinkedIn, intro asks", locked: true },
  { key: "internalAuto", label: "Hunter does internal work on its own", sub: "Enrich, update the account plan, draft, queue SDR tasks" },
  { key: "sdrSendsTier34", label: "SDRs can send on Tier 3–4", sub: "Tier 1–2 stay with the AE unless handed off" },
  { key: "autoUpdateCrm", label: "Hunter edits CRM fields directly", sub: "Off: Hunter suggests fixes to the record owner" },
  { key: "repsChangeSignals", label: "Reps can change signal rules", sub: "Off: reps tune their list, not the rules" },
];

function Guardrails({ locked, onCaps }: { locked: boolean; onCaps: () => void }) {
  const { s, set } = useStory();
  return (
    <div className="guard">
      {rules.map((r) => (
        <div key={r.key} className="toggle-row">
          <div><div>{r.label}</div><div className="w-meta">{r.sub}{r.locked ? " · always on" : ""}</div></div>
          <label className="slds-checkbox_toggle slds-grid">
            <input type="checkbox" checked={s.guardrails[r.key]} disabled={r.locked || locked} onChange={(e) => set({ guardrails: { ...s.guardrails, [r.key]: e.target.checked } })} aria-label={r.label} />
            <span className="slds-checkbox_faux_container"><span className="slds-checkbox_faux" /></span>
          </label>
        </div>
      ))}
      <button className="toggle-row pcard-click" onClick={onCaps}>
        <div><div>Spend ceiling: 8M credits a month</div><div className="w-meta">Estimate ~6.1M (~$76 per AE) · Tier 4 slows first · see caps</div></div><span className="link">Caps</span>
      </button>
    </div>
  );
}
