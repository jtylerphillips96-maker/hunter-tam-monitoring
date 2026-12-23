"use client";

import Link from "next/link";
import { useState } from "react";
import { aeAccounts, handoffFor, rateOf, sdrAccounts, type Acct } from "@/data/accounts";
import { AccountBody, AutoAsk, BulkDialog, CallSheet, Finder, PageTop, Peek, SignalChips, acctAnswer, type FItem } from "@/components/finder";
import { ReviewChat, Toast, WidgetHome, useToast } from "@/components/ui";
import { useStory } from "@/state/story";

export default function SdrPage() {
  const { s, set, push, remember } = useStory();
  const { msg, notify } = useToast();
  const [open, setOpen] = useState<string | null>(null);
  const [order, setOrder] = useState<string[]>([]);
  const [chat, setChat] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [bulk, setBulk] = useState<string[] | null>(null);
  const [ask, setAsk] = useState<{ type: string; then: () => void } | null>(null);
  const [call, setCall] = useState<string | null>(null);
  if (!s.published) return <div><h1 className="hero-title">No feed yet.</h1><div className="hero-actions"><Link className="btn btn-primary" href="/revops">Go to step 1</Link></div></div>;

  // Jordan's hand-offs become SDR accounts, with Jordan's note riding along
  const fromJordan: Acct[] = s.handoffs.filter((id) => handoffFor[id]).map((id) => {
    const base = aeAccounts.find((x) => x.id === id)!;
    const h = handoffFor[id];
    return {
      ...base, id: `h-${id}`, rep: "Jordan", line: h.line, short: h.short, lane: "approve", who: "Hunter", when: "Now", attain: (base.attain ?? 1) / 2 + 2,
      action: "Approve and send", doneMsg: "First touch sent. Logged for Jordan.", learns: "how you open on accounts Jordan hands you",
      draft: { to: "the new contact", channel: "Email", text: h.draft }, aeNote: s.notes[id] || "Handed off without a note.", asset: undefined, autoType: undefined,
      activity: [{ date: "Today", text: "Jordan handed this to you" }, ...base.activity],
    };
  });
  const list: Acct[] = [...fromJordan, ...sdrAccounts.filter((x) => !(x.id === "halcyon-hold" && s.handoffs.includes("halcyon")))];

  const isDone = (a: Acct) => s.sdrDone.includes(a.id);
  const lane = (a: Acct) => (isDone(a) ? "done" : a.lane);
  const actor = (a: Acct) => (a.rep === "Jordan" ? "Jordan" : a.who === "Hunter" ? "Hunter" : "Maya");
  const advance = (fromId: string) => {
    const i = order.indexOf(fromId);
    const next = order.slice(i + 1).find((id) => { const x = list.find((y) => y.id === id); return x && !isDone(x) && x.id !== fromId && x.action; });
    setOpen(next ?? null);
  };
  const autoType = (a: Acct) => (a.tier >= 3 && a.signals[0]?.kind === "Job change" && a.lane === "approve" ? "follow-ups to existing Tier 3–4 contacts" : undefined);
  const request = (type: string) => set({ autoRequests: [...s.autoRequests.filter((x) => x.type !== type), { who: "Maya", type, status: "pending" }] });
  const asked = (type?: string) => !!type && (s.autoApprove.includes(type) || s.autoRequests.some((x) => x.type === type && x.status !== "declined"));
  const act = (a: Acct, opts?: { quiet?: boolean; fromSheet?: boolean }) => {
    push("sdrDone", a.id);
    if (a.learns) remember(a.name, "Learned", a.learns);
    if (!opts?.quiet) notify(a.doneMsg ?? "Done", a.learns);
    const then = () => { if (opts?.fromSheet) advance(a.id); };
    const t = autoType(a);
    if (!opts?.quiet && t && !asked(t)) setAsk({ type: t, then });
    else then();
  };

  const items: FItem[] = list.map((a) => ({
    id: a.id, title: a.name, line: a.line, sub: a.short, lane: lane(a), actor: actor(a), when: a.when, value: a.value, attain: a.attain, rating: rateOf(a), contact: a.contact,
    signal: a.signals.map((g) => `${g.kind} · ${g.strength}`).join(", "),
    chips: <SignalChips a={a} />,
    flags: a.aeNote ? <span className="tag tag-blue">✎ Note from Jordan</span> : undefined,
    action: a.action, onAct: a.action ? () => (a.action === "Call" ? setCall(a.id) : act(a)) : undefined,
  }));
  const nApprove = items.filter((i) => i.lane === "approve").length;
  const nYou = items.filter((i) => i.lane === "you").length;
  const notes = list.filter((x) => x.aeNote);

  const registry = {
    pace: { title: "Meetings this month", size: "third" as const, render: () => (<><div className="stat-big">11 <span className="stat-of">/ 16</span></div><div className="stat-sub">meetings booked · 69% of target</div><div className="bar"><span style={{ width: "69%" }} /></div></>) },
    notes: { title: "Notes from Jordan", size: "third" as const, render: () => notes.slice(0, 2).map((n) => <div key={n.id} className="mini-note"><b>{n.name}</b> · {n.aeNote}</div>) },
    scanned: { title: "Scanned overnight", size: "third" as const, render: () => (<><div className="stat-big">1,180</div><div className="stat-sub">Tier 3–4 accounts on Jordan&apos;s book</div><div className="stat-sub">{nApprove + nYou} made your feed</div></>) },
    tiers: { title: "Where they come from", size: "third" as const, render: () => <div className="stat-sub">Jordan&apos;s hand-offs first, then Tier 3–4 signals ranked by expected meetings. Tier 1–2 stay with Jordan unless handed off.</div> },
  };

  const a = list.find((x) => x.id === open);
  const c = list.find((x) => x.id === chat);
  const learned = (x: Acct) => s.memories.filter((m) => m.account === x.name).map((m) => m.text);
  const bulkAccts = (bulk ?? []).map((id) => list.find((x) => x.id === id)!).filter(Boolean);
  const idx = a ? order.indexOf(a.id) : -1;
  const learnedToday = [...new Set(s.memories.filter((m) => list.some((x) => x.name === m.account)).map((m) => `${m.account}: ${m.text}`))];

  return (
    <div>
      <Toast msg={msg} />
      <PageTop title={<>Morning, Maya. {nApprove} first touches are drafted.</>}
        sub={<><span className="blue">Approve them first</span> · {nYou} calls and picks for you · {notes.length} from Jordan, with notes</>}
        editing={editing} onEdit={() => setEditing(!editing)} notify={notify} />

      <WidgetHome persona="sdr" registry={registry} defaults={["pace", "notes", "scanned"]} editing={editing} />

      <Finder persona="sdr" items={items} onOpen={(id, o) => { setOrder(o); setOpen(id); }} onBulk={setBulk} learned={learnedToday} unit="of target" />

      {a && (
        <Peek open title={a.name} sub={<>Tier {a.tier} · {a.stage}</>} onClose={() => setOpen(null)}
          pos={idx >= 0 ? `${idx + 1} of ${order.length}` : undefined}
          onPrev={idx > 0 ? () => setOpen(order[idx - 1]) : undefined}
          onNext={idx >= 0 && idx < order.length - 1 ? () => setOpen(order[idx + 1]) : undefined}
          footer={<>
            <div className="peek-tertiary">{a.rep === "Jordan" && lane(a) !== "done" && <button className="link" onClick={() => notify("Sent back to Jordan with a note")}>Hand back to Jordan</button>}</div>
            <button className="btn btn-ai" onClick={() => { setOpen(null); setChat(a.id); }}>✦ Review with AI</button>
            {a.contact?.phone && a.action !== "Call" && lane(a) !== "done" && <button className="btn btn-soft" onClick={() => setCall(a.id)}>📞 Call</button>}
            {a.action && <button className="btn btn-primary" disabled={isDone(a)} onClick={() => (a.action === "Call" ? setCall(a.id) : act(a, { fromSheet: true }))}>{isDone(a) ? "Done ✓" : a.action === "Call" ? "📞 Call" : a.action}</button>}
          </>}>
          <AccountBody a={a} notify={notify} notes={[{ head: "Note from Jordan (AE)", text: a.aeNote ?? "" }, { head: "From your manager, Avery Kim", text: s.managerNotes[a.id.replace("h-", "")] ?? "" }]} />
        </Peek>
      )}

      <CallSheet a={list.find((x) => x.id === call) ?? null} onClose={() => setCall(null)}
        onLogged={(outcome, notes) => {
          const x = list.find((y) => y.id === call)!;
          if (notes) remember(x.name, "From call", notes);
          if (x.action === "Call") push("sdrDone", x.id);
          setCall(null);
          notify(`Call logged: ${outcome}`, notes || undefined);
          if (open) advance(x.id);
        }} />

      <AutoAsk type={ask?.type ?? null}
        onYes={() => { request(ask!.type); notify("Sent to RevOps for approval", `you want to auto-approve ${ask!.type}`); const t = ask!.then; setAsk(null); t(); }}
        onNo={() => { const t = ask!.then; setAsk(null); t(); }} />

      <BulkDialog ids={bulk} names={bulkAccts.map((x) => x.name)} onClose={() => setBulk(null)}
        rules={[
          { id: "sdr-linkedin", label: "LinkedIn connect requests on Tier 3–4", sub: "No message beyond the connect note" },
          { id: "sdr-tasks", label: "Call tasks and contact research", sub: "Internal work, inside your monthly credit cap" },
          { id: "follow-ups to existing Tier 3–4 contacts", label: "Follow-ups to existing Tier 3–4 contacts", sub: "AI messages customers for you; undo within 10 minutes", request: true },
        ]}
        onConfirm={(rules) => {
          bulkAccts.forEach((x) => act(x, { quiet: true }));
          rules.forEach((r) => (r.includes(" ") ? request(r) : push("autoApprove", r)));
          setBulk(null);
          notify(`Done: ${bulkAccts.length} first touches`, rules.length ? "which first touches you're happy to auto-approve" : "your preferred openers by tier");
        }} />

      <ReviewChat open={!!c} onClose={() => setChat(null)} context={c?.name ?? ""} sub={c ? `Tier ${c.tier} · ${c.stage}` : undefined}
        opener={c ? (c.lane === "next" ? `Why can't I touch ${c.name} today?` : `Help me with ${c.name}. What should I do first?`) : ""}
        onLearn={(q) => c && remember(c.name, "From chat", q)}
        respond={(q) => {
          const ans = acctAnswer(c!, q, learned(c!), c?.action && !isDone(c) ? { label: c.action, run: () => act(c) } : undefined);
          if (c?.aeNote && /^(why|help|what)/i.test(q)) ans.paras.splice(ans.paras.length > 1 ? 1 : 0, 0, `<b>Jordan's note:</b> ${c.aeNote}`);
          return ans;
        }} />
    </div>
  );
}
