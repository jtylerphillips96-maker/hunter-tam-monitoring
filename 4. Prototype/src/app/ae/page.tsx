"use client";

import Link from "next/link";
import { useState } from "react";
import { aeBrief, comparison } from "@/data/brief";
import type { FocusAccount } from "@/data/types";
import { ReceiptLine } from "@/components/slds";
import { BottomSheet, Row, ReviewChat, Toast, WidgetHome, useToast, type Answer } from "@/components/ui";
import { useStory } from "@/state/story";

const money = (n: number) => `$${Math.round(n / 1000)}K`;
const strengthTag = (s: string) => (s === "Strong" ? "tag tag-green" : s === "Medium" ? "tag tag-amber" : "tag");

type Task = { id: string; time: string; title: string; sub: string; account: string };
const tasks: Task[] = [
  { id: "ap-1", time: "Now", title: "Send the intro ask to Alex Kim", sub: "Meridian · Slack approval", account: "meridian" },
  { id: "m-1", time: "10:00", title: "Ask Sam to bring in Lena Cho", sub: "Halcyon · Stage 3 call", account: "halcyon" },
  { id: "nf-1", time: "11:30", title: "Approve the follow-up to Ines", sub: "Northgate · cites the CFO's call", account: "northgate" },
  { id: "m-2", time: "14:00", title: "Mention Marcus Bell on the intro call", sub: "Corvid · booked by Maya", account: "corvid" },
  { id: "lk-1", time: "Today", title: "Promote Larkspur or keep watching", sub: "Larkspur · Medium hiring surge", account: "larkspur" },
];

const actionFor: Record<string, { label: string; task: string }> = {
  meridian: { label: "Send intro ask", task: "ap-1" },
  halcyon: { label: "Prep 10:00 ask", task: "m-1" },
  northgate: { label: "Approve follow-up", task: "nf-1" },
  corvid: { label: "Prep 14:00 call", task: "m-2" },
  larkspur: { label: "Promote", task: "lk-1" },
};

const order = ["meridian", "halcyon", "northgate", "corvid", "larkspur"];

