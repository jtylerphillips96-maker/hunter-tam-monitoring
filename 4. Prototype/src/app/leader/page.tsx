"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { bySignal, cost, teamRollup } from "@/data/team";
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
    { id: "keystone", title: "Keystone Retail Group", line: "Send Dev a nudge", short: "Strong signal, untouched 2 days · Dev Patel", lane: "approve", who: "Hunter", when: "Now", value: "~$120K", action: "Send nudge", acct: leaderAccounts.find((x) => x.id === "keystone") },
    { id: "recap", title: "Weekly recap to the CRO", line: "Send the recap Hunter drafted", short: `+${lift}% pipeline per AE · 64% interaction`, lane: "approve", who: "Hunter", when: "Fri", action: "Send recap",
      body: <div className="passage">West MM: +{lift}% pipeline per AE vs teams not yet on Hunter (target +20%). 131 of 212 signals acted on. Hiring surges trail at 54%; we&apos;re tuning the Tier 2 floor before wave 2.</div> },
    { id: "brightpath", title: "Brightpath Logistics", line: "Ask Ana for the account plan", short: "CFO named a Q2 travel consolidation · Ana Ruiz", lane: "you", who: "You", when: "Today", value: "~$240K", action: "Ask Ana", acct: leaderAccounts.find((x) => x.id === "brightpath") },
    { id: "coach", title: "Hiring surges", line: "Coach two AEs on JD evidence", short: "54% acted on vs 74% for job changes", lane: "you", who: "You", when: "This week", action: "Add to 1:1s",
      body: <>{bySignal.map((b) => <div key={b.signal} className="acct"><div style={{ flex: 1 }}>{b.signal}</div><b>{Math.round((b.actedOn / b.fired) * 100)}% acted</b></div>)}<p>Two AEs dismiss most Medium hiring surges. Coach on JD evidence, or ask RevOps to raise the Tier 2 floor.</p></> },
    { id: "wave2", title: "Wave 2", line: "Decide when to switch on wave 2", short: `+${lift}% lift vs +20% target`, lane: "you", who: "You", when: "Jan 6", action: "Hold one more week",
      body: <>{teamRollup.map((t) => <div key={t.team} className="acct"><div style={{ flex: 1 }}>{t.team} · {t.aes} AEs</div><b>{t.pipeline ? m(t.pipeline) : "—"}</b></div>)}<p>Wave 2 is the comparison group. At +{lift}% vs +20%, cut Medium-only hiring surges from AE lists before switching it on.</p></> },
    { id: "halcyon", title: "Halcyon Health", line: "Jordan pushes for a close plan at 10:00", short: "$210K · Stage 3 · Jordan Lee", lane: "next", who: "Hunter", when: "10:00", value: "$210K", acct: halcyon },
    { id: "meridian", title: "Meridian Freight Systems", line: "Jordan's warm intro is out for approval", short: "3 Strong signals · Jordan Lee", lane: "next", who: "Hunter", when: "Today", value: "~$150K", acct: meridian },
    { id: "today", title: "Jordan's book today", line: `${s.aeDone.length} done · ${s.handoffs.length} hand-offs · ${s.sdrDone.length} SDR touches`, short: "Live from the AE and SDR lists", lane: "done", who: "Hunter",
      body: <ul className="list-dots"><li>{s.aeDone.length} AE actions done</li><li>{s.handoffs.length ? `Handed to Maya: ${s.handoffs.join(", ")}` : "No hand-offs yet"}</li><li>{s.sdrDone.length} SDR first touches sent</li><li>{s.memories.length} things Hunter learned from the team today</li></ul> },
  ];
  const isDone = (i: LItem) => s.leaderDone.includes(i.id) || (i.id === "signals" && s.signalsApproved);
  const items0 = base.map((i) => ({ ...i, lane: (isDone(i) ? "done" : i.lane) as Lane }));
  const act = (i: LItem, quiet?: boolean) => {
    push("leaderDone", i.id);
    if (i.id === "signals") set({ signalsApproved: true });
    if (!quiet) notify(i.id === "signals" ? "Approved for West MM. Live tomorrow." : i.id === "keystone" ? "Nudge sent to Dev in Slack" : i.id === "recap" ? "Recap sent to the CRO" : i.id === "brightpath" ? "Asked Ana in Slack" : i.id === "coach" ? "Added to Ana's and Dev's 1:1s" : "Wave 2 held to Jan 13");
  };

  const items: FItem[] = items0.map((i) => ({
    id: i.id, title: i.title, line: i.line, sub: i.short, lane: i.lane, actor: i.who === "Hunter" ? "Hunter" : "Avery", when: i.when, value: i.value,
    signal: i.acct ? i.acct.signals.map((g) => g.kind).join(", ") : "—",
    chips: i.acct ? <SignalChips a={i.acct} /> : undefined,
    flags: i.acct && (s.managerNotes[i.id] ?? i.acct.managerNote) ? <span className="tag tag-yellow">📝 Your note</span> : undefined,
    action: i.action, onAct: i.action ? () => act(i) : undefined,
  }));

  // 1) the number first
  const quota = 7.2, closed = 5.18, forecast = 6.77;
  const registry = {
    attain: { title: "Q4 attainment", size: "third" as const, render: () => (<><div className="stat-big">{Math.round((closed / quota) * 100)}%</div><div className="stat-sub">${closed}M of ${quota}M · 6 weeks left</div><div className="bar"><span style={{ width: `${(closed / quota) * 100}%` }} /><span className="bar-up" style={{ width: `${((forecast - closed) / quota) * 100}%` }} /></div></>) },
    forecast: { title: "Forecast", size: "third" as const, render: () => (<><div className="stat-big">{Math.round((forecast / quota) * 100)}%</div><div className="stat-sub">${forecast}M committed + best case</div></>) },
    gap: { title: "Gap to the number", size: "third" as const, render: () => (<><div className="stat-big">${Math.round((quota - forecast) * 1000)}K</div><div className="stat-sub">Hunter-sourced open pipeline: $1.1M (2.6× the gap)</div></>) },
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
        sub="Forecast 94% with 6 weeks left. Hunter-sourced pipeline covers the gap 2.6×."
        editing={editing} onEdit={() => setEditing(!editing)} notify={notify} />

      <WidgetHome persona="leader" registry={registry} defaults={["attain", "forecast", "gap"]} editing={editing} />

      <h2 className="section-title">Activities</h2>
      <Finder persona="leader" items={items} onOpen={(id) => setOpen(id)} onBulk={setBulk} label="This week" unit="of team target" />

      <h2 className="section-title">What Hunter drove, and what it cost</h2>
      <div className="widgets" style={{ marginTop: ".75rem" }}>
        <div className="w w-third"><div className="w-head"><span className="w-title">Pipeline per AE</span></div><div className="stat-big">+{lift}%</div><div className="stat-sub">${Math.round(perOn / 1000)}K with Hunter vs ${Math.round(perOff / 1000)}K not yet on · target +20%</div></div>
        <div className="w w-third"><div className="w-head"><span className="w-title">Adoption</span></div><div className="stat-big">{cost.interactionRate}%</div><div className="stat-sub">positive task interaction · target 60%</div></div>
        <div className="w w-third"><div className="w-head"><span className="w-title">Cost</span></div><div className="stat-big">${cost.monitoringPerAe.toFixed(2)}</div><div className="stat-sub">monitoring per AE · bar ${cost.bar} · {Math.round((cost.creditsUsed / cost.ceiling) * 100)}% of the credit ceiling · each AE capped at 15K credits</div></div>
      </div>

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
          { id: "ld-nudge", label: "Nudge reps on Strong signals untouched for 2 days", sub: "A Slack note from you, drafted by Hunter" },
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
