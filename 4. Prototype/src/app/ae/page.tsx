"use client";

import Link from "next/link";
import { useState } from "react";
import { aeBrief } from "@/data/brief";
import { aeAccounts, type Acct } from "@/data/accounts";
import { AccountBody, BulkDialog, Finder, HandOffLink, PageTop, Peek, SignalChips, acctAnswer, type FItem } from "@/components/finder";
import { ReviewChat, Toast, WidgetHome, useToast } from "@/components/ui";
import { useStory } from "@/state/story";

const money = (n: number) => `$${Math.round(n / 1000)}K`;

export default function AePage() {
  const { s, push, remember } = useStory();
  const { msg, notify } = useToast();
  const [open, setOpen] = useState<string | null>(null);
  const [chat, setChat] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [bulk, setBulk] = useState<string[] | null>(null);
  if (!s.published) return <NotYet />;

  const isDone = (a: Acct) => s.aeDone.includes(a.id);
  const lane = (a: Acct) => (isDone(a) ? "done" : a.lane);
  const act = (a: Acct, quiet?: boolean) => {
    push("aeDone", a.id);
    if (a.id === "larkspur") push("promoted", "larkspur");
    if (a.learns) remember(a.name, "Learned", a.learns);
    if (!quiet) notify(a.doneMsg ?? "Done", a.learns);
  };
  const managerNote = (a: Acct) => s.managerNotes[a.id] ?? a.managerNote;

  const items: FItem[] = aeAccounts.map((a) => ({
    id: a.id, title: a.name, line: a.line, sub: a.short, lane: lane(a), who: a.who, when: a.when, value: a.value,
    signal: a.signals.map((g) => `${g.kind} · ${g.strength}`).join(", "),
    chips: <SignalChips a={a} />,
    flags: <>
      {managerNote(a) && <span className="tag tag-yellow">📝 Manager note</span>}
      {s.handoffs.includes(a.id) && <span className="tag tag-blue">With Maya</span>}
    </>,
    action: a.action, onAct: a.action ? () => act(a) : undefined,
  }));

  const pct = Math.round((aeBrief.quota.closed / aeBrief.quota.quota) * 100);
  const nApprove = items.filter((i) => i.lane === "approve").length;
  const nYou = items.filter((i) => i.lane === "you").length;

  const registry = {
    quota: { title: "Quota", size: "third" as const, render: () => (<><div className="stat-big">{pct}%</div><div className="stat-sub">{money(aeBrief.quota.closed)} of {money(aeBrief.quota.quota)} · {aeBrief.quota.weeksLeft} weeks left</div><div className="bar"><span style={{ width: `${pct}%` }} /></div></>) },
    today: { title: "Today", size: "third" as const, render: () => (<><div className="stat-big">{nApprove + nYou}</div><div className="stat-sub">{nApprove} to approve · {nYou} your moves</div><div className="stat-sub">Hunter dismissed 2 so you don&apos;t have to</div></>) },
    signals: { title: "Overnight", size: "third" as const, render: () => (<><div className="stat-big">412</div><div className="stat-sub">accounts watched on your book</div><div className="stat-sub">8 fired · 6 passed the act gate · $2.80 spent</div></>) },
    pipeline: { title: "Could add", size: "third" as const, render: () => (<><div className="stat-big">$710K</div><div className="stat-sub">open and new pipeline across today&apos;s accounts</div></>) },
    slack: { title: "Slack digest", size: "third" as const, render: () => <div className="stat-sub">{s.slack ? "On: the same list arrives at 7:30 with one-tap approvals. Done in one place clears everywhere." : "Connect Slack (top right) to get this list at 7:30 with one-tap approvals."}</div> },
  };

  const a = aeAccounts.find((x) => x.id === open);
  const c = aeAccounts.find((x) => x.id === chat);
  const learned = (x: Acct) => s.memories.filter((m) => m.account === x.name).map((m) => m.text);
  const bulkAccts = (bulk ?? []).map((id) => aeAccounts.find((x) => x.id === id)!).filter(Boolean);

  return (
    <div>
      <Toast msg={msg} />
      <PageTop eyebrow={`Jordan Lee · Account Executive · ${aeBrief.date}`} title={<>Good morning, Jordan.</>}
        sub={<><span className="blue">{nApprove} need your approval</span> · {nYou} are your moves · {pct}% to quota</>}
        editing={editing} onEdit={() => setEditing(!editing)} notify={notify} />

      <WidgetHome persona="ae" registry={registry} defaults={["quota", "today", "signals"]} editing={editing} />

      <Finder persona="ae" items={items} onOpen={setOpen} onBulk={setBulk} />

      {a && (
        <Peek open title={a.name} sub={<>Tier {a.tier} · {a.stage}</>} onClose={() => setOpen(null)}
          footer={<>
            <div className="peek-tertiary">{lane(a) !== "done" && a.lane !== "next" && <HandOffLink id={a.id} notify={notify} />}</div>
            <button className="btn btn-ai" onClick={() => { setOpen(null); setChat(a.id); }}>✦ Review with AI</button>
            {a.action && <button className="btn btn-primary" disabled={isDone(a)} onClick={() => act(a)}>{isDone(a) ? "Done ✓" : a.action}</button>}
          </>}>
          <AccountBody a={a} notify={notify}
            notes={[{ head: "From your manager", text: managerNote(a) ?? "" }]}
            extra={a.tips && (
              <div>
                <div className="label">What would make it act-now</div>
                <ul className="list-dots">{a.tips.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="compare">{a.compare}</div>
              </div>
            )} />
        </Peek>
      )}

      <BulkDialog ids={bulk} names={bulkAccts.map((x) => x.name)} onClose={() => setBulk(null)}
        rules={[
          { id: "ae-prep", label: "Meeting prep and talking points", sub: "Added to your calendar notes before each meeting" },
          { id: "ae-internal", label: "Hand-offs to Maya and account-plan updates", sub: "Internal work, inside RevOps' budget" },
          { id: "ae-followups", label: "Follow-ups to existing contacts on open opps", sub: "", locked: "Customer-facing. RevOps requires your approval." },
        ]}
        onConfirm={(rules) => {
          bulkAccts.forEach((x) => act(x, true));
          rules.forEach((r) => push("autoApprove", r));
          setBulk(null);
          notify(`Done: ${bulkAccts.length} actions`, rules.length ? "to do meeting prep and internal work without asking" : bulkAccts.find((x) => x.learns)?.learns);
        }} />

      <ReviewChat open={!!c} onClose={() => setChat(null)} context={c?.name ?? ""} sub={c ? `Tier ${c.tier} · ${c.stage}` : undefined}
        opener={c ? (c.lane === "done" ? `Why did you dismiss ${c.name}?` : c.tips ? `Should I act on ${c.name} yet?` : `Why is ${c.name} on my list today, and what should I do first?`) : ""}
        respond={(q) => acctAnswer(c!, q, learned(c!), c?.action && !isDone(c) ? { label: c.action, run: () => act(c) } : undefined)} />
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
