"use client";

import Link from "next/link";
import { useState } from "react";
import { BottomSheet, Row, ReviewChat, Toast, WidgetHome, useToast, type Answer } from "@/components/ui";
import { useStory } from "@/state/story";

type Task = { id: string; account: string; title: string; sub: string; tier: number; why: string; draft: string; fromJordan?: boolean };

const own: Task[] = [
  { id: "harbor", account: "Harbor Point Foods", title: "First touch to the new Finance Manager", sub: "Job change · Strong · Tier 3", tier: 3, why: "A power user at a healthy Navan customer started at Harbor Point 20 days ago; 2 sources confirm.", draft: "Congrats on the new role at Harbor Point. Your old team used Navan to get T&E under control. Worth 15 minutes in your first 90 days?" },
  { id: "ellison", account: "Ellison Labs", title: "First touch to the new Controller", sub: "Job change · Strong · Tier 3", tier: 3, why: "An admin at a Navan customer joined Ellison as Controller 9 days ago.", draft: "Welcome to Ellison. Controllers we work with usually start by cleaning up expense policy. Happy to share a 2-minute checklist." },
  { id: "quillon", account: "Quillon Freightways", title: "Reach the AP hiring manager", sub: "Hiring surge · Strong · Tier 4 · rising", tier: 4, why: "6 AP + controller roles open (3× normal). One JD: “consolidate expense tools across 4 entities.”", draft: "Saw Quillon is building out AP across four entities. Teams in that spot often consolidate expense tools first. Open to a quick look?" },
];

const handoffTask: Record<string, Omit<Task, "id">> = {
  halcyon: { account: "Halcyon Health", title: "Follow up with Lena Cho after Jordan's call", sub: "From Jordan · Tier 1", tier: 1, why: "Lena started as Head of Workplace on Dec 2 and runs quarterly offsites across 6 offices.", draft: "Jordan mentioned you're planning quarterly offsites across six offices. Happy to share how teams book and expense group travel in one place.", fromJordan: true },
  corvid: { account: "Corvid Robotics", title: "Multi-thread finance after the intro call", sub: "From Jordan · Tier 2", tier: 2, why: "Marcus Bell, a former champion, just joined as Director of Finance.", draft: "Following today's call with Jordan, sharing a 2-minute overview of how finance teams close T&E faster.", fromJordan: true },
  northgate: { account: "Northgate Supply", title: "Reach the spend-tools owner under the CFO", sub: "From Jordan · Tier 2", tier: 2, why: "The CFO named “simplifying spend tools” a 2027 priority.", draft: "Your CFO flagged simplifying spend tools for 2027. Happy to share how peers scoped it.", fromJordan: true },
  larkspur: { account: "Larkspur Logistics", title: "Test the need with the field sales hiring manager", sub: "From Jordan · Tier 2", tier: 2, why: "7 field sales roles open (2.3× normal); JDs say 50% travel.", draft: "Noticed Larkspur is growing the field team with a lot of travel. Happy to share how similar teams keep travel costs predictable.", fromJordan: true },
};

const holds = [
  { id: "meridian", account: "Meridian Freight Systems", tier: 1, status: "AE-led", action: "Hold: Jordan's warm intro", detail: "Jordan owns the intro to Priya Raman via Alex Kim. No touches until it lands." },
  { id: "halcyon", account: "Halcyon Health", tier: 1, status: "AE meeting today", action: "Hold until after 10:00", detail: "Jordan meets Sam Ortiz at 10:00. Lena Cho comes to you if Jordan hands her off." },
];

