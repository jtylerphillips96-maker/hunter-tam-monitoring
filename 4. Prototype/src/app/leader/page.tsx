"use client";

import Link from "next/link";
import { useState } from "react";
import { bySignal, cost, teamRollup } from "@/data/team";
import { BottomSheet, Row, ReviewChat, Toast, WidgetHome, useToast, type Answer } from "@/components/ui";
import { useStory } from "@/state/story";

const m = (n: number) => `$${(n / 1e6).toFixed(2)}M`;

const top = [
  { id: "brightpath", name: "Brightpath Logistics", rep: "Ana Ruiz", tier: 1, why: "Earnings call · Strong", impact: "~$240K new pipeline", action: "Ask Ana for the plan" },
  { id: "halcyon", name: "Halcyon Health", rep: "Jordan Lee", tier: 1, why: "Hiring surge on an open opp", impact: "$210K, closing this quarter", action: "Join the 10:00 call" },
  { id: "meridian", name: "Meridian Freight Systems", rep: "Jordan Lee", tier: 1, why: "Earnings + job change + hiring", impact: "~$150K new pipeline", action: "Back the warm intro" },
  { id: "northgate", name: "Northgate Supply", rep: "Jordan Lee", tier: 2, why: "Earnings call on an open opp", impact: "$140K open opp", action: "Review the follow-up" },
  { id: "keystone", name: "Keystone Retail Group", rep: "Dev Patel", tier: 2, why: "Job change · Strong", impact: "~$120K new pipeline", action: "Nudge Dev: untouched 2 days" },
];

