"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { org } from "@/data/org";
import { aeAccounts, rateOf, ratingOrder, sdrAccounts } from "@/data/accounts";
import { analysis, combos, costEstimate, modelStats, rateWin, type Rating, haveVendors, moreSignals, recentArtifacts, roundFeedback, rounds, sigNames, sources, winStats, wonRows, type Marker, type SigKey, type Source } from "@/data/wins";
import { JobChangesRules } from "@/components/signals/JobChanges";
import { EarningsRules } from "@/components/signals/Earnings";
import { HiringRules } from "@/components/signals/Hiring";
import { Impact, Peek } from "@/components/finder";
import { Avatar, Credits, HunterMark, VendorMark } from "@/components/brand";
import { Toast, useToast } from "@/components/ui";
import { useStory } from "@/state/story";

/* Steps: 0 home · 1 closed-won analysis · 2 calibration · 3 data sources · 4 confirm cost · 5 what next
   6 daily brief artifact · 7 feedback given → publish · 8 published → guardrails · 9 saved (+ approval requests) */

const presets = ["Build TAM monitoring", "Update daily brief for sellers", "Conduct quarterly planning", "Build a report for leadership"];

const feedbackChips = ["Add sales manager notes", "Show activity history on each account", "Give SDRs 10 accounts a day"];
const feedbackReply: Record<string, string> = {
  "Add sales manager notes": "Added. A manager's note shows on the account, next to the next step. Managers write them from their own feed.",
  "Show activity history on each account": "Added. Each account shows recent touches between Navan and the account, from email, calendar and calls.",
  "Give SDRs 10 accounts a day": "Done. SDRs get up to 10 a day: the AE's hand-offs first, then Tier 3–4 by expected meetings.",
};

const thinkingFor: Record<number, string[]> = {
  1: [`Closed-won accounts in the last ${winStats.months} months: ${winStats.wins}`, "Signals available on those accounts today", `Pulling the ${winStats.window} days before each opp opened (free preview, paid by Salesforce)`],
  2: ["Picking 5 wins that cover every signal", "Placing each signal on a timeline before close"],
  3: ["Matching signals to the sources that carry them", "Checking what your org already has"],
  4: ["Estimating monthly volume per source", "Pricing it in Flex Credits"],
  6: ["Drafting the daily brief for AEs and SDRs", "Rating each account High, Medium or Low"],
};
const recal = ["Applying your feedback to the match rules", `Re-scoring ${winStats.wins} wins`];