export default function AePage() {
  const { s, push } = useStory();
  const { msg, notify } = useToast();
  const [sheet, setSheet] = useState<string | null>(null);
  const [chat, setChat] = useState<string | null>(null);
  const b = aeBrief;
  if (!s.published) return <NotYet />;

  const larkspur = b.watching[0];
  const byId = (id: string) => b.focus.find((f) => f.id === id);
  const pct = Math.round((b.quota.closed / b.quota.quota) * 100);
  const left = tasks.filter((t) => !s.aeDone.includes(t.id)).length;
  const doTask = (id: string) => {
    push("aeDone", id);
    if (id === "lk-1") push("promoted", "larkspur");
    notify(id === "ap-1" ? "Sent to Alex Kim in Slack" : id === "nf-1" ? "Follow-up sent to Ines" : id === "lk-1" ? "Larkspur promoted. Hunter will learn from it." : "Added to your meeting prep");
  };

  const registry = {
    quota: { title: "Quota", size: "third" as const, render: () => (<><div className="stat-big">{pct}%</div><div className="stat-sub">{money(b.quota.closed)} of {money(b.quota.quota)} · {b.quota.weeksLeft} weeks left</div><div className="bar"><span style={{ width: `${pct}%` }} /></div></>) },
    today: { title: "Today", size: "third" as const, render: () => (<><div className="stat-big">{left}</div><div className="stat-sub">tasks left · about {left + 1} min</div><div className="stat-sub">412 accounts watched overnight</div></>) },
    memory: { title: "Hunter remembers", size: "third" as const, render: () => (s.memories.length ? <div>{s.memories.slice(-3).map((m, i) => <div key={i} className="memory-item"><span className="tag tag-violet">{m.kind}</span> {m.account}</div>)}</div> : <div className="stat-sub">Teach Hunter from any account. It shows up here.</div>) },
    tasks: { title: "Task queue", meta: `${left} of 5 left`, render: () => tasks.map((t) => <Row key={t.id} lead={t.time} title={t.title} sub={t.sub} done={s.aeDone.includes(t.id)} onOpen={() => setSheet(t.account)} />) },
    accounts: { title: "Top accounts", meta: "one action each", render: () => order.map((id) => {
      const a = byId(id);
      const name = a ? a.name : larkspur.name;
      const act = actionFor[id];
      const done = s.aeDone.includes(act.task);
      const sig = a ? a.signals : [larkspur.signal];
      return (
        <div key={id} className="acct">
          <div style={{ flex: 1, minWidth: 0 }}>
            <button className="acct-name" onClick={() => setSheet(id)}>{name}</button>
            <div className="acct-action">{a ? `Tier ${a.tier}` : "Tier 2 · watching"} · {sig.map((g) => g.kind).join(" + ")}
              {s.handoffs.includes(id) && <span className="tag tag-blue" style={{ marginLeft: 6 }}>With Maya</span>}
              {s.memories.some((m) => m.account === name) && <span className="tag tag-violet" style={{ marginLeft: 6 }}>Remembered</span>}
            </div>
          </div>
          <button className="btn btn-sm btn-primary" disabled={done} onClick={() => doTask(act.task)}>{done ? "Done ✓" : act.label}</button>
          <button className="btn btn-sm btn-ai" onClick={() => setChat(id)}>Review with AI</button>
        </div>
      );
    }) },
    slack: { title: "Slack digest", render: () => <div className="stat-sub">The same tasks arrive at 7:30 in Slack with one-tap approve. Done in one place clears everywhere.</div> },
    signals: { title: "What fired overnight", render: () => <div className="stat-sub">3 earnings calls · 2 job changes · 3 hiring surges on your book. 5 passed the act gate; 2 were noise.</div> },
  };

  const acct = sheet && sheet !== "larkspur" ? byId(sheet) : undefined;
  const chatAcct = chat && chat !== "larkspur" ? byId(chat) : undefined;

  return (
    <div>
      <Toast msg={msg} />
      <div className="eyebrow">Jordan Lee · Account Executive · {b.date}</div>
      <h1 className="hero-title">Good morning, Jordan.<br /><span className="blue">{left} moves</span> to stay on pace.</h1>
      <div className="hero-sub">You&apos;re {pct}% to quota. Today&apos;s accounts could add about $360K.</div>

      <WidgetHome persona="ae" registry={registry} defaults={["quota", "today", "memory", "tasks", "accounts"]} />

      {acct && (
        <BottomSheet open title={acct.name} subtitle={`Tier ${acct.tier} · ${acct.stage}`} onClose={() => setSheet(null)}
          footer={<>
            <button className="btn btn-ai" onClick={() => { setSheet(null); setChat(acct.id); }}>Review with AI</button>
            <button className="btn btn-primary" disabled={s.aeDone.includes(actionFor[acct.id].task)} onClick={() => doTask(actionFor[acct.id].task)}>{s.aeDone.includes(actionFor[acct.id].task) ? "Done ✓" : actionFor[acct.id].label}</button>
          </>}>
          <div>
            <div className="label">Why now</div>
            {acct.signals.map((g) => <div key={g.kind} style={{ marginBottom: ".6rem" }}><span className={strengthTag(g.strength)}>{g.kind} · {g.strength}</span><div style={{ marginTop: 4 }}>{g.headline}</div><ReceiptLine receipt={g.receipt} /></div>)}
          </div>
          {acct.id === "meridian" && <div className="note"><div className="note-head">Draft · Slack to Alex Kim</div>{b.approvals[0].draft}</div>}
          {acct.id === "halcyon" && <div className="note"><div className="note-head">Ask at 10:00</div>{b.meetings[0].ask}</div>}
          {acct.conflict && <details><summary className="link">How Hunter checked</summary><ol className="slds-list_ordered" style={{ marginTop: 6 }}>{acct.conflict.steps.map((x) => <li key={x}>{x}</li>)}</ol></details>}
          <div className="two-col" style={{ gap: ".75rem" }}>
            <div><div className="label">Toward quota</div>{acct.quotaImpact}</div>
            <div><div className="label">Hunter did · {acct.creditsSpent}</div>{acct.hunterDid.slice(0, 2).join(" · ")}</div>
          </div>
          <Teach account={acct.name} notify={notify} />
          <HandOff id={acct.id} locked={acct.id === "meridian"} notify={notify} />
        </BottomSheet>
      )}

      <BottomSheet open={sheet === "larkspur"} title={larkspur.name} subtitle={`Tier 2 · ${larkspur.profile} · keep watching`} onClose={() => setSheet(null)}
        footer={<>
          <button className="btn btn-ai" onClick={() => { setSheet(null); setChat("larkspur"); }}>Review with AI</button>
          <button className="btn btn-primary" disabled={s.promoted.includes("larkspur")} onClick={() => doTask("lk-1")}>{s.promoted.includes("larkspur") ? "Promoted ✓" : "Promote"}</button>
        </>}>
        <div><div className="label">What fired</div><span className="tag tag-amber">Hiring surge · Medium</span><div style={{ marginTop: 4 }}>{larkspur.signal.headline}</div><ReceiptLine receipt={larkspur.signal.receipt} /></div>
        <div><div className="label">Why it waits</div>{comparison.why}</div>
        <div><div className="label">What would make it act-now</div><ul className="list-dots">{larkspur.wouldTip.map((t) => <li key={t}>{t}</li>)}</ul></div>
        <Teach account={larkspur.name} notify={notify} />
        <HandOff id="larkspur" notify={notify} />
      </BottomSheet>

      <ReviewChat open={!!chat} onClose={() => setChat(null)}
        context={chatAcct ? chatAcct.name : larkspur.name}
        sub={chatAcct ? `Tier ${chatAcct.tier} · ${chatAcct.stage}` : "Tier 2 · keep watching"}
        opener={chatAcct ? `Why is ${chatAcct.name} in my brief today, and what should I do first?` : "Should I act on Larkspur Logistics yet?"}
        respond={(q) => answerFor(q, chatAcct, notify, doTask)} />
    </div>
  );
}

