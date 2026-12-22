"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { org } from "@/data/org";
import { aeAccounts, sdrAccounts } from "@/data/accounts";
import { analysis, recentArtifacts, roundFeedback, rounds, sigNames, sourcesFor, winStats, wonRows, type SigKey } from "@/data/wins";
import { JobChangesRules } from "@/components/signals/JobChanges";
import { EarningsRules } from "@/components/signals/Earnings";
import { HiringRules } from "@/components/signals/Hiring";
import { Peek } from "@/components/finder";
import { Avatar, HunterMark } from "@/components/brand";
import { Toast, useToast } from "@/components/ui";
import { useStory } from "@/state/story";

/* Steps: 0 home · 1 closed-won analysis · 2 calibration rounds · 3 signals confirmed → subscribe to sources
   4 subscribed → created in org + "add to dashboards?" · 5 brief artifact · 6 feedback given → publish
   7 published → guardrails + per-AE caps · 8 saved */

const presets = ["Build TAM monitoring", "Update daily brief for sellers", "Conduct quarterly planning", "Build a report for leadership"];

const feedbackChips = ["Add sales manager notes", "Show activity history on each account", "Give SDRs 10 accounts a day"];
const feedbackReply: Record<string, string> = {
  "Add sales manager notes": "Added. A manager's note shows on the account, next to the next step. Managers write them from their own feed.",
  "Show activity history on each account": "Added. Each account shows recent touches between Navan and the account, from email, calendar and calls.",
  "Give SDRs 10 accounts a day": "Done. SDRs get up to 10 a day: the AE's hand-offs first, then Tier 3–4 by expected meetings.",
};

const thinkingFor: Record<number, string[]> = {
  1: [`Reading ${winStats.wins.toLocaleString()} closed-won deals from the last ${winStats.months} months`, `Matching ${winStats.calls} calls and ${winStats.emails} emails`, "Looking 90 days back from each opp for signals", "Ranking signals by how often they came first"],
  2: ["Picking 5 wins that cover every signal", "Placing each signal on a timeline before close"],
  3: ["Applying your feedback to the match rules", "Re-scoring 2,340 wins"],
  4: ["Opening one Apollo subscription for your org", "Turning on the earnings calendar", "Writing Signal records to Salesforce"],
  5: ["Drafting the daily brief for AEs and SDRs", "Ranking by estimated attainment"],
};