export default function RevOpsPage() {
  const { s, set, push } = useStory();
  const { msg, notify } = useToast();
  const [panel, setPanel] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState<{ lines: string[]; vendors?: boolean } | null>(null);
  const [view, setView] = useState<string | null>(null);
  const [subbed, setSubbed] = useState<string[]>([]);
  const [sheet, setSheet] = useState<Source | null>(null);
  const [extras, setExtras] = useState<string[]>([]);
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
      const pending = el.querySelector(".reqs .btn-primary") && n >= 9;
      if (pending) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
      else if (last) el.scrollTo({ top: last.offsetTop - 20, behavior: "smooth" });
    }, 80);
    return () => clearTimeout(id);
  }, [n, fb.length, s.calRound, s.calNotes.length, s.published, busy, s.autoRequests.length, extras.length]);

  const go = (step: number) => {
    if (step <= n) return;
    const lines = thinkingFor[step];
    setView(null);
    if (!lines) { set({ buildStep: step }); return; }
    setThinking({ lines, vendors: step === 1 });
    setTimeout(() => { set({ buildStep: step }); setThinking(null); }, (step === 1 ? 1100 : 650) * lines.length + 400);
  };
  const calibrate = (f: string) => {
    push("calNotes", f);
    if (f === "Looks right") { go(3); return; }
    if (s.calRound < rounds.length) {
      setThinking({ lines: recal });
      setTimeout(() => { set({ calRound: s.calRound + 1 }); setThinking(null); }, 1700);
    } else go(3);
  };
  const start = (p: string) => {
    if (p !== presets[0]) { notify("In this demo, TAM monitoring is the flow that's wired up."); return; }
    go(1);
  };
  const giveFeedback = (f: string) => { push("briefFeedback", f); if (n < 7) set({ buildStep: 7 }); };
  const publish = () => { set({ published: true, buildStep: 8 }); notify("Published to West MM: 8 AEs, 3 SDRs. First brief tomorrow at 7:30."); };
  const needSub = sources.filter((x) => !x.have);
  const allSubbed = n > 3 || needSub.every((x) => subbed.includes(x.id));
  const totalCredits = costEstimate.reduce((t, c) => t + c.credits, 0);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const t = draft.trim();
    setDraft("");
    if (thinking) return;
    if (n === 0) return start(presets[0]);
    if (n === 2) return calibrate(t || "Looks right");
    if (n === 6 || n === 7) { if (t) giveFeedback(t); return; }
    if (n === 1) go(2); else if (n === 3 && allSubbed) go(4); else if (n === 4) go(5); else if (n === 5) go(6); else if (n === 8) set({ buildStep: 9 });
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
    <p>I checked <b>{winStats.wins} closed-won accounts from the last {winStats.months} months</b> against the signals your vendors carry today, and looked at the <b>{winStats.window} days before each opp was created</b>, on a representative sample of {modelStats.sample}. Salesforce covers this one-time history pull as a free preview <span className="assumption">[assumption: volumes]</span>.</p>
    <p><b>Share of wins with each signal:</b> hiring surges (42%), champion job changes (34%), new finance leaders (21%), earnings call themes (19%). Then I tested which signals and combinations best predict a win. Every account now gets <b>High (act now), Medium (act soon) or Low (watch)</b>. On your wins the model catches <b>{modelStats.recallHigh}% of real Highs</b> (recall), and {modelStats.precisionHigh}% of its Highs are right (precision). I favor recall: missing a High costs a deal. It retrains every month from a retro on each new win.</p>
    <p>Your TAM is <b>200,000 accounts in 400 books</b>, tiered T1 (top 5%) to T4 (bottom 50%) when books were built, from firmographic and behavioral data. I also learned your themes, champions and buying functions from those deals. <button className="link" onClick={() => setPanel("playbook")}>See tiers and what I learned</button></p>
    <p>Hover any signal on the right to see what fired and open the source.</p>
    {n === 1 && !thinking && <div className="ai-actions"><button className="btn btn-sm btn-primary" onClick={() => go(2)}>Review 5 wins one by one</button></div>}
  </> });
  if (n >= 2) {
    turns.push({ me: "Review 5 wins one by one" });
    for (let r = 1; r <= s.calRound; r++) {
      if (r > 1) {
        turns.push({ me: s.calNotes[r - 2] });
        turns.push({ ai: <p>Applied: {s.calNotes[r - 2].toLowerCase().includes("seasonal") ? "seasonal hiring (same roles, same months last year) no longer counts" : "new CFOs and controllers are now their own signal"}. Re-scored all wins. <b>Here are 5 more.</b></p> });
      } else {
        turns.push({ ai: <p>On the right, one win at a time: each signal on a timeline before the opp. Use ‹ › to move through all 5, mark anything wrong, or tell me.</p> });
      }
    }
    if (n === 2 && !thinking) turns.push({ ai: <div className="followups" style={{ marginLeft: 0 }}>{(roundFeedback[s.calRound - 1] ?? ["Looks right"]).filter((f) => !s.calNotes.includes(f) || f === "Looks right").map((f) => <button key={f} className={`followup ${f === "Looks right" ? "followup-primary" : ""}`} onClick={() => calibrate(f)}>{f === "Looks right" ? "Looks right. Confirm the signals" : f}</button>)}</div> });
  }
  if (n >= 3) {
    turns.push({ me: "Looks right. Confirm the signals" });
    turns.push({ ai: <>
      <p><b>Confirmed: 3 core signals and 2 in preview.</b> You&apos;re covered on 3 signals with the vendors you already have. 2 need new vendors, and you can sign up here without a contract.</p>
      <p className="w-meta"><span className="tag tag-violet">Preview</span> signals run for your whole org, labeled Preview in the feed, until they hold up on the monthly retro of your wins.</p>
      <div className="subs">{sources.map((x) => (
        <div key={x.id} className="sub">
          <VendorMark name={x.vendor} color={x.color} ink={x.ink} />
          <div style={{ flex: 1 }}><b>{x.vendor}</b> <span className="w-meta">· {x.feed}</span><div className="w-meta">For: {x.signals} · {x.price.includes("credits") ? <Credits>{x.price}</Credits> : x.price}</div></div>
          {x.have ? <span className="tag tag-green">✓ Connected</span> : subbed.includes(x.id) || n > 3 ? <span className="tag tag-green">✓ Subscribed</span> : <button className="btn btn-sm btn-primary" onClick={() => setSheet(x)}>Subscribe</button>}
        </div>
      ))}</div>
      <div className="chips" style={{ margin: ".4rem 0" }}><span className="w-meta">Match rules:</span>{(["job", "earnings", "hiring"] as const).map((k) => <button key={k} className="chip-btn chip-sm" onClick={() => setPanel(k)}>{sigNames[k]}</button>)}</div>
      <p className="w-meta">Quartr has the widest earnings coverage we found (18,000+ companies, live transcription). <button className="link" onClick={() => setPanel("data")}>What we send to vendors</button></p>
      {n === 3 && !thinking && <div className="ai-actions"><button className="btn btn-sm btn-primary" disabled={!allSubbed} onClick={() => go(4)}>{allSubbed ? "Continue to cost" : `Subscribe to ${needSub.filter((x) => !subbed.includes(x.id)).map((x) => x.vendor).join(" and ")} to continue`}</button></div>}
    </> });
  }
  if (n >= 4) {
    turns.push({ me: "Continue to cost" });
    turns.push({ ai: <>
      <p>Before anything runs, here&apos;s the estimated monthly cost for your org: 200,000 accounts, billed once in Flex Credits <span className="assumption">[assumption]</span>.</p>
      <div className="costcard">
        <div className="costgroup">Signals · billed to your org</div>
        {costEstimate.filter((c) => c.group === "org").map((c) => <div key={c.line} className="costrow"><span>{c.line}</span><Credits>{(c.credits / 1e6).toFixed(1)}M</Credits></div>)}
        <div className="costgroup">Enrichment · from each AE&apos;s monthly cap</div>
        {costEstimate.filter((c) => c.group === "ae").map((c) => <div key={c.line} className="costrow"><span>{c.line}</span><Credits>{(c.credits / 1e6).toFixed(1)}M</Credits></div>)}
        <div className="costrow costtotal"><span>Total · ${Math.round(totalCredits * 0.005).toLocaleString()} a month</span><Credits>{(totalCredits / 1e6).toFixed(1)}M credits</Credits></div>
        <div className="w-meta" style={{ marginTop: ".4rem" }}>Under your 5M org ceiling. A quiet account costs about $0.</div>
      </div>
      {n === 4 && !thinking && <div className="ai-actions"><button className="btn btn-sm btn-primary" onClick={() => go(5)}>Confirm cost</button></div>}
    </> });
  }
  if (n >= 5) {
    turns.push({ me: "Confirm cost" });
    turns.push({ ai: <>
      <p><b>Confirmed.</b> I wrote 5 Signal records and the subscriptions to your org. What next?</p>
      {n === 5 && !thinking && <div className="options">
        <button className="option" onClick={() => go(6)}><b>Add to dashboards</b><span>Put the daily brief in front of AEs and SDRs</span></button>
        <button className="option" onClick={() => setExtras([...extras, "more"])} disabled={extras.includes("more")}><b>Find more signals</b><span>Signals from vendors you don&apos;t use yet</span></button>
        <button className="option" onClick={() => setExtras([...extras, "books"])} disabled={extras.includes("books")}><b>Use signals to improve book creation</b><span>Rebalance books around where signals are firing</span></button>
      </div>}
    </> });
    extras.forEach((x) => {
      if (x === "more") {
        turns.push({ me: "Find more signals" });
        turns.push({ ai: <><p>Three signals your current vendors don&apos;t carry, each from a Gateway vendor you could add <span className="assumption">[assumption: hit rates]</span>:</p>
          <div className="subs">{moreSignals.map((m) => <div key={m.name} className="sub"><VendorMark name={m.vendor} color="#6e6e73" /><div style={{ flex: 1 }}><b>{m.name}</b> <span className="w-meta">· {m.vendor}</span><div className="w-meta">{m.why} · {m.lift}</div></div><button className="btn btn-sm btn-soft" onClick={() => notify(`${m.name} added as a pilot. Hunter will check it on your wins first.`)}>Test on my wins</button></div>)}</div></> });
      } else {
        turns.push({ me: "Use signals to improve book creation" });
        turns.push({ ai: <><p><b>312 Tier 1–2 accounts rated High</b> sit in 9 books that are already at capacity, while 4 books have none. Moving 46 accounts evens it out without touching open opps.</p><div className="ai-actions"><button className="btn btn-sm btn-soft" onClick={() => notify("Book plan draft saved (mock)")}>Draft the book plan</button></div></> });
      }
    });
  }
  if (n >= 6) {
    turns.push({ me: "Add to dashboards" });
    turns.push({ ai: <>
      <p>I drafted the <b>daily brief</b>: a feed ranked High (act now), Medium (act soon) and Low (watch), with Hunter&apos;s work kept apart from the rep&apos;s. AEs get Tier 1–2; SDRs get Tier 3–4 plus the AE&apos;s hand-offs. 7:30 local, in Salesforce and Slack.</p>
      <p>What would you change?</p>
      {!s.published && !thinking && <div className="followups" style={{ marginLeft: 0 }}>{feedbackChips.filter((f) => !fb.includes(f)).map((f) => <button key={f} className="followup" onClick={() => giveFeedback(f)}>{f}</button>)}</div>}
    </> });
  }
  fb.forEach((f, i) => {
    turns.push({ me: f });
    turns.push({ ai: <p>{feedbackReply[f] ?? <>Got it: “{f}.” I applied it to the brief.</>} <span className="w-meta">Now v{i + 2}.</span></p> });
  });
  if (n >= 7 && !s.published) turns.push({ ai: <><p>Ready when you are. Publishing sends it to <b>West MM</b> (8 AEs, 3 SDRs). Their manager approves the signal set.</p><div className="ai-actions"><button className="btn btn-sm btn-primary" onClick={publish}>Publish to West MM</button></div></> });
  if (n >= 8) {
    turns.push({ me: "Publish to West MM" });
    turns.push({ ai: <>
      <p><b>Published.</b> The first brief goes out tomorrow at 7:30. Last step: <b>what can Hunter and reps do without asking, and how much can each AE spend?</b></p>
      <Guardrails locked={n >= 9} />
      {n === 8 && <div className="ai-actions"><button className="btn btn-sm btn-primary" onClick={() => set({ buildStep: 9 })}>Save guardrails</button></div>}
    </> });
  }
  if (n >= 9) {
    turns.push({ me: "Save guardrails" });
    turns.push({ ai: <><p>Saved. New contacts always wait for the rep. Each AE gets <Credits>{s.aeCap.toLocaleString()} credits</Credits> a month for contacts (about ${Math.round(s.aeCap * 0.005)}), and Hunter pauses paid enrichment at 90%. Signals bill to the org, under the 5M ceiling.</p><div className="ai-actions"><Link className="btn btn-sm btn-primary" href="/ae">See Jordan&apos;s feed →</Link></div></> });
  }
  // RevOps approves reps' requests to let AI send customer-facing messages without asking
  if (n >= 9 && s.autoRequests.length) {
    const decide = (type: string, status: "approved" | "declined") => {
      set({ autoRequests: s.autoRequests.map((x) => (x.type === type ? { ...x, status } : x)), autoApprove: status === "approved" ? [...new Set([...s.autoApprove, type])] : s.autoApprove.filter((t) => t !== type) });
      notify(status === "approved" ? "Approved. Auto-approve is on for that type." : "Declined. Hunter keeps asking the rep.");
    };
    turns.push({ ai: <>
      <p><b>Approval requests.</b> Reps asked to let Hunter send these customer-facing messages without asking each time. You decide; reps can always undo within 10 minutes.</p>
      <div className="subs reqs">{s.autoRequests.map((r) => (
        <div key={r.type} className="sub">
          <Avatar who={r.who} size={30} />
          <div style={{ flex: 1 }}><b>{r.who}</b> wants to auto-approve <b>{r.type}</b><div className="w-meta">{r.type.includes("open opps") ? "Existing contacts only · 31 sent last month, 0 edited before sending" : "Tier 3–4 only · 48 sent last month, 3 edited before sending"} <span className="assumption">[mock]</span></div></div>
          {r.status === "pending" ? <><button className="btn btn-sm btn-soft" onClick={() => decide(r.type, "declined")}>Decline</button><button className="btn btn-sm btn-primary" onClick={() => decide(r.type, "approved")}>Approve</button></>
            : <span className={`tag ${r.status === "approved" ? "tag-green" : ""}`}>{r.status === "approved" ? "Approved ✓" : "Declined"}</span>}
        </div>
      ))}</div>
    </> });
  }

  /* ---------- Artifacts on the right, picked from a drop-down ---------- */
  const avail: { id: string; label: string }[] = [];
  if (n >= 1) avail.push({ id: "wins", label: "Closed-won analysis" });
  if (n >= 2) avail.push({ id: "cal", label: `Calibration · round ${s.calRound}` });
  if (n >= 6) avail.push({ id: "brief", label: `Daily brief · v${1 + fb.length}` });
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
            {thinking && <Thinking lines={thinking.lines} vendors={thinking.vendors} />}
          </div>
        </div>
        <div className="composer-wrap">
          <form className="composer" onSubmit={send}>
            <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={n === 2 ? "Tell Hunter what's wrong with these wins…" : n === 6 || n === 7 ? "Tell Hunter what to change in the brief…" : "Reply to Hunter…"} aria-label="Message Hunter" />
            <button className="send" type="submit" aria-label="Send">↑</button>
          </form>
        </div>
      </section>

      <section className="artifact" aria-label="Artifact">
        {avail.length === 0 ? <div className="artifact-empty"><span className="w-meta">The artifact appears here</span></div> : <>
          <header className="artifact-head">
            <label className="art-pick">
              <select value={current} onChange={(e) => setView(e.target.value)} aria-label="Choose an artifact">
                {avail.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
              </select>
              <span aria-hidden="true">▾</span>
            </label>
            {current === "brief" && (s.published ? <span className="tag tag-green">Published</span> : <span className="tag">Draft</span>)}
          </header>
          <div className="artifact-body">
            {current === "wins" && <WinsArtifact />}
            {current === "cal" && <Calibration key={s.calRound} round={s.calRound} />}
            {current === "brief" && <BriefArtifact tab={tab} setTab={setTab} fb={fb} />}
          </div>
        </>}
      </section>

      <Peek open={!!sheet} title={sheet ? `Subscribe to ${sheet.vendor}` : ""} sub={sheet ? `${sheet.feed} · ${sheet.price}` : undefined} onClose={() => setSheet(null)}>
        {sheet && <VendorTerms src={sheet} onAgree={() => { setSubbed([...subbed, sheet.id]); setSheet(null); notify(`Subscribed to ${sheet.vendor} for your org. Billed in Flex Credits.`); }} />}
      </Peek>
      <Peek open={panel === "playbook"} title="Your TAM and what Hunter learned" sub="From 585 wins in the last 6 months" onClose={() => setPanel(null)}>
        <div className="signal-row"><div className="label">What you sell</div><div>Travel booking + expense management for mid-market finance and travel teams</div><div className="w-meta">From: your product catalog and won-deal notes</div></div>
        <table className="ftable"><thead><tr><th>Tier</th><th>Share</th><th>Accounts</th><th>Signals go to</th></tr></thead>
          <tbody>{org.tiers.map((t) => <tr key={t.tier}><td>Tier {t.tier}</td><td>{t.share}</td><td>{t.accounts.toLocaleString()}</td><td>{t.focus === "SDR queue" ? "SDR feed" : "AE feed"}</td></tr>)}</tbody></table>
        {org.inferred.map((i) => <div key={i.label} className="signal-row"><div className="label">{i.label}</div><div>{i.value}</div><div className="w-meta">From: {i.from}</div></div>)}
      </Peek>
      <Peek open={panel === "data"} title="What we send to vendors" onClose={() => setPanel(null)}>
        <ul className="list-dots">
          <li><b>Fields:</b> account domain, LinkedIn company URL, ticker, function filters. No tiers, themes or deal data.</li>
          <li><b>Subscriptions:</b> one per org per vendor, billed in Flex Credits.</li>
          <li><b>Region and retention:</b> the org&apos;s data region; 90 days, then expired.</li>
          <li><b>Deletion:</b> removing an account stops events the next day and purges it at the vendor.</li>
          <li><b>Job changes:</b> vendor outputs only, never scraping; EU contacts get GDPR Art. 14 notice.</li>
        </ul>
        <div className="chips">{(["job", "earnings", "hiring"] as const).map((k) => <button key={k} className="chip-btn" onClick={() => setPanel(k)}>{sigNames[k]} rules</button>)}</div>
      </Peek>
      <Peek open={panel === "job"} title="Champion job changes" sub="What counts as a meaningful match" onClose={() => setPanel(null)}><JobChangesRules /></Peek>
      <Peek open={panel === "earnings"} title="Earnings calls" sub="What to listen for, and a passage that qualifies" onClose={() => setPanel(null)}><EarningsRules /></Peek>
      <Peek open={panel === "hiring"} title="Hiring surges" sub="Which roles count, and what makes it meaningful" onClose={() => setPanel(null)}><HiringRules /></Peek>
    </div>
  );
}

