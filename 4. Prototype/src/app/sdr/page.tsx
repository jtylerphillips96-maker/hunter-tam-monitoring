"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge, StrengthBadge, TierBadge } from "@/components/slds";
import { BottomSheet, Block, NextFlow, Row, Toast } from "@/components/ui";
import { useStory } from "@/state/story";

type Task = { id: string; title: string; sub: string; tier: 1 | 2 | 3 | 4; from: string; why: string; draft: string };

const own: Task[] = [
  { id: "harbor", title: "Harbor Point Foods: first touch to the new Finance Manager", sub: "Job change · Strong · Tier 3", tier: 3, from: "Hunter (Tier 3 signal)", why: "A power user at a healthy Navan customer started as Finance Manager at Harbor Point 20 days ago; confirmed by 2 sources.", draft: "Hi Dana, congrats on the new role at Harbor Point. Your old team at Brightwater used Navan to get T&E under control. Worth 15 minutes to see if it fits your first 90 days?" },
  { id: "quillon", title: "Quillon Freightways: reach the AP hiring manager", sub: "Hiring surge · Strong · Tier 4", tier: 4, from: "Hunter (Tier 4 signal, rising account)", why: "6 AP + controller roles open (3× normal). One JD: “consolidate expense tools across 4 entities.” Suggested for a tier upgrade this week.", draft: "Hi Sam, saw Quillon is building out AP across four entities. Teams in that spot often consolidate expense tools first. Open to a quick look at how others did it?" },
];

const holds = [
  { id: "meridian", name: "Meridian Freight Systems", tier: 1 as const, flag: "AE-led · don't cold-touch", detail: "Jordan owns the warm intro to Priya Raman via Alex Kim. Hold all touches until the intro lands." },
  { id: "halcyon", name: "Halcyon Health", tier: 1 as const, flag: "Don't touch today · AE meeting", detail: "Jordan meets Sam Ortiz at 10:00. Lena Cho comes to you after the call if Jordan hands her off." },
  { id: "corvid", name: "Corvid Robotics", tier: 2 as const, flag: "Don't touch today · AE meeting", detail: "Your booked intro call is at 14:00 with Jordan. Marcus Bell context is in the prep." },
];

