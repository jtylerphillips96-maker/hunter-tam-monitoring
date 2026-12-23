"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { bySignal, teamRollup } from "@/data/team";
import { aeAccounts, leaderAccounts, type Acct, type Lane } from "@/data/accounts";
import { AccountBody, BulkDialog, Finder, PageTop, Peek, SignalChips, acctAnswer, type FItem } from "@/components/finder";
import { ReviewChat, Toast, WidgetHome, useToast, type Answer } from "@/components/ui";
import { useStory } from "@/state/story";

const m = (n: number) => `$${(n / 1e6).toFixed(2)}M`;

type LItem = { id: string; title: string; line: string; short: string; lane: Lane; who: "Hunter" | "You"; when?: string; value?: string; action?: string; acct?: Acct; body?: ReactNode };

export default function LeaderPage() {
  const { s, set, push } = useStory();
  const { msg, notify } = useToast();
  const [open, setOpen] = useState<string | null>(null);
  const [chat, setChat] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [bulk, setBulk] = useState<string[] | null>(null);
  if (!s.published) return <div><div className="eyebrow">Sales leader</div><h1 className="hero-title">Nothing yet.</h1><div className="hero-actions"><Link className="btn btn-primary" href="/revops">Go to step 1</Link></div></div>;

  const on = teamRollup.filter((t) => t.pipeline > 0);
  const perOn = on.reduce((a, t) => a + t.pipeline, 0) / on.reduce((a, t) => a + t.aes, 0);
  const perOff = 168000;
  const lift = Math.round((perOn / perOff - 1) * 100);
  const meridian = aeAccounts.find((x) => x.id === "meridian")!;
  const halcyon = aeAccounts.find((x) => x.id === "halcyon")!;

  const base: LItem[] = [
    { id: "signals", title: "West MM signal set", line: "Approve the signal set", short: "Drafted by Riley in RevOps · 3 signals", lane: "approve", who: "Hunter", when: "Now", action: "Approve for team",
      body: <><div className="label">What reps will get</div><ul className="list-dots">
        <li><b>Champion job changes:</b> champions and power users joining a Tier 1–2 account, days 0–90</li>
        <li><b>Earnings calls:</b> company-side speakers naming a live theme (≥80% eval gate)</li>
        <li><b>Hiring surges:</b> ≥2× the 90-day average in relevant functions, above a size floor</li></ul>
        <Link href="/revops" className="link">Full rules in the RevOps app</Link></> },
    { id: "keystone", title: "Keystone Retail Group", line: "Send Dev a nudge", short: "Act-today account, untouched 2 days · Dev Patel", lane: "approve", who: "Hunter", when: "Now", value: "~$120K", action: "Send nudge", acct: leaderAccounts.find((x) => x.id === "keystone") },
    { id: "recap", title: "Weekly recap to the CRO", line: "Send the recap Hunter drafted", short: `+${lift}% pipeline per AE · 64% task completion`, lane: "approve", who: "Hunter", when: "Fri", action: "Send recap",
      body: <div className="passage">West MM: +{lift}% pipeline per AE vs teams not yet on Hunter (target +20%). 131 of 212 signals acted on. Hiring surges trail at 54%; we&apos;re tuning the Tier 2 floor before wave 2.</div> },
    { id: "capraise", title: "Credit cap · Jordan Lee", line: "Approve +5K credits for Jordan this month", short: "92% of the 15K cap used · 3 act-today accounts waiting on enrichment", lane: "approve", who: "Hunter", when: "Now", value: "+$25", action: "Approve +5K",
      body: <><div className="costcard"><div className="costrow"><span>Used this month</span><b>13.8K of 15K</b></div><div className="costrow"><span>Waiting on enrichment</span><b>3 act-today accounts · ~4K credits</b></div><div className="costrow costtotal"><span>Raise for December</span><b>+5K credits ($25)</b></div></div><p className="w-meta">Hunter paused paid enrichment for Jordan at 90%. Approving lifts it for this month only.</p></> },
    { id: "pilotspend", title: "Preview signals · West MM", line: "Approve $480 a month for the 2 preview signals", short: "New finance leader + office expansion · Exa lookups", lane: "approve", who: "Hunter", when: "Today", value: "$480/mo", action: "Approve spend",
      body: <><div className="costcard"><div className="costrow"><span>Exa lookups (expansion + verification)</span><b>72K credits</b></div><div className="costrow"><span>ZoomInfo exec changes</span><b>24K credits</b></div><div className="costrow costtotal"><span>West MM, per month</span><b>96K credits · $480</b></div></div><p className="w-meta">RevOps turned the preview signals on; your team&apos;s spend needs your OK. Hunter reports the hit rate after 30 days.</p></> },
    { id: "adoption", title: "Adoption · 64%", line: "Post in #west-mm to drive adoption", short: "2 of 8 AEs haven't opened the feed this week", lane: "approve", who: "Hunter", when: "Today", action: "Post in Slack",
      body: <><div className="label">Draft post for #west-mm</div><div className="passage">Team: 131 of 212 Hunter signals got acted on last month, and Halcyon ($210K) started from one. Start tomorrow with your feed at 7:30. Approve Hunter&apos;s drafts first, then your moves. It takes about 10 minutes. Questions? Reply here.</div><div className="costcard" style={{ marginTop: ".75rem" }}><div className="costrow"><span>Opened the feed this week</span><b>6 of 8 AEs</b></div><div className="costrow"><span>Task view-to-completion</span><b>64% · target 60%</b></div></div></> },
    { id: "brightpath", title: "Brightpath Logistics", line: "Ask Ana for the account plan", short: "CFO named a Q2 travel consolidation · Ana Ruiz", lane: "you", who: "You", when: "Today", value: "~$240K", action: "Ask Ana", acct: leaderAccounts.find((x) => x.id === "brightpath") },
    { id: "coach", title: "Hiring surges", line: "Coach two AEs on JD evidence", short: "54% acted on vs 74% for job changes", lane: "you", who: "You", when: "This week", action: "Add to 1:1s",
      body: <>{bySignal.map((b) => <div key={b.signal} className="acct"><div style={{ flex: 1 }}>{b.signal}</div><b>{Math.round((b.actedOn / b.fired) * 100)}% acted</b></div>)}<p>Two AEs dismiss most Medium hiring surges. Coach on JD evidence, or ask RevOps to raise the Tier 2 floor.</p></> },
    { id: "nudge2", title: "Kai and Rosa", line: "Nudge the 2 AEs who haven't opened the feed", short: "Both have act-today accounts waiting", lane: "you", who: "You", when: "Today", action: "Nudge both",
      body: <p>Kai Nakamura has 3 act-today accounts waiting and Rosa Diaz has 2. A personal nudge from you works better than a reminder from Hunter.</p> },
    { id: "wave2", title: "Wave 2", line: "Decide when to switch on wave 2", short: `+${lift}% lift vs +20% target`, lane: "you", who: "You", when: "Jan 6", action: "Hold one more week",
      body: <>{teamRollup.map((t) => <div key={t.team} className="acct"><div style={{ flex: 1 }}>{t.team} · {t.aes} AEs</div><b>{t.pipeline ? m(t.pipeline) : "—"}</b></div>)}<p>Wave 2 is the comparison group. At +{lift}% vs +20%, cut Medium-only hiring surges from AE lists before switching it on.</p></> },
    { id: "halcyon", title: "Halcyon Health", line: "Jordan pushes for a close plan at 10:00", short: "$210K · Stage 3 · Jordan Lee", lane: "next", who: "Hunter", when: "10:00", value: "$210K", acct: halcyon },
    { id: "meridian", title: "Meridian Freight Systems", line: "Jordan's warm intro is out for approval", short: "4 signals stacked · Jordan Lee", lane: "next", who: "Hunter", when: "Today", value: "~$150K", acct: meridian },
    { id: "today", title: "Jordan's book today", line: `${s.aeDone.length} done · ${s.handoffs.length} hand-offs · ${s.sdrDone.length} SDR touches`, short: "Live from the AE and SDR lists", lane: "done", who: "Hunter",
      body: <ul className="list-dots"><li>{s.aeDone.length} AE actions done</li><li>{s.handoffs.length ? `Handed to Maya: ${s.handoffs.join(", ")}` : "No hand-offs yet"}</li><li>{s.sdrDone.length} SDR first touches sent</li><li>{s.memories.length} things Hunter learned from the team today</li></ul> },
  ];
  const isDone = (i: LItem) => s.leaderDone.includes(i.id) || (i.id === "signals" && s.signalsApproved);
  const items0 = base.map((i) => ({ ...i, lane: (isDone(i) ? "done" : i.lane) as Lane }));
  const act = (i: LItem, quiet?: boolean) => {
    push("leaderDone", i.id);
    if (i.id === "signals") set({ signalsApproved: true });
    if (!quiet) notify(i.id === "signals" ? "Approved for West MM. Live tomorrow." : i.id === "keystone" ? "Nudge sent to Dev in Slack" : i.id === "recap" ? "Recap sent to the CRO" : i.id === "brightpath" ? "Asked Ana in Slack" : i.id === "coach" ? "Added to Ana's and Dev's 1:1s" : i.id === "capraise" ? "Approved +5K credits for Jordan" : i.id === "pilotspend" ? "Pilot spend approved for West MM" : i.id === "adoption" ? "Posted in #west-mm" : i.id === "nudge2" ? "Nudged Kai and Rosa in Slack" : "Wave 2 held to Jan 13");
  };

  const items: FItem[] = items0.map((i) => ({
    id: i.id, title: i.title, line: i.line, sub: i.short, lane: i.lane, actor: i.who === "Hunter" ? "Hunter" : "Avery", when: i.when, value: i.value,
    signal: i.acct ? i.acct.signals.map((g) => g.kind).join(", ") : "—",
    chips: i.acct ? <SignalChips a={i.acct} /> : undefined,
    flags: i.acct && (s.managerNotes[i.id] ?? i.acct.managerNote) ? <span className="tag tag-yellow">📝 Your note</span> : undefined,
    action: i.action, onAct: i.action ? () => act(i) : undefined,
  }));

  // 1) the number first: attainment and forecast together, then 3× pipeline coverage
  const quota = 7.2, closed = 5.18, forecast = 6.77, openPipe = 5.25;
  const remaining = quota - closed;
  const cov = openPipe / remaining;
  const rag = (x: number) => (x >= 3 ? "green" : x >= 2 ? "yellow" : "red");
  const reps = [{ n: "Jordan Lee", c: 3.4 }, { n: "Kai Nakamura", c: 3.1 }, { n: "Ana Ruiz", c: 2.7 }, { n: "Rosa Diaz", c: 2.2 }, { n: "Dev Patel", c: 1.6 }];
  const registry = {
    number: { title: "Q4 attainment and forecast", size: "third" as const, render: () => (<>
      <div className="numrow"><div><div className="stat-big">{Math.round((closed / quota) * 100)}%</div><div className="stat-sub">attained · ${closed}M</div></div><div><div className="stat-big stat-soft">{Math.round((forecast / quota) * 100)}%</div><div className="stat-sub">forecast · ${forecast}M</div></div></div>
      <div className="bar"><span style={{ width: `${(closed / quota) * 100}%` }} /><span className="bar-up" style={{ width: `${((forecast - closed) / quota) * 100}%` }} /></div>
      <div className="stat-sub" style={{ fontSize: ".8rem" }}>${quota}M target · 6 weeks left · ${Math.round((quota - forecast) * 1000)}K short at forecast</div>
    </>) },
    coverage: { title: "Pipeline coverage", size: "third" as const, render: () => (<>
      <div className="stat-big"><span className={`rag rag-${rag(cov)}`} />{cov.toFixed(1)}×</div>
      <div className="stat-sub">${openPipe}M open vs ${remaining.toFixed(2)}M left to close · needs 3×</div>
      <div className="ragscale"><span className="r">&lt;2×</span><span className="y">2–3×</span><span className="g">3×+</span></div>
    </>) },
    byrep: { title: "Coverage by rep", size: "third" as const, render: () => reps.map((r) => <div key={r.n} className="reprow"><span className={`rag rag-${rag(r.c)}`} /><span style={{ flex: 1 }}>{r.n}</span><b>{r.c.toFixed(1)}×</b></div>) },
    signals: { title: "Pipeline by signal", size: "half" as const, render: () => bySignal.map((b) => <div key={b.signal} className="acct"><div style={{ flex: 1 }}>{b.signal}</div><span className="w-meta">{b.actedOn}/{b.fired} acted</span><b>{m(b.pipeline)}</b></div>) },
    teams: { title: "By team", size: "half" as const, render: () => teamRollup.map((t) => <div key={t.team} className="acct"><div style={{ flex: 1 }}>{t.team}</div><b>{t.pipeline ? m(t.pipeline) : "—"}</b></div>) },
  };

  const it = items0.find((x) => x.id === open);
  const ch = items0.find((x) => x.id === chat);
  const bulkItems = (bulk ?? []).map((id) => items0.find((x) => x.id === id)!).filter(Boolean);

  return (
    <div>
      <Toast msg={msg} />
      <PageTop title={<>West MM is at <span className="blue">72%</span> of the number.</>}
        sub={<>Forecast 94% with 6 weeks left. Coverage is <b>2.6×</b>, under the 3× you need.</>}
        editing={editing} onEdit={() => setEditing(!editing)} notify={notify} />

      <WidgetHome persona="leader" registry={registry} defaults={["number", "coverage", "byrep"]} editing={editing} />

      <h2 className="section-title">Activities and approvals</h2>
      <Finder persona="leader" items={items} onOpen={(id) => setOpen(id)} onBulk={setBulk} label="This week" unit="of team target" />

      {it && (
        <Peek open title={it.acct ? it.acct.name : it.line} sub={it.acct ? <>Tier {it.acct.tier} · {it.acct.rep ?? "Jordan Lee"} · {it.acct.stage}</> : it.short} onClose={() => setOpen(null)}
          footer={<>
            <div className="peek-tertiary" />
            <button className="btn btn-ai" onClick={() => { setOpen(null); setChat(it.id); }}>✦ Review with AI</button>
            {it.action && <button className="btn btn-primary" disabled={isDone(it)} onClick={() => act(it)}>{isDone(it) ? "Done ✓" : it.action}</button>}
          </>}>
          {it.acct ? <>
            <AccountBody a={{ ...it.acct, line: it.line, lane: it.lane }} notify={notify} teach={false} />
            <ManagerNote id={it.id} fallback={it.acct.managerNote} rep={it.acct.rep ?? "Jordan"} notify={notify} />
          </> : it.body}
        </Peek>
      )}

      <BulkDialog ids={bulk} names={bulkItems.map((x) => x.title)} onClose={() => setBulk(null)}
        rules={[
          { id: "ld-nudge", label: "Nudge reps on act-today accounts untouched for 2 days", sub: "A Slack note from you, drafted by Hunter" },
          { id: "ld-recap", label: "Send the Friday recap to the CRO", sub: "Same format every week" },
        ]}
        onConfirm={(rules) => { bulkItems.forEach((x) => act(x, true)); rules.forEach((r) => push("autoApprove", r)); setBulk(null); notify(`Done: ${bulkItems.length} actions`, rules.length ? "to nudge reps and send the recap without asking" : undefined); }} />

      <ReviewChat open={!!ch} onClose={() => setChat(null)} context={ch?.acct?.name ?? ch?.title ?? ""} sub={ch?.short}
        opener={ch?.acct ? `How is ${ch.acct.rep ?? "Jordan"} doing on ${ch.acct.name}, and where can I help?` : `Walk me through: ${ch?.line.toLowerCase()}.`}
        respond={(q): Answer => {
          if (ch?.acct) {
            const ans = acctAnswer({ ...ch.acct, line: ch.line }, q, [], ch.action && !isDone(ch) ? { label: ch.action, run: () => act(ch) } : undefined);
            ans.followups = ["Write a note for the rep", "Compare with the rest of the team"];
            if (q.toLowerCase().includes("note")) return { paras: ["Open the account and use <b>Note for the rep</b> at the bottom of the panel. It shows on the rep's account, above the next step."] };
            return ans;
          }
          return { paras: [`<b>${ch?.line}.</b> ${ch?.short}.`, "Open it to see the numbers behind it."], cites: ["Team rollup · Dec to date"], actions: ch?.action && !isDone(ch) ? [{ label: ch.action, run: () => act(ch) }] : [], followups: ["What should I coach on?"] };
        }} />
    </div>
  );
}

function ManagerNote({ id, fallback, rep, notify }: { id: string; fallback?: string; rep: string; notify: (m: string) => void }) {
  const { s, set } = useStory();
  const [text, setText] = useState(s.managerNotes[id] ?? fallback ?? "");
  return (
    <div>
      <div className="label">Note for {rep.split(" ")[0]}</div>
      <form className="field" onSubmit={(e) => { e.preventDefault(); set({ managerNotes: { ...s.managerNotes, [id]: text.trim() } }); notify(`Saved. ${rep.split(" ")[0]} sees it on the account.`); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. Push for a mutual close plan" aria-label={`Note for ${rep}`} />
        <button className="btn btn-sm btn-primary" type="submit">Save</button>
      </form>
    </div>
  );
}