/* ---------- Vendor agreement in a bottom sheet ---------- */
function VendorTerms({ src, onAgree }: { src: Source; onAgree: () => void }) {
  const [ok, setOk] = useState(false);
  return (
    <div className="detail">
      <section className="contact"><VendorMark name={src.vendor} color={src.color} ink={src.ink} size={40} /><div style={{ flex: 1 }}><b>{src.vendor}</b><div className="w-meta">{src.signals}</div></div><Credits>{src.price}</Credits></section>
      <section><div className="label">Agreement summary</div><ul className="list-dots">{src.terms?.map((t) => <li key={t}>{t}</li>)}</ul></section>
      <section className="w-meta">Signed once for your org through the Salesforce Data Vendor Gateway. Your users don&apos;t need a {src.vendor} account. <a href="#" onClick={(e) => e.preventDefault()}>Read the full terms ↗</a></section>
      <label className="agree"><input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} /> I agree to the {src.vendor} terms for Navan, and I&apos;m authorized to approve this spend.</label>
      <div className="dialog-foot"><button className="btn btn-primary" disabled={!ok} onClick={onAgree}>Agree and subscribe</button></div>
    </div>
  );
}

/* ---------- Planner: a Claude Code-style plan. Each step checks off; the current one shimmers ---------- */
function Thinking({ lines, vendors }: { lines: string[]; vendors?: boolean }) {
  const step = vendors ? 1100 : 650;
  const [k, setK] = useState(0);
  const [v, setV] = useState(0);
  const [t, setT] = useState(0);
  useEffect(() => { const id = setInterval(() => setK((x) => Math.min(lines.length, x + 1)), step); return () => clearInterval(id); }, [lines.length, step]);
  useEffect(() => { if (!vendors) return; const id = setInterval(() => setV((x) => (x + 1) % haveVendors.length), 360); return () => clearInterval(id); }, [vendors]);
  useEffect(() => { const id = setInterval(() => setT((x) => x + 1), 1000); return () => clearInterval(id); }, []);
  const now = lines[Math.min(k, lines.length - 1)];
  return (
    <div className="planner" role="status" aria-live="polite">
      <div className="planner-head">
        <span className="planner-spark" aria-hidden="true">✻</span>
        <span className="planner-verb">{now}…</span>
        <span className="planner-meta">{t}s · {Math.min(k, lines.length)}/{lines.length}</span>
      </div>
      <ol className="planner-list">{lines.map((l, i) => (
        <li key={l} className={i < k ? "done" : i === k ? "now" : ""}>
          <span className="planner-box" aria-hidden="true">{i < k ? "✓" : ""}</span>
          <span className="planner-text">{l}
            {vendors && i === 1 && i <= k && (
              <span className="vcycle">{haveVendors.map((x, j) => <span key={x.name} className={`vchip ${i < k || j === v ? "on" : ""}`}><VendorMark name={x.name} color={x.color} ink={x.ink} size={18} /> {x.name}</span>)}</span>
            )}
          </span>
        </li>
      ))}</ol>
      <div className="planner-bar"><i style={{ width: `${(Math.min(k, lines.length) / lines.length) * 100}%` }} /></div>
    </div>
  );
}