export default function RevOpsPage() {
  const { s, set, push } = useStory();
  const { msg, notify } = useToast();
  const [panel, setPanel] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState<{ to: number; lines: string[] } | null>(null);
  const [view, setView] = useState<string | null>(null);
  const [subbed, setSubbed] = useState<number[]>([]);
  const [tab, setTab] = useState<"ae" | "sdr">("ae");
  const log = useRef<HTMLDivElement>(null);
  const n = s.buildStep;
  const fb = s.briefFeedback;
  const busy = !!thinking;

  // Like ChatGPT and Claude: each new turn moves up to the top of the chat
  useEffect(() => {
    const id = setTimeout(() => {
      const el = log.current;
      if (!el) return;
      const turns = el.querySelectorAll(".turn-user");
      const last = turns[turns.length - 1] as HTMLElement | undefined;
      const pending = el.querySelector(".subs .btn-primary") && n >= 8;
      if (pending) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
      else if (last) el.scrollTo({ top: last.offsetTop - 20, behavior: "smooth" });
    }, 80);
    return () => clearTimeout(id);
  }, [n, fb.length, s.calRound, s.calNotes.length, s.published, busy, s.autoRequests.length]);

  const go = (step: number) => {
    if (step <= n) return;
    const lines = thinkingFor[step];
    setView(null);
    if (!lines) { set({ buildStep: step }); return; }
    setThinking({ to: step, lines });
    setTimeout(() => { set({ buildStep: step }); setThinking(null); }, 600 * lines.length + 400);
  };
  const calibrate = (f: string) => {
    push("calNotes", f);
    if (f === "Looks right") { go(3); return; }
    if (s.calRound < rounds.length) {
      setThinking({ to: 2, lines: thinkingFor[3] });
      setTimeout(() => { set({ calRound: s.calRound + 1 }); setThinking(null); }, 1700);
    } else go(3);
  };
  const start = (p: string) => {
    if (p !== presets[0]) { notify("In this demo, TAM monitoring is the flow that's wired up."); return; }
    go(1);
  };
  const giveFeedback = (f: string) => { push("briefFeedback", f); if (n < 6) set({ buildStep: 6 }); };
  const publish = () => { set({ published: true, buildStep: 7 }); notify("Published to West MM: 8 AEs, 3 SDRs. First brief tomorrow at 7:30."); };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const t = draft.trim();
    setDraft("");
    if (thinking) return;
    if (n === 0) return start(presets[0]);
    if (n === 2) return calibrate(t || "Looks right");
    if (n === 5 || n === 6) { if (t) giveFeedback(t); return; }
    if (n === 1) go(2); else if (n === 3) go(4); else if (n === 4) go(5); else if (n === 7) set({ buildStep: 8 });
  };

  /* ---------- Home: the Claude-style start ---------- */
  if (n === 0 && !thinking) {
    return (
      <div className="rv-home">
        <Toast msg={msg} />
        <div className="home-greet"><HunterMark size={44} /><h1>Good morning, Riley</h1></div>
        <div className="recent">
          <div className="recent-head"><span>Recent artifacts</span><button className="link" onClick={() => notify("All artifacts (mock)")}>View all</button></div>
          <div className="recent-grid">
            {recentArtifacts.map((r) => (
              <button key={r.title} className={`rcard rcard-${r.tone}`} onClick={() => notify(`Opens “${r.title}” (mock)`)}>
                <div className="rthumb"><div className="rdoc"><b>{r.title}</b><i /><i /><i style={{ width: "60%" }} /></div></div>
                <div className="rtitle">{r.title}<span className="w-meta">{r.meta}</span></div>
              </button>
            ))}
          </div>
        </div>
        <div className="home-compose">
          <div className="chips" style={{ justifyContent: "center", marginBottom: ".75rem" }}>
            {presets.map((p, i) => <button key={p} className={`chip-btn ${i === 0 ? "chip-primary" : ""}`} onClick={() => start(p)}>{p}</button>)}
          </div>
          <form className="composer composer-xl" onSubmit={send}>
            <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="What would you like to build today?" aria-label="What would you like to build today?" />
            <button className="send" type="submit" aria-label="Send">↑</button>
          </form>
        </div>
      </div>
    );
  }

  /* ---------- Chat turns ---------- */
  const turns: { me?: string; ai?: ReactNode }[] = [];
  turns.push({ me: "Set up signals for my TAM" });
  if (n >= 1) turns.push({ ai: <>
    <p>I read every closed-won deal from the last {winStats.months} months, <b>{winStats.wins.toLocaleString()} wins</b>, with {winStats.calls} calls and {winStats.emails} emails <span className="assumption">[assumption: volumes]</span>. They&apos;re on the right, with what came before each one.</p>
    <p><b>Three signals came first most often:</b> earnings call themes (74% of public wins), hiring surges (42%) and champion job changes (34%). Two more are worth a pilot: new finance leaders (21%) and office expansion (9%).</p>
    <p className="w-meta">Median {winStats.medianDays} days from first signal to opp. <button className="link" onClick={() => setPanel("playbook")}>See the playbook and tiers</button></p>
    {n === 1 && !thinking && <div className="ai-actions"><button className="btn btn-sm btn-primary" onClick={() => go(2)}>Check them on 5 real wins</button></div>}
  </> });
  if (n >= 2) {
    turns.push({ me: "Check them on 5 real wins" });
    for (let r = 1; r <= s.calRound; r++) {
      if (r > 1) {
        turns.push({ me: s.calNotes[r - 2] });
        turns.push({ ai: <p>Applied: {s.calNotes[r - 2].toLowerCase().includes("seasonal") ? "seasonal hiring (same roles, same months last year) no longer counts" : "new CFOs and controllers are now their own signal"}. Re-scored all wins. <b>Here are 5 more</b> to check.</p> });
      } else {
        turns.push({ ai: <p>Here are <b>5 wins</b> with each signal on a timeline before the opp. Does this match how these deals really started? Mark any signal that&apos;s wrong, or tell me.</p> });
      }
    }
    if (n === 2 && !thinking) turns.push({ ai: <div className="followups" style={{ marginLeft: 0 }}>{(roundFeedback[s.calRound - 1] ?? ["Looks right"]).filter((f) => !s.calNotes.includes(f) || f === "Looks right").map((f) => <button key={f} className={`followup ${f === "Looks right" ? "followup-primary" : ""}`} onClick={() => calibrate(f)}>{f === "Looks right" ? "Looks right. Confirm the signals" : f}</button>)}</div> });
  }
  if (n >= 3) {
    turns.push({ me: "Looks right. Confirm the signals" });
    turns.push({ ai: <>
      <p><b>Confirmed: 3 core signals and 2 pilots.</b> To watch them on all 200,000 accounts, you need these data sources. No vendor contracts; usage is billed in Flex Credits.</p>
      <div className="subs">{sourcesFor.map((x, i) => (
        <div key={i} className="sub">
          <div style={{ flex: 1 }}><b>{x.vendor}</b> <span className="w-meta">· {x.feed}</span><div className="w-meta">For: {x.signals} · {x.price}</div></div>
          {subbed.includes(i) || n > 3 ? <span className="tag tag-green">Subscribed ✓</span> : <button className="btn btn-sm btn-soft" onClick={() => setSubbed([...subbed, i])}>Subscribe</button>}
        </div>
      ))}</div>
      <p className="w-meta"><button className="link" onClick={() => setPanel("data")}>What we send to Apollo</button></p>
      {n === 3 && !thinking && <div className="ai-actions"><button className="btn btn-sm btn-primary" onClick={() => { setSubbed([0, 1, 2, 3]); go(4); }}>{subbed.length === sourcesFor.length ? "Continue" : "Subscribe to all and continue"}</button></div>}
    </> });
  }
  if (n >= 4) {
    turns.push({ me: "Subscribe to all and continue" });
    turns.push({ ai: <>
      <p>Done. Here&apos;s what I created in your org:</p>
      <ul className="receipt-list">
        <li>✓ 5 Signal definitions (3 core, 2 pilot), saved as Signal records</li>
        <li>✓ Apollo push subscriptions for people updates and job postings, one per org</li>
        <li>✓ Earnings watch on 4,800 public accounts; Exa lookups for expansion news</li>
        <li>✓ Champion list: 1,240 people at 380 customers</li>
      </ul>
      <p><b>Would you like to add this to your sellers&apos; dashboards?</b></p>
      {n === 4 && !thinking && <div className="ai-actions"><button className="btn btn-sm btn-primary" onClick={() => go(5)}>Yes, add to dashboards</button><button className="btn btn-sm btn-soft" onClick={() => notify("Saved. Signals run, but sellers won't see them until you add the brief.")}>Not yet</button></div>}
    </> });
  }
  if (n >= 5) {
    turns.push({ me: "Yes, add to dashboards" });
    turns.push({ ai: <>
      <p>I drafted the <b>daily brief</b> on the right: a feed ranked by estimated attainment, with Hunter&apos;s work kept apart from the rep&apos;s. AEs get Tier 1–2; SDRs get Tier 3–4 plus the AE&apos;s hand-offs. 7:30 local, in Salesforce and Slack.</p>
      <p>What would you change?</p>
      {!s.published && !thinking && <div className="followups" style={{ marginLeft: 0 }}>{feedbackChips.filter((f) => !fb.includes(f)).map((f) => <button key={f} className="followup" onClick={() => giveFeedback(f)}>{f}</button>)}</div>}
    </> });
  }
  fb.forEach((f, i) => {
    turns.push({ me: f });
    turns.push({ ai: <p>{feedbackReply[f] ?? <>Got it: “{f}.” I applied it to the brief.</>} <span className="w-meta">Now v{i + 2}.</span></p> });
  });
  if (n >= 6 && !s.published) turns.push({ ai: <><p>Ready when you are. Publishing sends it to <b>West MM</b> (8 AEs, 3 SDRs). Their manager approves the signal set.</p><div className="ai-actions"><button className="btn btn-sm btn-primary" onClick={publish}>Publish to West MM</button></div></> });
  if (n >= 7) {
    turns.push({ me: "Publish to West MM" });
    turns.push({ ai: <>
      <p><b>Published.</b> The first brief goes out tomorrow at 7:30. Last step: <b>what can Hunter and reps do without asking, and how much can each AE spend?</b></p>
      <Guardrails locked={n >= 8} onCaps={() => setPanel("caps")} />
      {n === 7 && <div className="ai-actions"><button className="btn btn-sm btn-primary" onClick={() => set({ buildStep: 8 })}>Save guardrails</button></div>}
    </> });
  }
  if (n >= 8) {
    turns.push({ me: "Save guardrails" });
    turns.push({ ai: <><p>Saved. New contacts always wait for the rep. Each AE gets <b>{s.aeCap.toLocaleString()} credits a month</b> (about ${Math.round(s.aeCap * 0.005)}), and Hunter pauses paid enrichment at 90%. The org ceiling stays at 8M.</p><div className="ai-actions"><Link className="btn btn-sm btn-primary" href="/ae">See Jordan&apos;s feed →</Link></div></> });
  }

  // RevOps approves reps' requests to let AI send customer-facing messages without asking
  if (n >= 8 && s.autoRequests.length) {
    const decide = (type: string, status: "approved" | "declined") => {
      set({ autoRequests: s.autoRequests.map((x) => (x.type === type ? { ...x, status } : x)), autoApprove: status === "approved" ? [...new Set([...s.autoApprove, type])] : s.autoApprove.filter((t) => t !== type) });
      notify(status === "approved" ? "Approved. Auto-approve is on for that type." : "Declined. Hunter keeps asking the rep.");
    };
    turns.push({ ai: <>
      <p><b>Approval requests.</b> Reps asked to let Hunter send these customer-facing messages without asking each time. You decide; undo is always 10 minutes for the rep.</p>
      <div className="subs">{s.autoRequests.map((r) => (
        <div key={r.type} className="sub">
          <span className="avatar avatar-p" style={{ width: 30, height: 30, background: r.who === "Maya" ? "linear-gradient(135deg,#30d158,#0fa3a3)" : "linear-gradient(135deg,#ff9f0a,#ff6b3d)", fontSize: 11 }}>{r.who === "Maya" ? "MO" : "JL"}</span>
          <div style={{ flex: 1 }}><b>{r.who}</b> wants to auto-approve <b>{r.type}</b><div className="w-meta">{r.type.includes("open opps") ? "Existing contacts only · 31 sent last month, 0 edited before sending" : "Tier 3–4 only · 48 sent last month, 3 edited before sending"} <span className="assumption">[mock]</span></div></div>
          {r.status === "pending" ? <><button className="btn btn-sm btn-soft" onClick={() => decide(r.type, "declined")}>Decline</button><button className="btn btn-sm btn-primary" onClick={() => decide(r.type, "approved")}>Approve</button></>
            : <span className={`tag ${r.status === "approved" ? "tag-green" : ""}`}>{r.status === "approved" ? "Approved ✓" : "Declined"}</span>}
        </div>
      ))}</div>
    </> });
  }

  /* ---------- Artifacts on the right ---------- */
  const avail: { id: string; label: string }[] = [];
  if (n >= 1) avail.push({ id: "wins", label: "Closed-won analysis" });
  if (n >= 2) avail.push({ id: "cal", label: `Calibration · round ${s.calRound}` });
  if (n >= 5) avail.push({ id: "brief", label: `Daily brief · v${1 + fb.length}` });
  const current = view && avail.some((x) => x.id === view) ? view : avail[avail.length - 1]?.id;

  return (
    <div className="rv rv-split">
      <Toast msg={msg} />
      <section className="rv-chat">
        <div className="chat-scroll" ref={log}>
          <div className="chat-col chat-col-tall">
            {turns.map((t, i) => t.me
              ? <div key={i} className="turn-user">{t.me}</div>
              : <div key={i} className="turn-ai"><span className="ai-avatar ai-mark"><HunterMark size={28} /></span><div className="ai-body">{t.ai}</div></div>)}
            {thinking && <Thinking lines={thinking.lines} />}
          </div>
        </div>
        <div className="composer-wrap">
          <form className="composer" onSubmit={send}>
            <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={n === 2 ? "Tell Hunter what's wrong with these wins…" : n === 5 || n === 6 ? "Tell Hunter what to change in the brief…" : "Reply to Hunter…"} aria-label="Message Hunter" />
            <button className="send" type="submit" aria-label="Send">↑</button>
          </form>
          <div className="composer-note">Demo: sending a message moves to the next step.</div>
        </div>
      </section>

      <section className="artifact" aria-label="Artifact">
        {avail.length === 0 ? <div className="artifact-empty"><Thinking lines={thinkingFor[1]} quiet /></div> : <>
          <header className="artifact-head">
            <nav className="tabs tabs-sm">{avail.map((x) => <button key={x.id} className={current === x.id ? "on" : ""} onClick={() => setView(x.id)}>{x.label}</button>)}</nav>
            {current === "brief" && (s.published ? <span className="tag tag-green">Published</span> : <span className="tag">Draft</span>)}
          </header>
          <div className="artifact-body">
            {current === "wins" && <WinsArtifact />}
            {current === "cal" && <Calibration round={s.calRound} />}
            {current === "brief" && <BriefArtifact tab={tab} setTab={setTab} fb={fb} />}
          </div>
        </>}
      </section>

      <Peek open={panel === "playbook"} title="Your winning playbook" sub={org.retro.lookback} onClose={() => setPanel(null)}>
        {org.inferred.map((i) => <div key={i.label} className="signal-row"><div className="label">{i.label}</div><div>{i.value}</div><div className="w-meta">From: {i.from}</div></div>)}
        <table className="ftable"><thead><tr><th>Tier</th><th>Share</th><th>Accounts</th><th>Signals go to</th></tr></thead>
          <tbody>{org.tiers.map((t) => <tr key={t.tier}><td>Tier {t.tier}</td><td>{t.share}</td><td>{t.accounts.toLocaleString()}</td><td>{t.focus === "SDR queue" ? "SDR feed" : "AE feed"}</td></tr>)}</tbody></table>
        <div className="chips">{(["job", "earnings", "hiring"] as const).map((k) => <button key={k} className="chip-btn" onClick={() => setPanel(k)}>{sigNames[k]} rules</button>)}</div>
      </Peek>
      <Peek open={panel === "job"} title="Champion job changes" sub="What counts as a meaningful match" onClose={() => setPanel(null)}><JobChangesRules /></Peek>
      <Peek open={panel === "earnings"} title="Earnings calls" sub="What to listen for, and a passage that qualifies" onClose={() => setPanel(null)}><EarningsRules /></Peek>
      <Peek open={panel === "hiring"} title="Hiring surges" sub="Which roles count, and what makes it meaningful" onClose={() => setPanel(null)}><HiringRules /></Peek>
      <Peek open={panel === "caps"} title="Spend: per AE and per account" sub="Value first, then cost" onClose={() => setPanel(null)}>
        <div><div className="label">Value</div>83% of wins in the last 24 months had at least one of these signals first, a median of 38 days before the opp. <span className="assumption">[assumption]</span></div>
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

/* ---------- Loading: a thinking card that ticks through real steps ---------- */
function Thinking({ lines, quiet }: { lines: string[]; quiet?: boolean }) {
  const [k, setK] = useState(0);
  useEffect(() => { const id = setInterval(() => setK((x) => Math.min(lines.length, x + 1)), 600); return () => clearInterval(id); }, [lines.length]);
  return (
    <div className={`thinking ${quiet ? "thinking-quiet" : ""}`} role="status" aria-live="polite">
      <div className="thinking-head"><span className="spinner" /> {quiet ? "The artifact appears here" : "Hunter is working"}</div>
      {!quiet && <ul>{lines.map((l, i) => <li key={l} className={i < k ? "ok" : i === k ? "now" : ""}>{i < k ? "✓" : i === k ? "•" : "○"} {l}</li>)}</ul>}
      {!quiet && <div className="shimmer"><i /><i /><i /></div>}
    </div>
  );
}

const dot: Record<SigKey, string> = { job: "#0a84ff", earnings: "#30a46c", hiring: "#e5890a", leader: "#8e4ec6", expansion: "#e5484d" };

function WinsArtifact() {
  return (
    <>
      <div className="eyebrow">Closed-won analysis · last {winStats.months} months</div>
      <div className="artifact-title">{winStats.wins.toLocaleString()} wins. What came first?</div>
      <div className="bars">{analysis.map((a) => (
        <div key={a.key} className={`barrow ${a.keep === "drop" ? "bar-drop" : ""}`}>
          <span className="barname">{a.name}{a.keep === "pilot" && <span className="tag tag-violet">Pilot</span>}{a.keep === "drop" && <span className="tag">Too rare</span>}</span>
          <span className="bartrack"><span style={{ width: `${a.pct}%`, background: a.keep === "core" ? "linear-gradient(90deg,#0a84ff,#5e5ce6)" : a.keep === "pilot" ? "#b79cf0" : "#d1d1d6" }} /></span>
          <span className="barpct"><b>{a.pct}%</b> <span className="w-meta">{a.base}</span></span>
        </div>
      ))}</div>
      <div className="label" style={{ marginTop: "1.25rem" }}>All closed-won accounts · showing 12 of {winStats.wins.toLocaleString()}</div>
      <table className="ftable wins">
        <thead><tr><th>Account</th><th>Won</th><th>Employees</th><th>Amount</th>{(Object.keys(sigNames) as SigKey[]).map((k) => <th key={k} title={sigNames[k]}><span className="sigdot" style={{ background: dot[k] }} /></th>)}</tr></thead>
        <tbody>{wonRows.map((r) => <tr key={r.name}><td><b>{r.name}</b></td><td>{r.won}</td><td>{r.size}</td><td>{r.amount}</td>{(Object.keys(sigNames) as SigKey[]).map((k) => <td key={k}>{r.sigs.includes(k) ? <span className="sigdot" style={{ background: dot[k] }} /> : <span className="w-meta">·</span>}</td>)}</tr>)}</tbody>
      </table>
      <div className="legend">{(Object.keys(sigNames) as SigKey[]).map((k) => <span key={k}><span className="sigdot" style={{ background: dot[k] }} /> {sigNames[k]}</span>)}</div>
    </>
  );
}

function Calibration({ round }: { round: number }) {
  const [votes, setVotes] = useState<Record<string, "up" | "down">>({});
  const samples = rounds[Math.min(round, rounds.length) - 1];
  return (
    <>
      <div className="eyebrow">Calibration · round {round} of up to {rounds.length + 1}</div>
      <div className="artifact-title">Do these signals match how the deals started?</div>
      <div className="tl-scale"><span>120 days before close</span><span>90</span><span>60</span><span>30</span><span>Won</span></div>
      {samples.map((x) => (
        <div key={x.name} className="tl-card">
          <div className="tl-head"><b>{x.name}</b><span className="w-meta">{x.amount} · opp created {x.opp} days before close</span></div>
          {x.note && <div className="tl-note">✓ {x.note}</div>}
          <div className="tl-track">
            <span className="tl-opp" style={{ left: `${100 - (x.opp / 120) * 100}%` }} title="Opp created">Opp</span>
            <span className="tl-won">Won</span>
            {x.markers.map((m) => <span key={m.text} className="tl-mark" style={{ left: `${100 - (m.day / 120) * 100}%`, background: dot[m.key] }} title={m.text} />)}
          </div>
          <ul className="tl-list">{x.markers.map((m) => {
            const id = x.name + m.text;
            return (
              <li key={m.text} className={votes[id] === "down" ? "voted-down" : ""}>
                <span className="sigdot" style={{ background: dot[m.key] }} />
                <span style={{ flex: 1 }}><b>{sigNames[m.key]}</b> · {m.day} days before close · {m.text}{m.flagged && <span className="tag tag-amber" style={{ marginLeft: 6 }}>Check this</span>}</span>
                <button className={`vote ${votes[id] === "up" ? "on" : ""}`} aria-label="Right signal" onClick={() => setVotes({ ...votes, [id]: "up" })}>👍</button>
                <button className={`vote ${votes[id] === "down" ? "on" : ""}`} aria-label="Wrong signal" onClick={() => setVotes({ ...votes, [id]: "down" })}>👎</button>
              </li>
            );
          })}</ul>
        </div>
      ))}
    </>
  );
}

function BriefArtifact({ tab, setTab, fb }: { tab: "ae" | "sdr"; setTab: (t: "ae" | "sdr") => void; fb: string[] }) {
  const withNotes = fb.includes("Add sales manager notes");
  const withActivity = fb.includes("Show activity history on each account");
  const list = (tab === "ae" ? aeAccounts : sdrAccounts).filter((a) => a.lane !== "done").sort((a, b) => (b.attain ?? 0) - (a.attain ?? 0)).slice(0, tab === "sdr" && fb.includes("Give SDRs 10 accounts a day") ? 10 : 6);
  return (
    <>
      <div className="seg seg-sm" style={{ float: "right" }}><button className={tab === "ae" ? "on" : ""} onClick={() => setTab("ae")}>AE</button><button className={tab === "sdr" ? "on" : ""} onClick={() => setTab("sdr")}>SDR</button></div>
      <div className="eyebrow">{tab === "ae" ? "Jordan Lee · AE · 7:30" : "Maya Okafor · SDR · 7:30"}</div>
      <div className="artifact-title">{tab === "ae" ? "Good morning, Jordan." : "Morning, Maya."}</div>
      {list.map((a) => (
        <div key={a.id} className="mini-row">
          <Avatar who={a.who === "Hunter" ? "Hunter" : tab === "ae" ? "Jordan" : "Maya"} size={28} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div><b>{a.name}</b> <span className="w-meta">· {a.line}</span></div>
            <div className="w-meta">{a.short}</div>
            {withNotes && a.managerNote && <div className="mini-add">📝 {a.managerNote}</div>}
            {withActivity && a.activity[0] && <div className="mini-add">↺ {a.activity[0].date}: {a.activity[0].text}</div>}
          </div>
          {a.attain ? <span className="w-meta">+{a.attain.toFixed(1)}%</span> : null}
          {a.action && <span className="btn btn-sm btn-primary" aria-hidden="true">{a.action}</span>}
        </div>
      ))}
    </>
  );
}

const rules: { key: string; label: string; sub: string; locked?: boolean }[] = [
  { key: "approveCustomerFacing", label: "Reps approve messages to new contacts", sub: "First notes, intro asks, LinkedIn", locked: true },
  { key: "repsAutoFollowups", label: "Reps can request auto-approve for follow-ups", sub: "Existing contacts on open opps only; you approve each request" },
  { key: "assetsOnStrong", label: "Hunter builds assets for Strong signals", sub: "Proposals and one-pagers, attached as drafts for review" },
  { key: "internalAuto", label: "Hunter does internal work on its own", sub: "Enrich, update the account plan, draft, queue SDR tasks" },
  { key: "sdrSendsTier34", label: "SDRs can send on Tier 3–4", sub: "Tier 1–2 stay with the AE unless handed off" },
  { key: "autoUpdateCrm", label: "Hunter edits CRM fields directly", sub: "Off: Hunter suggests fixes to the record owner" },
  { key: "repsChangeSignals", label: "Reps can change signal rules", sub: "Off: reps tune their feed, not the rules" },
];

function Guardrails({ locked, onCaps }: { locked: boolean; onCaps: () => void }) {
  const { s, set } = useStory();
  return (
    <div className="guard">
      {rules.map((r) => (
        <div key={r.key} className="toggle-row">
          <div><div>{r.label}</div><div className="w-meta">{r.sub}{r.locked ? " · always on" : ""}</div></div>
          <label className="slds-checkbox_toggle slds-grid">
            <input type="checkbox" checked={!!s.guardrails[r.key]} disabled={r.locked || locked} onChange={(e) => set({ guardrails: { ...s.guardrails, [r.key]: e.target.checked } })} aria-label={r.label} />
            <span className="slds-checkbox_faux_container"><span className="slds-checkbox_faux" /></span>
          </label>
        </div>
      ))}
      <div className="toggle-row">
        <div><div>Monthly cap per AE</div><div className="w-meta">Each AE spends from their own budget · Hunter pauses paid enrichment at 90%</div></div>
        <div className="seg seg-sm">{[10000, 15000, 20000].map((v) => <button key={v} className={s.aeCap === v ? "on" : ""} disabled={locked} onClick={() => set({ aeCap: v })}>{v / 1000}K</button>)}</div>
      </div>
      <button className="toggle-row pcard-click" onClick={onCaps}>
        <div><div>Org ceiling: 8M credits a month</div><div className="w-meta">400 AEs × {s.aeCap / 1000}K = {(400 * s.aeCap / 1e6).toFixed(1)}M max · estimate ~6.1M · Tier 4 slows first</div></div><span className="link">Caps</span>
      </button>
    </div>
  );
}