function answerFor(q: string, a: FocusAccount | undefined, notify: (m: string) => void, doTask: (id: string) => void): Answer {
  const ql = q.toLowerCase();
  if (!a) {
    if (ql.includes("change") || ql.includes("mind")) return { paras: ["Any one of these moves Larkspur to Focus today:"], bullets: ["A JD that names the need, like “own travel policy”", "A Navan champion joins Larkspur", "The surge holds or grows at the Jan 4 re-check"], cites: ["Apollo job postings · Dec 1–17"], followups: ["Hand it to Maya to test the need"] };
    if (ql.includes("maya") || ql.includes("hand")) return { paras: ["Good fit for Maya: she can test the need with the field sales hiring manager. Open the account and tap <b>Hand off</b> with a note; it lands at the top of her queue."] };
    return {
      paras: ["<b>Not yet.</b> Larkspur has one Medium signal: 7 field sales roles open, 2.3× normal. The JDs say “50% travel,” but none names a T&amp;E need. There's no person to reach, and it's private, so there's no earnings call to confirm it.", "Meridian, by comparison, has a named CFO initiative, a champion who just joined, and a JD that names the need."],
      cites: ["Apollo job postings · Dec 1–17", "Full JDs pulled · 40 credits"],
      actions: [{ label: "Promote anyway", run: () => doTask("lk-1") }],
      followups: ["What would change your mind?", "Hand it to Maya to test the need"],
    };
  }
  if (ql.includes("draft") || ql.includes("note") || ql.includes("shorter")) return { paras: [ql.includes("shorter") ? "Shorter:" : "Here's a note you could send once the intro lands:", "“Congrats on the new role. Your team is consolidating T&amp;E tools this quarter. Happy to share how others cut 15% without slowing travelers down. Worth 20 minutes?”"], actions: [{ label: "Save as draft", run: () => notify("Saved to your drafts. Nothing sent.") }], followups: ["Make it shorter", "Who else should I loop in?"] };
  if (ql.includes("who") || ql.includes("loop")) return { paras: [`Beyond your main contact at ${a.name}, I'd bring in:`], bullets: ["The initiative owner (CFO or finance lead), after the warm path lands", "New hires in the relevant function: a good job for Maya after your first meeting"], followups: ["Hand part of this to Maya", "Draft the first note"] };
  if (ql.includes("hand") || ql.includes("maya")) return { paras: ["Open the account and tap <b>Hand off</b>. Add a note like “reach the new finance ops hires after my call.” It appears at the top of Maya's queue with your note."] };
  const first = a.id === "meridian" ? "send the intro ask to Alex Kim. Priya is new, so a warm intro beats a cold note to the CFO." : a.id === "halcyon" ? "at 10:00, ask Sam to bring Lena into the evaluation. It de-risks the $210K deal." : a.id === "northgate" ? "approve the follow-up to Ines that cites the CFO's 2027 priority. It's an open opp, so a Medium signal is enough." : "mention Marcus on the 14:00 call. The meeting is booked, so no cold email is needed.";
  return {
    paras: [`<b>Do first:</b> ${first}`, `Here's why <b>${a.name}</b> made today's brief:`],
    bullets: a.signals.map((g) => `<b>${g.kind} (${g.strength}):</b> ${g.headline}`),
    cites: a.signals.map((g) => `${g.receipt.source} · ${g.receipt.date}`),
    actions: [{ label: actionFor[a.id].label, run: () => doTask(actionFor[a.id].task) }],
    followups: ["Draft the first note", "Who else should I loop in?", "Hand part of this to Maya"],
  };
}