/** Each signal's source opens from its hover card */
const sourceLink = (source: string) =>
  source.includes("job postings") ? "View the job posting" : source.includes("Earnings") ? "Read the transcript" : source.includes("Exa") ? "Read the article" : `Open in ${source.split(" ")[0]}`;

function SigChip({ hit }: { hit: { key: SigKey; days: number; source: string; text: string } }) {
  return (
    <span className="sigchip" tabIndex={0}>
      ✓ {sigNames[hit.key]}
      <span className="sigpop" role="tooltip">
        <span className="sigpop-top"><HunterMark size={18} /> <b>{sigNames[hit.key]}</b></span>
        <span className="sigpop-line">{hit.text}</span>
        <span className="w-meta">{hit.days} days before close · {hit.source}</span>
        <a className="sigpop-link" href="#" onClick={(e) => e.preventDefault()} title="Mock link">{sourceLink(hit.source)} ↗</a>
      </span>
    </span>
  );
}

function WinsArtifact() {
  return (
    <>
      <div className="eyebrow">Closed-won analysis · last {winStats.months} months · signals ≤{winStats.window} days before the opp opened</div>
      <div className="artifact-title">{winStats.wins} wins. What came first?</div>
      <div className="bars">{analysis.map((a, i) => (
        <div key={a.key} className={`barrow ${a.keep === "drop" ? "bar-drop" : ""}`}>
          <span className="barname"><span className="w-meta" style={{ width: 14 }}>{i + 1}</span>{a.name}{a.keep === "pilot" && <span className="tag tag-violet" title="Runs for your org, labeled Preview, until it holds up on the monthly retro">Preview</span>}{a.keep === "drop" && <span className="tag">Too rare</span>}</span>
          <span className="bartrack"><span style={{ width: `${a.pct}%`, background: a.keep === "core" ? "linear-gradient(90deg,#0a84ff,#5e5ce6)" : a.keep === "pilot" ? "#b79cf0" : "#d1d1d6" }} /></span>
          <span className="barpct"><b>{a.pct}%</b> <span className="w-meta">{a.note || "of all wins"}</span></span>
        </div>
      ))}</div>
      <div className="label" style={{ marginTop: "1.25rem" }}>What predicts a win · combinations the model found</div>
      <div className="combos">{combos.map((c) => <div key={c.combo} className="combo"><span>{c.combo}</span><span className="w-meta">{c.share}% of wins</span><span className={`rate rate-${c.rating.toLowerCase()}`}>{c.rating}</span></div>)}</div>
      <div className="scorenote">Model on {modelStats.sample} sampled wins · <b>recall on High {modelStats.recallHigh}%</b> · precision {modelStats.precisionHigh}% · retrained monthly · reps see High / Medium / Low only</div>
      <div className="label" style={{ marginTop: "1.25rem" }}>The wins · showing 12 of {winStats.wins} · hover a signal to see what fired</div>
      <table className="ftable wins">
        <thead><tr><th>Account</th><th>Size</th><th>Deal won</th><th>Signals before the opp</th><th>Model</th></tr></thead>
        <tbody>{wonRows.map((r) => (
          <tr key={r.name}>
            <td><b>{r.name}</b><div className="w-meta">{r.industry} · won {r.won}</div></td><td>{r.size}</td><td>{r.deal}</td>
            <td><div className="sigchips">{r.hits.length ? r.hits.map((h) => <SigChip key={h.key} hit={h} />) : <span className="w-meta">No signal before the opp</span>}</div></td>
            <td><span className={`rate rate-${rateWin(r.hits.map((h) => h.key)).toLowerCase()}`}>{rateWin(r.hits.map((h) => h.key))}</span></td>
          </tr>
        ))}</tbody>
      </table>
    </>
  );
}