export default function SdrPage() {
  const { s, push } = useStory();
  const { msg, notify } = useToast();
  const [sheet, setSheet] = useState<string | null>(null);
  const [chat, setChat] = useState<string | null>(null);
  if (!s.published) return <div><div className="eyebrow">Maya Okafor · SDR</div><h1 className="hero-title">No queue yet.</h1><div className="hero-actions"><Link className="btn btn-primary" href="/revops">Go to step 1</Link></div></div>;

  const fromJordan: Task[] = s.handoffs.filter((h) => handoffTask[h]).map((h) => ({ id: h, ...handoffTask[h] }));
  const tasks = [...fromJordan, ...own].slice(0, 5);
  const left = tasks.filter((t) => !s.sdrDone.includes(t.id)).length;
  const t = tasks.find((x) => x.id === sheet);
  const h = holds.find((x) => x.id === sheet && !t);
  const send = (id: string) => { push("sdrDone", id); notify("First touch sent. Logged for Jordan."); };

  const accounts = [
    ...holds.filter((x) => !s.handoffs.includes(x.id)).map((x) => ({ id: x.id, name: x.account, line: `Tier ${x.tier} · ${x.status}`, action: x.action, can: false })),
    ...tasks.map((x) => ({ id: x.id, name: x.account, line: x.sub, action: s.sdrDone.includes(x.id) ? "Sent ✓" : "Approve first touch", can: !s.sdrDone.includes(x.id) })),
  ].slice(0, 5);

  const registry = {
    summary: { title: "Today", size: "third" as const, render: () => (<><div className="stat-big">{left}</div><div className="stat-sub">first touches to approve</div><div className="stat-sub">{fromJordan.length} from Jordan · {holds.length} on hold</div></>) },
    notes: { title: "Notes from Jordan", size: "third" as const, render: () => (fromJordan.length ? fromJordan.map((f) => <div key={f.id} className="note" style={{ marginBottom: ".5rem" }}><div className="note-head">{f.account}</div>{s.notes[f.id] || "Handed off without a note"}</div>) : <div className="stat-sub">When Jordan hands you an account, the note appears here.</div>) },
    memory: { title: "Hunter remembers", size: "third" as const, render: () => (s.memories.length ? s.memories.slice(-3).map((m, i) => <div key={i} className="memory-item"><span className="tag tag-violet">{m.kind}</span> {m.account}</div>) : <div className="stat-sub">Jordan&apos;s feedback on shared accounts shows up here.</div>) },
    tasks: { title: "Task queue", meta: `${left} of ${tasks.length} left`, render: () => tasks.map((x) => <Row key={x.id} lead={x.fromJordan ? <span className="tag tag-blue">Jordan</span> : <span className="tag">T{x.tier}</span>} title={x.title} sub={x.account} done={s.sdrDone.includes(x.id)} onOpen={() => setSheet(x.id)} />) },
    accounts: { title: "Top accounts", meta: "one action each", render: () => accounts.map((a) => (
      <div key={a.id} className="acct">
        <div style={{ flex: 1, minWidth: 0 }}><button className="acct-name" onClick={() => setSheet(a.id)}>{a.name}</button><div className="acct-action">{a.line}</div></div>
        {a.can ? <button className="btn btn-sm btn-primary" onClick={() => send(a.id)}>{a.action}</button> : <span className="tag tag-amber">{a.action}</span>}
        <button className="btn btn-sm btn-ai" onClick={() => setChat(a.id)}>Review with AI</button>
      </div>
    )) },
  };

  const chatTask = tasks.find((x) => x.id === chat);
  const chatHold = holds.find((x) => x.id === chat);

  return (
    <div>
      <Toast msg={msg} />
      <div className="eyebrow">Maya Okafor · SDR · works Jordan&apos;s book</div>
      <h1 className="hero-title">Morning, Maya.<br /><span className="blue">{left} first touches</span> ready for you.</h1>
      <div className="hero-sub">{fromJordan.length ? `${fromJordan.length} came from Jordan, with notes.` : "Tier 3–4 signals are yours; Jordan's hand-offs land at the top."}</div>

      <WidgetHome persona="sdr" registry={registry} defaults={["summary", "notes", "memory", "tasks", "accounts"]} />

      {t && (
        <BottomSheet open title={t.account} subtitle={t.sub} onClose={() => setSheet(null)}
          footer={<>
            <button className="btn btn-ai" onClick={() => { setSheet(null); setChat(t.id); }}>Review with AI</button>
            <button className="btn btn-primary" disabled={s.sdrDone.includes(t.id)} onClick={() => send(t.id)}>{s.sdrDone.includes(t.id) ? "Sent ✓" : "Approve and send"}</button>
          </>}>
          {t.fromJordan && <div className="note"><div className="note-head">Note from Jordan</div>{s.notes[t.id] || "Handed off without a note"}</div>}
          <div><div className="label">Why now</div>{t.why}</div>
          <div><div className="label">Draft</div><div className="passage">{t.draft}</div></div>
          <div className="w-meta">No one at this account has been touched in the last 14 days.</div>
        </BottomSheet>
      )}
      {h && (
        <BottomSheet open title={h.account} subtitle={`Tier ${h.tier} · ${h.status}`} onClose={() => setSheet(null)}>
          <div>{h.detail}</div>
          {h.id === "meridian" && s.aeDone.includes("ap-1") && <div className="note"><div className="note-head">Update</div>Jordan sent the intro ask to Alex Kim this morning.</div>}
        </BottomSheet>
      )}

      <ReviewChat open={!!chat} onClose={() => setChat(null)}
        context={chatTask?.account ?? chatHold?.account ?? ""} sub={chatTask?.sub ?? chatHold?.status}
        opener={chatHold ? `Why can't I touch ${chatHold.account} today?` : `Help me with the first touch to ${chatTask?.account ?? "this account"}.`}
        respond={(q): Answer => {
          if (chatHold) return { paras: [`<b>${chatHold.account} is on hold.</b> ${chatHold.detail}`, "Holding avoids a double touch that could burn Jordan's warm path."], followups: ["When can I reach out?"] };
          if (!chatTask) return { paras: ["Pick an account to review."] };
          if (q.toLowerCase().includes("shorter")) return { paras: ["Shorter:", `“${chatTask.draft.split(".")[0]}. Worth a quick look?”`], actions: [{ label: "Approve and send", run: () => send(chatTask.id) }] };
          return {
            paras: [`<b>Why now:</b> ${chatTask.why}`, `<b>Suggested first touch:</b> “${chatTask.draft}”`],
            bullets: chatTask.fromJordan ? [`Jordan's note: ${s.notes[chatTask.id] || "none"}`] : undefined,
            cites: ["Apollo · signal record", "CRM activity · last 14 days"],
            actions: [{ label: "Approve and send", run: () => send(chatTask.id) }],
            followups: ["Make it shorter", "Who else at the account should I reach?"],
          };
        }} />
    </div>
  );
}
