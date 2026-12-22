"use client";

import Link from "next/link";
import { useState } from "react";
import { aeBrief } from "@/data/brief";
import { aeAccounts, type Acct } from "@/data/accounts";
import { AccountBody, AssetViewer, AutoAsk, BulkDialog, Finder, HandOffLink, PageTop, Peek, SignalChips, acctAnswer, type FItem } from "@/components/finder";
import { ReviewChat, Toast, WidgetHome, useToast } from "@/components/ui";
import { useStory } from "@/state/story";

const money = (n: number) => `$${Math.round(n / 1000)}K`;

export default function AePage() {
  const { s, set, push, remember } = useStory();
  const { msg, notify } = useToast();
  const [open, setOpen] = useState<string | null>(null);
  const [order, setOrder] = useState<string[]>([]);
  const [chat, setChat] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [bulk, setBulk] = useState<string[] | null>(null);
  const [ask, setAsk] = useState<{ type: string; then: () => void } | null>(null);
  const [asset, setAsset] = useState<Acct | null>(null);
  if (!s.published) return <NotYet />;

  const isDone = (a: Acct) => s.aeDone.includes(a.id);
  const lane = (a: Acct) => (isDone(a) ? "done" : a.lane);
  const actor = (a: Acct) => (s.handoffs.includes(a.id) ? "Maya" : a.who === "Hunter" ? "Hunter" : "Jordan");
  const managerNote = (a: Acct) => s.managerNotes[a.id] ?? a.managerNote;

  // after acting in the sheet, move on to the next open item
  const advance = (fromId: string) => {
    const i = order.indexOf(fromId);
    const next = order.slice(i + 1).find((id) => { const x = aeAccounts.find((y) => y.id === id); return x && !isDone(x) && x.id !== fromId && x.action; });
    setOpen(next ?? null);
  };
  const request = (type: string) => set({ autoRequests: [...s.autoRequests.filter((x) => x.type !== type), { who: "Jordan", type, status: "pending" }] });
  const asked = (type?: string) => !!type && (s.autoApprove.includes(type) || s.autoRequests.some((x) => x.type === type && x.status !== "declined"));
  const act = (a: Acct, opts?: { quiet?: boolean; fromSheet?: boolean }) => {
    push("aeDone", a.id);
    if (a.id === "larkspur") push("promoted", "larkspur");
    if (a.learns) remember(a.name, "Learned", a.learns);
    if (!opts?.quiet) notify(a.doneMsg ?? "Done", a.learns);
    const then = () => { if (opts?.fromSheet) advance(a.id); };
    if (!opts?.quiet && a.autoType && !asked(a.autoType)) setAsk({ type: a.autoType, then });
    else then();
  };

  const items: FItem[] = aeAccounts.map((a) => ({
    id: a.id, title: a.name, line: a.line, sub: a.short, lane: lane(a), actor: actor(a), when: a.when, value: a.value, attain: a.attain,
    signal: a.signals.map((g) => `${g.kind} · ${g.strength}`).join(", "),
    chips: <SignalChips a={a} />,
    flags: <>
      {a.asset && <span className="tag tag-blue">📄 Proposal ready</span>}
      {a.autoType && s.autoRequests.some((x) => x.type === a.autoType && x.status === "pending") && <span className="tag tag-amber">Auto-approve · pending RevOps</span>}
      {a.autoType && s.autoApprove.includes(a.autoType) && <span className="tag tag-green">Auto-approve on</span>}
      {managerNote(a) && <span className="tag tag-yellow">📝 Manager note</span>}
      {s.handoffs.includes(a.id) && <span className="tag tag-blue">With Maya</span>}
    </>,
    action: a.action, onAct: a.action ? () => act(a) : undefined,
  }));

  const pct = Math.round((aeBrief.quota.closed / aeBrief.quota.quota) * 100);
  const nApprove = items.filter((i) => i.lane === "approve").length;
  const nYou = items.filter((i) => i.lane === "you").length;
  const upside = aeAccounts.filter((a) => !isDone(a) && a.lane !== "done").reduce((t, a) => t + (a.attain ?? 0), 0);

  const registry = {
    quota: { title: "Quota", size: "third" as const, render: () => (<><div className="stat-big">{pct}%</div><div className="stat-sub">{money(aeBrief.quota.closed)} of {money(aeBrief.quota.quota)} · {aeBrief.quota.weeksLeft} weeks left</div><div className="bar"><span style={{ width: `${pct}%` }} /><span className="bar-up" style={{ width: `${Math.min(100 - pct, upside)}%` }} /></div><div className="stat-sub" style={{ fontSize: ".8rem" }}>Up to +{upside.toFixed(0)}% if everything in today&apos;s feed lands</div></>) },
    scanned: { title: "Scanned overnight", size: "third" as const, render: () => (<><div className="stat-big">412</div><div className="stat-sub">accounts scanned on your book</div><div className="stat-sub">14 fired · 9 made your feed · $2.80 spent</div></>) },
    slack: { title: "Slack", size: "third" as const, render: () => (
      <div className="slack-prev">
        <div className="slack-msg"><span className="slack-ic">#</span><div><b>Hunter</b> <span className="w-meta">7:30 AM</span><div>{nApprove} approvals and {nYou} moves today. Top: Halcyon, +16.3%.</div><div className="slack-btns"><span>Approve all</span><span>Open feed</span></div></div></div>
        {!s.slack && <div className="w-meta" style={{ marginTop: ".4rem" }}>Preview. Connect Slack (top right) to turn it on.</div>}
      </div>
    ) },
    pipeline: { title: "Could add", size: "third" as const, render: () => (<><div className="stat-big">$710K</div><div className="stat-sub">open and new pipeline across today&apos;s feed</div></>) },
  };

  const a = aeAccounts.find((x) => x.id === open);
  const c = aeAccounts.find((x) => x.id === chat);
  const learned = (x: Acct) => s.memories.filter((m) => m.account === x.name).map((m) => m.text);
  const bulkAccts = (bulk ?? []).map((id) => aeAccounts.find((x) => x.id === id)!).filter(Boolean);
  const idx = a ? order.indexOf(a.id) : -1;
  const learnedToday = [...new Set(s.memories.filter((m) => aeAccounts.some((x) => x.name === m.account)).map((m) => `${m.account}: ${m.text}`))];

  return (
    <div>
      <Toast msg={msg} />
      <PageTop title={<>Good morning, Jordan.</>}
        sub={<><span className="blue">{nApprove} need your approval</span> · {nYou} are your moves · ranked by what moves your number</>}
        editing={editing} onEdit={() => setEditing(!editing)} notify={notify} />

      <WidgetHome persona="ae" registry={registry} defaults={["quota", "scanned", "slack"]} editing={editing} />

      <Finder persona="ae" items={items} onOpen={(id, o) => { setOrder(o); setOpen(id); }} onBulk={setBulk} learned={learnedToday} />

      {a && (
        <Peek open title={a.name} sub={<>Tier {a.tier} · {a.stage}</>} onClose={() => setOpen(null)}
          pos={idx >= 0 ? `${idx + 1} of ${order.length}` : undefined}
          onPrev={idx > 0 ? () => setOpen(order[idx - 1]) : undefined}
          onNext={idx >= 0 && idx < order.length - 1 ? () => setOpen(order[idx + 1]) : undefined}
          footer={<>
            <div className="peek-tertiary">{lane(a) !== "done" && a.lane !== "next" && <HandOffLink id={a.id} notify={notify} />}</div>
            <button className="btn btn-ai" onClick={() => { setOpen(null); setChat(a.id); }}>✦ Review with AI</button>
            {a.action && <button className="btn btn-primary" disabled={isDone(a)} onClick={() => act(a, { fromSheet: true })}>{isDone(a) ? "Done ✓" : a.action}</button>}
          </>}>
          <AccountBody a={a} notify={notify} onAsset={() => setAsset(a)}
            notes={[{ head: "From your manager, Avery Kim", text: managerNote(a) ?? "" }]}
            extra={a.tips && (
              <section>
                <div className="label">What would make it act-now</div>
                <ul className="list-dots">{a.tips.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="compare">{a.compare}</div>
              </section>
            )} />
        </Peek>
      )}

      <AssetViewer a={asset} onClose={() => setAsset(null)} onSend={asset && !isDone(asset) ? () => { const x = asset; setAsset(null); act(x, { fromSheet: open === x.id }); } : undefined} />
      <AutoAsk type={ask?.type ?? null}
        onYes={() => { request(ask!.type); notify("Sent to RevOps for approval", `you want to auto-approve ${ask!.type}`); const t = ask!.then; setAsk(null); t(); }}
        onNo={() => { const t = ask!.then; setAsk(null); t(); }} />

      <BulkDialog ids={bulk} names={bulkAccts.map((x) => x.name)} onClose={() => setBulk(null)}
        rules={[
          { id: "ae-prep", label: "Meeting prep and talking points", sub: "Added to your calendar notes before each meeting" },
          { id: "ae-internal", label: "Hand-offs to Maya and account-plan updates", sub: "Internal work, inside your monthly credit cap" },
          { id: "follow-ups to existing contacts on open opps", label: "Follow-ups to existing contacts on open opps", sub: "AI messages customers for you; undo within 10 minutes", request: true },
          { id: "ae-cold", label: "First notes to new contacts", sub: "", locked: "Customer-facing to new people. RevOps requires your approval." },
        ]}
        onConfirm={(rules) => {
          bulkAccts.forEach((x) => act(x, { quiet: true }));
          rules.forEach((r) => (r.includes(" ") ? request(r) : push("autoApprove", r)));
          setBulk(null);
          notify(`Done: ${bulkAccts.length} actions`, rules.length ? "which work you're happy to auto-approve" : bulkAccts.find((x) => x.learns)?.learns);
        }} />

      <ReviewChat open={!!c} onClose={() => setChat(null)} context={c?.name ?? ""} sub={c ? `Tier ${c.tier} · ${c.stage}` : undefined}
        opener={c ? (c.lane === "done" ? `Why did you dismiss ${c.name}?` : c.tips ? `Should I act on ${c.name} yet?` : `Why is ${c.name} in my feed today, and what should I do first?`) : ""}
        onLearn={(q) => c && remember(c.name, "From chat", q)}
        respond={(q) => acctAnswer(c!, q, learned(c!), c?.action && !isDone(c) ? { label: c.action, run: () => act(c) } : undefined)} />
    </div>
  );
}

function NotYet() {
  return (
    <div>
      <h1 className="hero-title">No feed yet.</h1>
      <div className="hero-sub">RevOps hasn&apos;t published the app for this team.</div>
      <div className="hero-actions"><Link className="btn btn-primary" href="/revops">Go to step 1</Link></div>
    </div>
  );
}