const dot: Record<SigKey, string> = { job: "#0a84ff", earnings: "#30a46c", hiring: "#e5890a", leader: "#8e4ec6", expansion: "#e5484d" };

function Calibration({ round }: { round: number }) {
  const [votes, setVotes] = useState<Record<string, "up" | "down">>({});
  const [i, setI] = useState(0);
  const samples = rounds[Math.min(round, rounds.length) - 1];
  const x = samples[i];
  const span = x.opp + winStats.window; // look back the 90 days before the opp opened
  const pos = (d: number) => `${Math.max(0, 100 - (d / span) * 100)}%`;
  const steps = [...x.markers].sort((a, b) => b.day - a.day).reduce<(Marker & { id: string; on: boolean; level: Rating })[]>((acc, m) => {
    const id = x.name + m.text;
    const on = !(m.flagged || votes[id] === "down");
    const keys = [...acc.filter((st) => st.on).map((st) => st.key), ...(on ? [m.key] : [])];
    return [...acc, { ...m, id, on, level: keys.length ? rateWin(keys) : "Low" }];
  }, []);
  const final: Rating = steps.length ? steps[steps.length - 1].level : "Low";
  const cross = steps.find((st) => st.level === "High");
  const when = (lv: Rating) => steps.find((st) => st.level === lv || (lv === "Medium" && st.level === "High"));
  return (
    <>
      <div className="cal-top">
        <div><div className="eyebrow">Calibration · round {round}</div><div className="artifact-title" style={{ marginBottom: 0 }}>Does this match how the deal started?</div></div>
        <div className="cycler"><button className="cyc" aria-label="Previous win" disabled={i === 0} onClick={() => setI(i - 1)}>‹</button><span className="w-meta">{i + 1} of {samples.length}</span><button className="cyc" aria-label="Next win" disabled={i === samples.length - 1} onClick={() => setI(i + 1)}>›</button></div>
      </div>
      <div className="cal-one" key={x.name}>
        <div className="tl-head"><b style={{ fontSize: "1.15rem" }}>{x.name}</b><span className="w-meta">{x.industry} · {x.size} employees · {x.amount} won · opp {x.opp} days before close</span></div>
        {x.note && <div className="tl-note">✓ {x.note}</div>}

        <div className="stack-sum">
          <div><span className={`rate rate-big rate-${final.toLowerCase()}`}>{final}</span><div className="w-meta" style={{ marginTop: ".3rem" }}>{final === "High" ? "act now" : final === "Medium" ? "act soon" : "watch"} · what the model says</div></div>
          <div className="stack-verdict">{cross
            ? <><b>Hunter would have rated it High {cross.day} days before close</b>, {cross.day - x.opp} days before the opp opened, once {steps.filter((st) => st.on && st.day >= cross.day).length} signals stacked.</>
            : <><b>Never reached High</b>. A miss like this lowers recall, so the monthly retro learns from it.</>}</div>
        </div>

        <div className="ladder">{(["Low", "Medium", "High"] as Rating[]).map((lv) => {
          const st = lv === "Low" ? steps[0] : when(lv);
          return <div key={lv} className={`rung rung-${lv.toLowerCase()} ${st ? "on" : ""}`}><b>{lv}</b><span className="w-meta">{st ? `${st.day} days before close` : "not reached"}</span></div>;
        })}</div>

        <div className="tl-scale"><span>{span} days before close</span><span>{Math.round((span * 2) / 3)}</span><span>{Math.round(span / 3)}</span><span>Won</span></div>
        <div className="tl-track tl-big">
          <span className="tl-opp" style={{ left: pos(x.opp) }} title="Opp created">Opp</span>
          {cross && <span className="tl-cross" style={{ left: pos(cross.day) }} title="Rated High" />}
          <span className="tl-won">Won</span>
          {steps.map((m) => <span key={m.id} className="tl-mark" style={{ left: pos(m.day), background: dot[m.key], opacity: m.on ? 1 : 0.35 }} title={m.text} />)}
        </div>

        <div className="label" style={{ marginTop: ".9rem" }}>How the signals stacked, oldest first</div>
        <ul className="tl-list">{steps.map((m) => (
          <li key={m.id} className={`tl-item ${votes[m.id] === "down" ? "voted-down" : ""}`}>
            <span className="sigdot" style={{ background: dot[m.key] }} />
            <span style={{ flex: 1 }}><b>{sigNames[m.key]}</b> · {m.day} days before close<span className="w-meta" style={{ display: "block" }}>{m.text} · {m.source} · <a href="#" onClick={(e) => e.preventDefault()} title="Mock link">{sourceLink(m.source)} ↗</a></span>{m.flagged && <span className="tag tag-amber">Check this</span>}</span>
            <span className={`rate rate-${m.level.toLowerCase()} ${m.on ? "" : "rate-off"}`}>→ {m.level}</span>
            <button className={`vote ${votes[m.id] === "up" ? "on" : ""}`} aria-label="Right signal" onClick={() => setVotes({ ...votes, [m.id]: "up" })}>✓</button>
            <button className={`vote ${votes[m.id] === "down" ? "on" : ""}`} aria-label="Wrong signal" onClick={() => setVotes({ ...votes, [m.id]: "down" })}>✗</button>
          </li>
        ))}</ul>
      </div>
      <div className="cal-dots">{samples.map((sm, j) => <button key={sm.name} className={j === i ? "on" : ""} onClick={() => setI(j)} aria-label={sm.name} />)}</div>
    </>
  );
}