export default function LeaderPage() {
  const { s, set } = useStory();
  const { msg, notify } = useToast();
  const [sheet, setSheet] = useState<string | null>(null);
  const [chat, setChat] = useState<string | null>(null);
  if (!s.published) return <div><div className="eyebrow">Sales leader</div><h1 className="hero-title">Nothing yet.</h1><div className="hero-actions"><Link className="btn btn-primary" href="/revops">Go to step 1</Link></div></div>;

  const on = teamRollup.filter((t) => t.pipeline > 0);
  const perOn = on.reduce((a, t) => a + t.pipeline, 0) / on.reduce((a, t) => a + t.aes, 0);
  const perOff = 168000;
  const lift = Math.round((perOn / perOff - 1) * 100);
  const done = (id: string) => (id === "approve" && s.signalsApproved);

  const tasks = [
    { id: "approve", title: "Approve the signal set for West MM", sub: s.signalsApproved ? "Approved · live tomorrow" : "Drafted by Riley in RevOps" },
    { id: "coach", title: "Coach on hiring surges", sub: "54% acted on vs 74% for job changes" },
    { id: "wave2", title: "Decide on wave 2", sub: `+${lift}% lift vs +20% target` },
    { id: "nudge", title: "Nudge Dev on Keystone", sub: "Strong signal, untouched 2 days" },
    { id: "today", title: "Today on Jordan's book", sub: `${s.aeDone.length} done · ${s.handoffs.length} hand-offs · ${s.memories.length} learnings` },
  ];

  const registry = {
    lift: { title: "Pipeline per AE", size: "third" as const, render: () => (<><div className="stat-big">+{lift}%</div><div className="stat-sub">${Math.round(perOn / 1000)}K with Hunter vs ${Math.round(perOff / 1000)}K not yet on · target +20%</div></>) },
    adoption: { title: "Adoption", size: "third" as const, render: () => (<><div className="stat-big">{cost.interactionRate}%</div><div className="stat-sub">positive task interaction · target 60%</div></>) },
    cost: { title: "Cost", size: "third" as const, render: () => (<><div className="stat-big">${cost.monitoringPerAe.toFixed(2)}</div><div className="stat-sub">monitoring per AE · bar ${cost.bar}</div></>) },
    tasks: { title: "Task queue", meta: "for you", render: () => tasks.map((t) => <Row key={t.id} title={t.title} sub={t.sub} done={done(t.id)} onOpen={() => setSheet(t.id)} />) },
    accounts: { title: "Top accounts across the team", meta: "one action each", render: () => top.map((a) => (
      <div key={a.id} className="acct">
        <div style={{ flex: 1, minWidth: 0 }}><button className="acct-name" onClick={() => setSheet(a.id)}>{a.name}</button><div className="acct-action">{a.rep} · {a.why}</div></div>
        <button className="btn btn-sm btn-primary" onClick={() => notify(`${a.action}: sent to ${a.rep}`)}>{a.action}</button>
        <button className="btn btn-sm btn-ai" onClick={() => setChat(a.id)}>Review with AI</button>
      </div>
    )) },
    signals: { title: "Pipeline by signal", render: () => bySignal.map((b) => <div key={b.signal} className="acct"><div style={{ flex: 1 }}>{b.signal}</div><span className="w-meta">{b.actedOn}/{b.fired} acted</span><b>{m(b.pipeline)}</b></div>) },
    teams: { title: "By team", render: () => teamRollup.map((t) => <div key={t.team} className="acct"><div style={{ flex: 1 }}>{t.team}</div><b>{t.pipeline ? m(t.pipeline) : "—"}</b></div>) },
  };

  const acct = top.find((a) => a.id === sheet);
  const chatAcct = top.find((a) => a.id === chat);

  return (
    <div>
      <Toast msg={msg} />
      <div className="eyebrow">Sales leader · West MM · 8 AEs, 3 SDRs</div>
      <h1 className="hero-title"><span className="blue">+{lift}%</span> pipeline per AE<br />with Hunter.</h1>
      <div className="hero-sub">Below the +20% target. Tune the act gate before wave 2.</div>

      <WidgetHome persona="leader" registry={registry} defaults={["lift", "adoption", "cost", "tasks", "accounts"]} />

      <BottomSheet open={sheet === "approve"} title="Approve the signal set" subtitle="Same rules for every rep, set once" onClose={() => setSheet(null)}
        footer={s.signalsApproved ? <span className="tag tag-green">Approved</span> : <button className="btn btn-primary" onClick={() => { set({ signalsApproved: true }); setSheet(null); notify("Approved for West MM"); }}>Approve for team</button>}>
        <ul className="list-dots">
          <li><b>Champion job changes:</b> champions and power users joining a Tier 1–2 account, days 0–90</li>
          <li><b>Earnings calls:</b> company-side speakers naming a live theme (≥80% eval gate)</li>
          <li><b>Hiring surges:</b> ≥2× the 90-day average in relevant functions, above a size floor</li>
        </ul>
        <Link href="/revops" className="link">Full rules in the RevOps app</Link>
      </BottomSheet>
      <BottomSheet open={sheet === "coach"} title="Coach on hiring surges" onClose={() => setSheet(null)}>
        {bySignal.map((b) => <div key={b.signal} className="acct"><div style={{ flex: 1 }}>{b.signal}</div><b>{Math.round((b.actedOn / b.fired) * 100)}% acted</b></div>)}
        <div>Two AEs dismiss most Medium hiring surges. Coach on JD evidence, or ask RevOps to raise the Tier 2 floor.</div>
      </BottomSheet>
      <BottomSheet open={sheet === "wave2"} title="Decide on wave 2" onClose={() => setSheet(null)}>
        {teamRollup.map((t) => <div key={t.team} className="acct"><div style={{ flex: 1 }}>{t.team} · {t.aes} AEs</div><b>{t.pipeline ? m(t.pipeline) : "—"}</b></div>)}
        <div>Wave 2 is the comparison group. At +{lift}% vs +20%, cut Medium-only hiring surges from Focus before switching it on.</div>
      </BottomSheet>
      <BottomSheet open={sheet === "nudge"} title="Nudge Dev on Keystone" onClose={() => setSheet(null)} footer={<button className="btn btn-primary" onClick={() => { setSheet(null); notify("Nudge sent to Dev in Slack"); }}>Send nudge</button>}>
        <div>A former champion joined Keystone 12 days ago (Strong). It&apos;s been in Dev&apos;s focus list for 2 days with no action.</div>
      </BottomSheet>
      <BottomSheet open={sheet === "today"} title="Today on Jordan's book" onClose={() => setSheet(null)}>
        <ul className="list-dots">
          <li>{s.aeDone.length} of 5 AE tasks done</li>
          <li>{s.handoffs.length ? `Handed to Maya: ${s.handoffs.join(", ")}` : "No hand-offs yet"}</li>
          <li>{s.sdrDone.length} SDR first touches sent</li>
          <li>{s.memories.length} pieces of feedback stored in Hunter&apos;s memory</li>
        </ul>
      </BottomSheet>
      {acct && (
        <BottomSheet open title={acct.name} subtitle={`Tier ${acct.tier} · ${acct.rep}`} onClose={() => setSheet(null)}
          footer={<><button className="btn btn-ai" onClick={() => { setSheet(null); setChat(acct.id); }}>Review with AI</button><button className="btn btn-primary" onClick={() => { setSheet(null); notify(`${acct.action}: sent to ${acct.rep}`); }}>{acct.action}</button></>}>
          <div><div className="label">Why</div>{acct.why}</div>
          <div><div className="label">Toward the number</div>{acct.impact} <span className="assumption">[mock]</span></div>
        </BottomSheet>
      )}

      <ReviewChat open={!!chat} onClose={() => setChat(null)} context={chatAcct?.name ?? ""} sub={chatAcct ? `${chatAcct.rep} · Tier ${chatAcct.tier}` : undefined}
        opener={`How is ${chatAcct?.rep ?? "the rep"} doing on ${chatAcct?.name ?? "this account"}, and where can I help?`}
        respond={(): Answer => ({
          paras: [`<b>${chatAcct?.name}</b> fired on ${chatAcct?.why.toLowerCase()}. It's worth ${chatAcct?.impact}.`, `<b>Where you can help:</b> ${chatAcct?.action.toLowerCase()}.`],
          cites: ["Team rollup · Dec to date", "Signal record"],
          actions: chatAcct ? [{ label: chatAcct.action, run: () => notify(`${chatAcct.action}: sent to ${chatAcct.rep}`) }] : [],
          followups: ["Compare with the rest of the team", "What should I coach on?"],
        })} />
    </div>
  );
}
