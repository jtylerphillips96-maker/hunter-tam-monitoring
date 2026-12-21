"use client";

import Link from "next/link";
import { useState } from "react";
import { aeBrief, comparison } from "@/data/brief";
import { Badge, ReceiptLine, StrengthBadge, TierBadge } from "@/components/slds";
import { BottomSheet, Block, NextFlow, Row, Toast } from "@/components/ui";
import { useStory } from "@/state/story";

const money = (n: number) => `$${Math.round(n / 1000)}K`;

const tasks = [
  { id: "ap-1", time: "Now", title: "Approve the intro ask to Alex Kim", sub: "Meridian Freight · Slack · 1 approval" },
  { id: "m-1", time: "10:00", title: "Halcyon call: ask Sam to bring in Lena Cho", sub: "Halcyon Health · meeting prep" },
  { id: "m-2", time: "14:00", title: "Corvid intro call: mention Marcus Bell", sub: "Corvid Robotics · meeting prep" },
];

export default function AePage() {
  const { s, push } = useStory();
  const [open, setOpen] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [why, setWhy] = useState(false);
  const [note, setNote] = useState("");
  const notify = (m: string) => { setToast(m); setTimeout(() => setToast(null), 3000); };
  const b = aeBrief;
  const pct = Math.round((b.quota.closed / b.quota.quota) * 100);
  const left = tasks.filter((t) => !s.aeDone.includes(t.id)).length;

  if (!s.published) return <NotYet />;

  const focus = b.focus;
  const larkspur = b.watching[0];
  const acct = focus.find((f) => f.id === open);

  return (
    <div>
      <Toast msg={toast} />
      <div className="hero">
        <div className="slds-text-title_caps">AE · Jordan Lee · {b.date}, 7:30 AM</div>
        <h1>Good morning, Jordan. You&apos;re {pct}% to quota</h1>
        <div className="sub">You&apos;ve closed <b>{money(b.quota.closed)}</b> of your <b>{money(b.quota.quota)}</b> quota · {b.quota.weeksLeft} weeks left</div>
        <div className="hero-stats">
          <div><strong>{left}</strong>tasks today, ~{left + 1} min</div>
          <div><strong>{focus.length + s.promoted.length}</strong>accounts to focus on</div>
          <div><strong>412</strong>watched overnight</div>
          <div><strong>+$360K</strong>could come from today&apos;s accounts</div>
        </div>
        <div className="hunter-prompt"><span>Try &ldquo;Which of my accounts changed this week, and why?&rdquo;</span><span aria-hidden="true">➤</span></div>
      </div>

      <div className="two-col">
        <Block title="Task queue" meta={`${left} left · also in Slack`}>
          {tasks.map((t) => <Row key={t.id} lead={t.time} title={t.title} sub={t.sub} done={s.aeDone.includes(t.id)} onOpen={() => setOpen(t.id)} />)}
        </Block>
        <Block title="Top accounts" meta="Tier 1–2 that passed the act gate">
          {focus.map((f) => (
            <Row key={f.id} title={f.name} sub={f.stage} onOpen={() => setOpen(f.id)}
              right={<>{s.memories.some((mm) => mm.account === f.name) && <span className="memo-dot">🧠 remembered</span>}{s.handoffs.includes(f.id) && <Badge theme="success">With Maya</Badge>}<TierBadge tier={f.tier} />{f.signals.map((sg) => <StrengthBadge key={sg.kind} strength={sg.strength} label={sg.kind} />)}</>} />
          ))}
          <Row title={larkspur.name} sub={s.promoted.includes("larkspur") ? "You promoted this · Hunter is finding contacts" : "Keep watching · not ready yet"} onOpen={() => setOpen("larkspur")}
            right={<><TierBadge tier={larkspur.tier} /><StrengthBadge strength={larkspur.signal.strength} label={larkspur.signal.kind} /></>} />
        </Block>
      </div>
      <NextFlow href="/sdr" label="See what lands in Maya's SDR queue" />

      {/* Task sheets */}
      <BottomSheet open={open === "ap-1"} title="Approve the intro ask to Alex Kim" subtitle="Meridian Freight · Alex is your CSM at Brightline and worked with Priya" onClose={() => setOpen(null)}
        footer={s.aeDone.includes("ap-1") ? <Badge theme="success">Sent</Badge> : <>
          <button className="slds-button slds-button_neutral" onClick={() => notify("Draft opened for editing")}>Edit</button>
          <button className="slds-button slds-button_brand" onClick={() => { push("aeDone", "ap-1"); setOpen(null); notify("Sent to Alex Kim in Slack. The note to Priya waits for the intro."); }}>Send in Slack</button></>}>
        <div><div className="label">Draft</div><div className="passage" style={{ borderLeftColor: "#0176d3" }}>{b.approvals[0].draft}</div></div>
        <div><div className="label">Why now</div>Priya Raman, your champion at Brightline, started at Meridian 22 days ago, and Meridian&apos;s CFO just announced a T&amp;E consolidation.</div>
        <div className="slds-text-body_small slds-text-color_weak">Nothing goes to the customer without your approval. Hunter is holding the CFO until Priya&apos;s intro lands.</div>
      </BottomSheet>

      <BottomSheet open={open === "m-1"} title="10:00 · Halcyon Health · Stage 3 call" subtitle="With Sam Ortiz (champion) · open opp $210K" onClose={() => setOpen(null)}
        footer={<>
          <button className="slds-button slds-button_neutral" onClick={() => { push("aeDone", "m-1"); notify("Talking points added to your meeting prep"); }}>Add to prep</button>
          <button className="slds-button slds-button_brand" disabled={s.handoffs.includes("lena")} onClick={() => { push("handoffs", "lena"); push("aeDone", "m-1"); setOpen(null); notify("Lena Cho handed to Maya (SDR) for after your call"); }}>{s.handoffs.includes("lena") ? "Handed to Maya" : "Hand Lena to my SDR after the call"}</button></>}>
        <div><div className="label">Since your last touch (Dec 4)</div>{b.meetings[0].sinceLastTouch}</div>
        <div><div className="label">Ask in this meeting</div>{b.meetings[0].ask}</div>
        <div><div className="label">Talking points</div><ul className="list-dots"><li>&ldquo;Lena&apos;s team is planning quarterly offsites across 6 offices. Should we bring her in before the security review?&rdquo;</li><li>Booking and expense for group travel in one place</li></ul></div>
      </BottomSheet>

      <BottomSheet open={open === "m-2"} title="14:00 · Corvid Robotics · intro call" subtitle="Booked by Maya (SDR)" onClose={() => setOpen(null)}
        footer={<button className="slds-button slds-button_brand" onClick={() => { push("aeDone", "m-2"); setOpen(null); notify("Added to your meeting prep"); }}>Add to prep</button>}>
        <div><div className="label">Since it was booked</div>{b.meetings[1].sinceLastTouch}</div>
        <div><div className="label">Use it</div>{b.meetings[1].ask} The meeting is booked, so Hunter uses the signal here instead of a cold email before day 14.</div>
      </BottomSheet>

      {/* Account sheets */}
      {acct && (
        <BottomSheet open title={acct.name} subtitle={<><TierBadge tier={acct.tier} /> {acct.stage}</>} onClose={() => { setOpen(null); setNote(""); }}
          footer={<>
            <button className="slds-button slds-button_neutral" onClick={() => notify("Running: 3 more finance contacts (~120 credits, only on a hit)")}>Dig deeper</button>
            <button className="slds-button slds-button_brand" disabled={s.handoffs.includes(acct.id) || acct.id === "meridian"} onClick={() => { push("handoffs", acct.id); notify(`Handed to Maya. It's in her queue now.`); }}>
              {s.handoffs.includes(acct.id) ? "With Maya ✓" : acct.id === "meridian" ? "AE-led (warm intro)" : "Hand to Maya (SDR)"}
            </button></>}>
          <div><div className="label">Why now</div>
            {acct.signals.map((sg) => <div key={sg.kind} className="slds-m-bottom_x-small"><StrengthBadge strength={sg.strength} label={sg.kind} /> {sg.headline}<ReceiptLine receipt={sg.receipt} /></div>)}
          </div>
          {acct.conflict && (
            <details><summary className="slds-text-link">How we checked: {acct.conflict.resolution}</summary>
              <ol className="slds-list_ordered slds-m-top_x-small">{acct.conflict.steps.map((x) => <li key={x}>{x}</li>)}</ol></details>
          )}
          <div className="two-col" style={{ gap: "0.75rem" }}>
            <div><div className="label">Toward quota</div>{acct.quotaImpact}</div>
            <div><div className="label">Done for you · {acct.creditsSpent}</div>{acct.hunterDid.slice(0, 3).join(" · ")}</div>
          </div>
          <Feedback account={acct.name} note={note} setNote={setNote} onDone={(m) => notify(m)} />
        </BottomSheet>
      )}

      <BottomSheet open={open === "larkspur"} title={larkspur.name} subtitle={<><TierBadge tier={larkspur.tier} /> {larkspur.profile} · keep watching</>} onClose={() => { setOpen(null); setWhy(false); }}
        footer={<>
          <button className="slds-button slds-button_neutral" disabled={s.handoffs.includes("larkspur")} onClick={() => { push("handoffs", "larkspur"); notify("Handed to Maya. It's in her queue now."); }}>{s.handoffs.includes("larkspur") ? "With Maya ✓" : "Hand to Maya (SDR)"}</button>
          {s.promoted.includes("larkspur") ? <Badge theme="warning">Promoted</Badge> : <button className="slds-button slds-button_brand" onClick={() => { push("promoted", "larkspur"); setOpen(null); notify("Larkspur promoted. Hunter will learn this pattern is worth your time."); }}>Promote to focus</button>}</>}>
        <div><div className="label">What fired</div><StrengthBadge strength={larkspur.signal.strength} label={larkspur.signal.kind} /> {larkspur.signal.headline}<ReceiptLine receipt={larkspur.signal.receipt} /></div>
        <div><div className="label">Hunter did</div>{larkspur.hunterDid}</div>
        <div><div className="label">What would make it act-now</div><ul className="list-dots">{larkspur.wouldTip.map((t) => <li key={t}>{t}</li>)}</ul></div>
        <div>
          <button className="slds-button" onClick={() => setWhy(!why)}>{why ? "Hide" : "Why Meridian gets action and Larkspur waits"}</button>
          {why && (<>
            <table className="slds-table slds-table_bordered slds-table_cell-buffer compare slds-text-body_small slds-m-top_x-small"><thead><tr className="slds-line-height_reset"><th /><th>Meridian · act</th><th>Larkspur · watch</th></tr></thead>
              <tbody>{comparison.rows.map((r) => <tr key={r.label}><th scope="row"><b>{r.label}</b></th><td>{r.a}</td><td>{r.b}</td></tr>)}</tbody></table>
            <p className="slds-m-top_x-small">{comparison.why}</p></>)}
        </div>
        <Feedback account={larkspur.name} note={note} setNote={setNote} onDone={(m) => notify(m)} />
      </BottomSheet>
    </div>
  );
}

