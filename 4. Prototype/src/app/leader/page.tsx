"use client";

import Link from "next/link";
import { useState } from "react";
import { bySignal, cost, teamRollup } from "@/data/team";
import { Badge, StrengthBadge, TierBadge } from "@/components/slds";
import { BottomSheet, Block, NextFlow, Row, Toast } from "@/components/ui";
import { useStory } from "@/state/story";

const m = (n: number) => `$${(n / 1e6).toFixed(2)}M`;

const topAccounts = [
  { id: "meridian", name: "Meridian Freight Systems", rep: "Jordan Lee", tier: 1 as const, signals: "Earnings + job change + hiring", impact: "~$150K new pipeline (next quarter)" },
  { id: "halcyon", name: "Halcyon Health", rep: "Jordan Lee", tier: 1 as const, signals: "Hiring surge on an open opp", impact: "$210K open opp, closing this quarter" },
  { id: "brightpath", name: "Brightpath Logistics", rep: "Ana Ruiz", tier: 1 as const, signals: "Earnings call (Strong)", impact: "~$240K new pipeline" },
  { id: "keystone", name: "Keystone Retail Group", rep: "Dev Patel", tier: 2 as const, signals: "Job change (Strong)", impact: "~$120K new pipeline" },
];

export default function LeaderPage() {
  const { s, set } = useStory();
  const [open, setOpen] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const notify = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  if (!s.published) return <div className="hero"><h1>Nothing to show yet</h1><div className="sub">RevOps hasn&apos;t published the app.</div><Link className="slds-button slds-button_brand slds-m-top_medium" href="/revops">Go to step 1</Link></div>;

  const on = teamRollup.filter((t) => t.pipeline > 0);
  const perOn = on.reduce((a, t) => a + t.pipeline, 0) / on.reduce((a, t) => a + t.aes, 0);
  const perOff = 168000;
  const lift = Math.round((perOn / perOff - 1) * 100);
  const today = s.aeDone.length + s.sdrDone.length;
  const acct = topAccounts.find((a) => a.id === open);

  return (
    <div>
      <Toast msg={toast} />
      <div className="hero">
        <div className="slds-text-title_caps">Sales leader · West MM (8 AEs, 3 SDRs)</div>
        <h1>+{lift}% pipeline per AE with Hunter</h1>
        <div className="sub">Wave 1 <b>${Math.round(perOn / 1000)}K</b> vs not-yet teams <b>${Math.round(perOff / 1000)}K</b> per AE · target +20% · same weeks</div>
        <div className="hero-stats">
          <div><strong>{cost.interactionRate}%</strong>positive task interaction</div>
          <div><strong>{m(on.reduce((a, t) => a + t.pipeline, 0))}</strong>pipeline from acted-on signals</div>
          <div><strong>{today}</strong>tasks done by your team today</div>
          <div><strong>${cost.monitoringPerAe.toFixed(2)}</strong>monitoring cost per AE</div>
        </div>
      </div>

      <div className="two-col">
        <Block title="Task queue" meta="for you">
          <Row title="Approve RevOps' signal set for West MM" sub={s.signalsApproved ? "Approved · live in tomorrow's briefs" : "3 signals drafted by Riley (RevOps)"} done={s.signalsApproved} onOpen={() => setOpen("approve")} />
          <Row title="Coach: hiring surges get the lowest act rate" sub="54% acted on vs 74% for job changes" onOpen={() => setOpen("coach")} />
          <Row title="Before wave 2: tune the act gate" sub={`Lift is +${lift}%, below the +20% target`} onOpen={() => setOpen("wave2")} />
          <Row title="Today on Jordan's book" sub={`${s.aeDone.length} AE tasks · ${s.handoffs.length} hand-offs · ${s.sdrDone.length} SDR touches · ${s.memories.length} learnings`} onOpen={() => setOpen("today")} />
        </Block>
        <Block title="Top accounts" meta="across the team">
          {topAccounts.map((a) => <Row key={a.id} title={a.name} sub={`${a.rep} · ${a.signals}`} right={<TierBadge tier={a.tier} />} onOpen={() => setOpen(a.id)} />)}
        </Block>
      </div>
      <NextFlow href="/revops" label="Back to RevOps: manage signals and spend" />

      <BottomSheet open={open === "approve"} title="Approve the signal set for West MM" subtitle="Same rules for every rep, set once" onClose={() => setOpen(null)}
        footer={s.signalsApproved ? <Badge theme="success">Approved</Badge> : <button className="slds-button slds-button_brand" onClick={() => { set({ signalsApproved: true }); setOpen(null); notify("Signal set approved for West MM"); }}>Approve for team</button>}>
        <ul className="list-dots">
          <li><b>Champion job changes:</b> champions and power users at healthy customers who join a Tier 1–2 account, days 0–90 in a buying function</li>
          <li><b>Earnings calls:</b> company-side speakers naming a live Navan theme (≥80% eval gate)</li>
          <li><b>Hiring surges:</b> ≥2× the account&apos;s 90-day average in relevant functions, above a size floor; a JD naming the need makes it Strong</li>
        </ul>
        <Link href="/revops" className="slds-text-link">See the full rules in RevOps&apos; app</Link>
      </BottomSheet>
      <BottomSheet open={open === "coach"} title="Signal performance" onClose={() => setOpen(null)}>
        <table className="slds-table slds-table_bordered slds-table_cell-buffer"><thead><tr className="slds-line-height_reset"><th>Signal</th><th>Fired</th><th>Acted on</th><th>Pipeline</th></tr></thead>
          <tbody>{bySignal.map((b) => <tr key={b.signal}><td>{b.signal}</td><td>{b.fired}</td><td>{b.actedOn} ({Math.round((b.actedOn / b.fired) * 100)}%)</td><td>{m(b.pipeline)}</td></tr>)}</tbody></table>
        <div><StrengthBadge strength="Medium" label="Coaching" /> Two AEs dismissed most Medium hiring surges. Either coach on JD evidence or ask RevOps to raise the Tier 2 floor.</div>
      </BottomSheet>
      <BottomSheet open={open === "wave2"} title="Before wave 2" onClose={() => setOpen(null)}>
        <table className="slds-table slds-table_bordered slds-table_cell-buffer"><thead><tr className="slds-line-height_reset"><th>Team</th><th>AEs</th><th>Acted on</th><th>Pipeline</th></tr></thead>
          <tbody>{teamRollup.map((t) => <tr key={t.team}><td>{t.team}</td><td>{t.aes}</td><td>{t.actedOn || "—"}</td><td>{t.pipeline ? m(t.pipeline) : "—"}</td></tr>)}</tbody></table>
        <div>Wave 2 is the comparison group for incremental pipeline. Lift is +{lift}% vs the +20% target, so tune the act gate (fewer Medium-only hiring surges) before switching wave 2 on.</div>
      </BottomSheet>
      <BottomSheet open={open === "today"} title="Today on Jordan's book" onClose={() => setOpen(null)}>
        <ul className="list-dots">
          <li>{s.aeDone.includes("ap-1") ? "Jordan sent the Meridian intro ask to Alex Kim" : "Meridian intro ask still waiting on Jordan"}</li>
          <li>{s.handoffs.length ? `Jordan handed ${s.handoffs.length} account${s.handoffs.length > 1 ? "s" : ""} to Maya (${s.handoffs.join(", ")})` : "No hand-offs yet"}</li>
          <li>{s.memories.length ? `Hunter stored ${s.memories.length} piece${s.memories.length > 1 ? "s" : ""} of feedback from the team` : "No feedback stored yet"}</li>
          <li>{s.sdrDone.length ? `Maya sent ${s.sdrDone.length} first touch${s.sdrDone.length > 1 ? "es" : ""}` : "Maya hasn't sent first touches yet"}</li>
          <li>{s.promoted.includes("larkspur") ? "Jordan promoted Larkspur from Keep watching" : "Larkspur stays on Keep watching"}</li>
        </ul>
      </BottomSheet>
      {acct && (
        <BottomSheet open title={acct.name} subtitle={<><TierBadge tier={acct.tier} /> {acct.rep}</>} onClose={() => setOpen(null)}>
          <div><div className="label">Signals</div>{acct.signals}</div>
          <div><div className="label">Toward the number</div>{acct.impact} <span className="assumption">[mock]</span></div>
        </BottomSheet>
      )}
    </div>
  );
}