function BriefArtifact({ tab, setTab, fb }: { tab: "ae" | "sdr"; setTab: (t: "ae" | "sdr") => void; fb: string[] }) {
  const withNotes = fb.includes("Add sales manager notes");
  const withActivity = fb.includes("Show activity history on each account");
  const list = (tab === "ae" ? aeAccounts : sdrAccounts).filter((a) => a.lane !== "done").sort((a, b) => ratingOrder[rateOf(a)] - ratingOrder[rateOf(b)] || (b.attain ?? 0) - (a.attain ?? 0)).slice(0, tab === "sdr" && fb.includes("Give SDRs 10 accounts a day") ? 10 : 6);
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
          <Impact level={rateOf(a)} why={a.signals.map((g) => g.kind).join(", ")} />
        </div>
      ))}
    </>
  );
}

const rules: { key: string; label: string; sub: string; locked?: boolean }[] = [
  { key: "approveCustomerFacing", label: "Reps approve messages to new contacts", sub: "First notes, intro asks, LinkedIn", locked: true },
  { key: "repsAutoFollowups", label: "Reps can request auto-approve for follow-ups", sub: "Existing contacts only (AE open opps, SDR Tier 3–4); you approve each request" },
  { key: "assetsOnStrong", label: "Hunter builds assets for High accounts", sub: "Proposals and one-pagers, attached as drafts for review" },
  { key: "internalAuto", label: "Hunter does internal work on its own", sub: "Enrich, update the account plan, draft, queue SDR tasks" },
  { key: "sdrSendsTier34", label: "SDRs can send on Tier 3–4", sub: "Tier 1–2 stay with the AE unless handed off" },
  { key: "autoUpdateCrm", label: "Hunter edits CRM fields directly", sub: "Off: Hunter suggests fixes to the record owner" },
  { key: "repsChangeSignals", label: "Reps can change signal rules", sub: "Off: reps tune their feed, not the rules" },
];

function Guardrails({ locked }: { locked: boolean }) {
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
        <div><div>Monthly enrichment cap per AE</div><div className="w-meta">Contacts and lookups an AE asks for · Hunter pauses paid enrichment at 90%</div></div>
        <div className="seg seg-sm">{[10000, 15000, 20000].map((v) => <button key={v} className={s.aeCap === v ? "on" : ""} disabled={locked} onClick={() => set({ aeCap: v })}>{v / 1000}K</button>)}</div>
      </div>
      <div className="toggle-row">
        <div><div>Org ceiling</div><div className="w-meta">Estimate ~3.6M a month: 2.7M signals + 0.9M contacts · Tier 4 slows first near the ceiling</div></div><Credits>5M credits</Credits>
      </div>
    </div>
  );
}