function NotYet() {
  return (
    <div className="hero">
      <h1>No brief yet</h1>
      <div className="sub">RevOps hasn&apos;t published the TAM monitoring app for this team.</div>
      <Link className="slds-button slds-button_brand slds-m-top_medium" href="/revops">Go to step 1: build the app</Link>
    </div>
  );
}

const quick = [
  { kind: "useful", label: "👍 Useful", text: "More signals like this are worth your time" },
  { kind: "notnow", label: "Not now", text: "Snoozed 30 days; timing was off" },
  { kind: "wrong", label: "Wrong person", text: "Role mapping corrected for this signal" },
];

function Feedback({ account, note, setNote, onDone }: { account: string; note: string; setNote: (v: string) => void; onDone: (m: string) => void }) {
  const { s, remember } = useStory();
  const mem = s.memories.filter((m) => m.account === account);
  return (
    <div className="feedback">
      <div className="label">Teach Hunter</div>
      <div className="chips">
        {quick.map((q) => (
          <button key={q.kind} className="chip-btn" onClick={() => { remember(account, q.label, q.text); onDone("Saved to Hunter's memory"); }}>{q.label}</button>
        ))}
      </div>
      <form className="chat-input" style={{ padding: "0.5rem 0 0", border: "none" }} onSubmit={(e) => { e.preventDefault(); if (!note.trim()) return; remember(account, "You said", note.trim()); setNote(""); onDone("Held, and saved to Hunter's memory"); }}>
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Hold on, I know something… e.g. our EMEA team already owns this" aria-label="Tell Hunter something it can't see" />
        <button className="slds-button slds-button_neutral" type="submit">Save</button>
      </form>
      <div className="memory">
        <div className="memory-head">🧠 Hunter remembers · {account}</div>
        {mem.length === 0 ? <div className="slds-text-body_small slds-text-color_weak">Nothing yet. Feedback here changes tomorrow&apos;s ranking and stays on the account record.</div> :
          mem.map((m, i) => <div key={i} className="memory-item"><b>{m.kind}</b> · {m.text}</div>)}
      </div>
    </div>
  );
}
