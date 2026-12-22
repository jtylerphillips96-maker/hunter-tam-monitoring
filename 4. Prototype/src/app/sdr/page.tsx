"use client";

import Link from "next/link";
import { useState } from "react";
import { aeAccounts, handoffFor, sdrAccounts, type Acct } from "@/data/accounts";
import { AccountBody, BulkDialog, Finder, PageTop, Peek, SignalChips, acctAnswer, type FItem } from "@/components/finder";
import { ReviewChat, Toast, WidgetHome, useToast } from "@/components/ui";
import { useStory } from "@/state/story";

export default function SdrPage() {
  const { s, push, remember } = useStory();
  const { msg, notify } = useToast();
  const [open, setOpen] = useState<string | null>(null);
  const [chat, setChat] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [bulk, setBulk] = useState<string[] | null>(null);
  if (!s.published) return <div><div className="eyebrow">Maya Okafor · SDR</div><h1 className="hero-title">No list yet.</h1><div className="hero-actions"><Link className="btn btn-primary" href="/revops">Go to step 1</Link></div></div>;

  // Jordan's hand-offs become SDR accounts, with Jordan's note riding along
  const fromJordan: Acct[] = s.handoffs.filter((id) => handoffFor[id]).map((id) => {
    const base = aeAccounts.find((x) => x.id === id)!;
    const h = handoffFor[id];
    return {
      ...base, id: `h-${id}`, rep: "Jordan", line: h.line, short: h.short, lane: "approve", who: "Hunter", when: "Now",
      action: "Approve and send", doneMsg: "First touch sent. Logged for Jordan.", learns: "how you open on accounts Jordan hands you",
      draft: { to: "the new contact", channel: "Email", text: h.draft }, aeNote: s.notes[id] || "Handed off without a note.",
      activity: [{ date: "Today", text: "Jordan handed this to you" }, ...base.activity],
    };
  });
  const list: Acct[] = [...fromJordan, ...sdrAccounts.filter((x) => !(x.id === "halcyon-hold" && s.handoffs.includes("halcyon")))];

  const isDone = (a: Acct) => s.sdrDone.includes(a.id);
  const lane = (a: Acct) => (isDone(a) ? "done" : a.lane);
  const act = (a: Acct, quiet?: boolean) => {
    push("sdrDone", a.id);
    if (a.learns) remember(a.name, "Learned", a.learns);
    if (!quiet) notify(a.doneMsg ?? "Done", a.learns);
  };

  const items: FItem[] = list.map((a) => ({
    id: a.id, title: a.name, line: a.line, sub: a.short, lane: lane(a), who: a.who, when: a.when, value: a.value,
    signal: a.signals.map((g) => `${g.kind} · ${g.strength}`).join(", "),
    chips: <SignalChips a={a} />,
    flags: a.aeNote ? <span className="tag tag-blue">✎ Note from Jordan</span> : undefined,
    action: a.action, onAct: a.action ? () => act(a) : undefined,
  }));
  const nApprove = items.filter((i) => i.lane === "approve").length;
  const nYou = items.filter((i) => i.lane === "you").length;
  const notes = list.filter((x) => x.aeNote);

  const registry = {
    today: { title: "Today", size: "third" as const, render: () => (<><div className="stat-big">{nApprove + nYou}</div><div className="stat-sub">{nApprove} first touches to approve · {nYou} your moves</div><div className="stat-sub">{items.filter((i) => i.lane === "next").length} on hold for Jordan</div></>) },
    notes: { title: "Notes from Jordan", size: "third" as const, render: () => notes.slice(0, 2).map((n) => <div key={n.id} className="mini-note"><b>{n.name}</b> · {n.aeNote}</div>) },
    pace: { title: "This week", size: "third" as const, render: () => (<><div className="stat-big">{23 + s.sdrDone.length}</div><div className="stat-sub">first touches · 6 meetings booked</div><div className="bar"><span style={{ width: "62%" }} /></div></>) },
    tiers: { title: "Where they come from", size: "third" as const, render: () => <div className="stat-sub">Jordan&apos;s hand-offs first, then Tier 3–4 signals by strength. Tier 1–2 stay with Jordan unless handed off.</div> },
  };

  const a = list.find((x) => x.id === open);
  const c = list.find((x) => x.id === chat);
  const learned = (x: Acct) => s.memories.filter((m) => m.account === x.name).map((m) => m.text);
  const bulkAccts = (bulk ?? []).map((id) => list.find((x) => x.id === id)!).filter(Boolean);

  return (
    <div>
      <Toast msg={msg} />
      <PageTop eyebrow="Maya Okafor · SDR · works Jordan's book" title={<>Morning, Maya.</>}
        sub={<><span className="blue">{nApprove} first touches</span> ready · {nYou} your moves · {fromJordan.length + 1} from Jordan, with notes</>}
        editing={editing} onEdit={() => setEditing(!editing)} notify={notify} />

      <WidgetHome persona="sdr" registry={registry} defaults={["today", "notes", "pace"]} editing={editing} />

      <Finder persona="sdr" items={items} onOpen={setOpen} onBulk={setBulk} />

      {a && (
        <Peek open title={a.name} sub={<>Tier {a.tier} · {a.stage}</>} onClose={() => setOpen(null)}
          footer={<>
            <div className="peek-tertiary">{a.rep === "Jordan" && lane(a) !== "done" && <button className="link" onClick={() => notify("Sent back to Jordan with a note")}>Hand back to Jordan</button>}</div>
            <button className="btn btn-ai" onClick={() => { setOpen(null); setChat(a.id); }}>✦ Review with AI</button>
            {a.action && <button className="btn btn-primary" disabled={isDone(a)} onClick={() => act(a)}>{isDone(a) ? "Done ✓" : a.action}</button>}
          </>}>
          <AccountBody a={a} notify={notify} notes={[{ head: "Note from Jordan (AE)", text: a.aeNote ?? "" }, { head: "From your manager", text: s.managerNotes[a.id.replace("h-", "")] ?? "" }]} />
        </Peek>
      )}

      <BulkDialog ids={bulk} names={bulkAccts.map((x) => x.name)} onClose={() => setBulk(null)}
        rules={[
          { id: "sdr-linkedin", label: "LinkedIn connect requests on Tier 3–4", sub: "No message beyond the connect note" },
          { id: "sdr-tasks", label: "Call tasks and contact research", sub: "Internal work, inside RevOps' budget" },
          { id: "sdr-email", label: "First-touch emails on Tier 3–4", sub: "", locked: s.guardrails.sdrSendsTier34 ? "Customer-facing. RevOps requires your approval." : "RevOps turned off SDR sends." },
        ]}
        onConfirm={(rules) => {
          bulkAccts.forEach((x) => act(x, true));
          rules.forEach((r) => push("autoApprove", r));
          setBulk(null);
          notify(`Done: ${bulkAccts.length} first touches`, rules.length ? "to send connects and set up call tasks without asking" : "your preferred openers by tier");
        }} />

      <ReviewChat open={!!c} onClose={() => setChat(null)} context={c?.name ?? ""} sub={c ? `Tier ${c.tier} · ${c.stage}` : undefined}
        opener={c ? (c.lane === "next" ? `Why can't I touch ${c.name} today?` : `Help me with ${c.name}. What should I do first?`) : ""}
        respond={(q) => {
          const ans = acctAnswer(c!, q, learned(c!), c?.action && !isDone(c) ? { label: c.action, run: () => act(c) } : undefined);
          if (c?.aeNote && !q.toLowerCase().includes("shorter")) ans.paras.splice(ans.paras.length > 1 ? 1 : 0, 0, `<b>Jordan's note:</b> ${c.aeNote}`);
          return ans;
        }} />
    </div>
  );
}