const quick = [
  { kind: "👍 Useful", text: "More signals like this are worth your time" },
  { kind: "Not now", text: "Snoozed 30 days; timing was off" },
  { kind: "Wrong person", text: "Role mapping corrected for this signal" },
];

function Teach({ account, notify }: { account: string; notify: (m: string) => void }) {
  const { s, remember } = useStory();
  const [note, setNote] = useState("");
  const mem = s.memories.filter((m) => m.account === account);
  return (
    <div>
      <div className="label">Teach Hunter</div>
      <div className="chips">{quick.map((q) => <button key={q.kind} className="chip-btn" onClick={() => { remember(account, q.kind, q.text); notify("Saved to Hunter's memory"); }}>{q.kind}</button>)}</div>
      <form className="field" onSubmit={(e) => { e.preventDefault(); if (!note.trim()) return; remember(account, "You said", note.trim()); setNote(""); notify("Held, and saved to Hunter's memory"); }}>
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Hold on, I know something…" aria-label="Tell Hunter something it can't see" />
        <button className="btn btn-sm btn-soft" type="submit">Save</button>
      </form>
      {mem.length > 0 && (
        <div className="memory" style={{ marginTop: ".6rem" }}>
          <div className="memory-head">Hunter remembers</div>
          {mem.map((m, i) => <div key={i} className="memory-item"><b>{m.kind}</b> · {m.text}</div>)}
        </div>
      )}
    </div>
  );
}

function HandOff({ id, locked, notify }: { id: string; locked?: boolean; notify: (m: string) => void }) {
  const { s, set } = useStory();
  const [note, setNote] = useState("");
  const done = s.handoffs.includes(id);
  if (locked) return <div className="w-meta">AE-led: this is a warm intro, so Maya holds off on this account.</div>;
  return (
    <div>
      <div className="label">Hand to Maya (SDR)</div>
      {done ? <div className="note"><div className="note-head">With Maya · your note</div>{s.notes[id] || "No note"}</div> : (
        <form className="field" onSubmit={(e) => { e.preventDefault(); set({ handoffs: [...s.handoffs, id], notes: { ...s.notes, [id]: note.trim() } }); notify("Handed to Maya, with your note"); }}>
          <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note for Maya, e.g. reach the new hires after my call" aria-label="Note for Maya" />
          <button className="btn btn-sm btn-primary" type="submit">Hand off</button>
        </form>
      )}
    </div>
  );
}

function NotYet() {
  return (
    <div>
      <div className="eyebrow">Jordan Lee · Account Executive</div>
      <h1 className="hero-title">No brief yet.</h1>
      <div className="hero-sub">RevOps hasn&apos;t published the app for this team.</div>
      <div className="hero-actions"><Link className="btn btn-primary" href="/revops">Go to step 1</Link></div>
    </div>
  );
}