export default function SdrPage() {
  const { s, push } = useStory();
  const [open, setOpen] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const notify = (m: string) => { setToast(m); setTimeout(() => setToast(null), 3000); };

  if (!s.published) return <div className="hero"><h1>No queue yet</h1><div className="sub">RevOps hasn&apos;t published the app.</div><Link className="slds-button slds-button_brand slds-m-top_medium" href="/revops">Go to step 1</Link></div>;

  const lena: Task = { id: "lena", title: "Halcyon Health: first touch to Lena Cho after Jordan's call", sub: "Hand-off from Jordan · Tier 1", tier: 1, from: "Jordan Lee (AE), after the 10:00 call", why: "Lena started as Head of Workplace on Dec 2 and will run quarterly offsites across 6 offices. Jordan asked Sam to loop her in; you follow up.", draft: "Hi Lena, Jordan mentioned you're planning quarterly offsites across six offices. Happy to share how teams like yours book and expense group travel in one place." };
  const handed: Record<string, Task> = {
    lena,
    halcyon: lena,
    corvid: { id: "corvid", title: "Corvid Robotics: follow up after the 14:00 intro call", sub: "Hand-off from Jordan · Tier 2", tier: 2, from: "Jordan Lee (AE)", why: "Marcus Bell, a former champion, joined as Director of Finance. Jordan wants the finance team multi-threaded after the call.", draft: "Hi team, following Jordan's call with Corvid today, sharing a 2-minute overview of how finance teams like yours close T&E faster." },
    larkspur: { id: "larkspur", title: "Larkspur Logistics: reach the field sales hiring manager", sub: "Hand-off from Jordan · Tier 2", tier: 2, from: "Jordan Lee (AE)", why: "7 field sales roles open (2.3× normal); JDs say 50% travel. Jordan asked you to test the need with the hiring manager.", draft: "Hi Chris, noticed Larkspur is growing the field team fast with a lot of travel. Happy to share how similar teams keep travel costs predictable." },
  };
  const fromJordan = Array.from(new Set(s.handoffs.map((h) => handed[h]).filter(Boolean)));
  const tasks = [...fromJordan, ...own];
  const all = [...tasks];
  const t = all.find((x) => x.id === open);
  const h = holds.find((x) => x.id === open);
  const left = tasks.filter((x) => !s.sdrDone.includes(x.id)).length;

  return (
    <div>
      <Toast msg={toast} />
      <div className="hero">
        <div className="slds-text-title_caps">SDR · Maya Okafor · works Jordan&apos;s book</div>
        <h1>Morning, Maya. {left} to work, {holds.length} on hold</h1>
        <div className="sub">Tier 3–4 signals are yours. Tier 1–2 come to you only when <b>Jordan hands them off</b>, so no one gets double-touched.</div>
        <div className="hero-stats">
          <div><strong>{left}</strong>first touches to approve</div>
          <div><strong>{fromJordan.length}</strong>hand-offs from Jordan</div>
          <div><strong>{holds.length}</strong>accounts on hold today</div>
        </div>
      </div>

      <div className="two-col">
        <Block title="Task queue" meta="you approve your own drafts">
          {tasks.map((x) => <Row key={x.id} lead={fromJordan.includes(x) ? <Badge theme="success">From Jordan</Badge> : undefined} title={x.title} sub={x.sub} done={s.sdrDone.includes(x.id)} onOpen={() => setOpen(x.id)} />)}
          {fromJordan.length === 0 && <div className="row" style={{ cursor: "default" }}><span className="row-main"><span className="row-title" style={{ color: "#706e6b" }}>No hand-offs from Jordan yet</span><span className="row-sub">When Jordan taps &ldquo;Hand to Maya,&rdquo; the task lands here.</span></span></div>}
        </Block>
        <Block title="Top accounts" meta="AE-owned: hold">
          {holds.map((x) => <Row key={x.id} title={x.name} sub={x.flag} right={<TierBadge tier={x.tier} />} onOpen={() => setOpen(x.id)} />)}
        </Block>
      </div>
      <NextFlow href="/leader" label="See the sales leader's view" />

      {t && (
        <BottomSheet open title={t.title} subtitle={`From: ${t.from}`} onClose={() => setOpen(null)}
          footer={s.sdrDone.includes(t.id) ? <Badge theme="success">Sent</Badge> : <>
            <button className="slds-button slds-button_neutral" onClick={() => notify("Draft opened for editing")}>Edit</button>
            <button className="slds-button slds-button_brand" onClick={() => { push("sdrDone", t.id); setOpen(null); notify("First touch sent. Logged on the account for Jordan."); }}>Approve and send</button></>}>
          <div><div className="label">Why now</div><StrengthBadge strength="Strong" label={t.sub.split(" · ")[0]} /> {t.why}</div>
          <div><div className="label">Draft</div><div className="passage" style={{ borderLeftColor: "#0176d3" }}>{t.draft}</div></div>
          <div className="slds-text-body_small slds-text-color_weak">Already tried at this account: nothing in the last 14 days. Contact found within the Tier {t.tier} budget.</div>
        </BottomSheet>
      )}
      {h && (
        <BottomSheet open title={h.name} subtitle={<><TierBadge tier={h.tier} /> {h.flag}</>} onClose={() => setOpen(null)}>
          <div>{h.detail}</div>
          {h.id === "meridian" && s.aeDone.includes("ap-1") && <div><Badge theme="success">Update</Badge> Jordan sent the intro ask to Alex Kim this morning.</div>}
        </BottomSheet>
      )}
    </div>
  );
}
