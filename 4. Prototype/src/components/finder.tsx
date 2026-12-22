"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Acct, Lane } from "@/data/accounts";
import { useStory } from "@/state/story";
import type { Answer } from "./ui";

/* ---------- Page header: greeting left, Connect Slack + Customize top right ---------- */
export function PageTop({ eyebrow, title, sub, editing, onEdit, notify }: { eyebrow: string; title: ReactNode; sub?: ReactNode; editing: boolean; onEdit: () => void; notify: (m: string) => void }) {
  const { s, set } = useStory();
  return (
    <div className="pagetop">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1 className="hero-title hero-md">{title}</h1>
        {sub && <div className="hero-sub">{sub}</div>}
      </div>
      <div className="pagetop-tools">
        {s.slack ? <span className="pill-ok"><span className="dot" style={{ background: "#34c759" }} /> Slack connected</span>
          : <button className="btn btn-sm btn-soft" onClick={() => { set({ slack: true }); notify("Slack connected. Your digest arrives at 7:30 with one-tap approvals."); }}># Connect Slack</button>}
        <button className={`btn btn-sm ${editing ? "btn-dark" : "btn-soft"}`} onClick={onEdit}>{editing ? "Done" : "Customize"}</button>
      </div>
    </div>
  );
}

/* ---------- Finder: one view, agent work and human work kept separate in one flow ---------- */
export type FItem = { id: string; title: string; line: string; sub: string; lane: Lane; who: "Hunter" | "You"; when?: string; chips?: ReactNode; flags?: ReactNode; value?: string; signal?: string; action?: string; onAct?: () => void };
export type View = "list" | "table" | "board";

const LANES: { lane: Lane; title: string; hint: string }[] = [
  { lane: "approve", title: "Hunter prepared", hint: "Needs your approval" },
  { lane: "you", title: "Your moves", hint: "Only you can do these" },
  { lane: "next", title: "Coming next", hint: "Hunter is on it" },
  { lane: "done", title: "Done", hint: "By Hunter and you, today" },
];

export function Finder({ persona, items, onOpen, onBulk, label = "Today" }: { persona: string; items: FItem[]; onOpen: (id: string) => void; onBulk: (ids: string[]) => void; label?: string }) {
  const { s, set } = useStory();
  const view: View = s.views[persona] ?? "list";
  const [sel, setSel] = useState<string[]>([]);
  const [showDone, setShowDone] = useState(false);
  const [tab, setTab] = useState<Lane | "all">("all");
  const can = (i: FItem) => !!i.onAct && (i.lane === "approve" || i.lane === "you");
  const ids = items.filter(can).map((i) => i.id);
  const selected = sel.filter((id) => ids.includes(id));
  const toggle = (id: string) => setSel((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]));
  const setMany = (list: string[], on: boolean) => setSel((x) => (on ? [...new Set([...x, ...list])] : x.filter((y) => !list.includes(y))));
  const count = (l: Lane) => items.filter((i) => i.lane === l).length;
  const allOn = ids.length > 0 && ids.every((id) => selected.includes(id));

  const Check = ({ i }: { i: FItem }) => can(i)
    ? <input type="checkbox" className="fcheck" checked={selected.includes(i.id)} onChange={() => toggle(i.id)} onClick={(e) => e.stopPropagation()} aria-label={`Select ${i.title}`} />
    : <span className="fcheck-sp" />;
  const Cta = ({ i, small }: { i: FItem; small?: boolean }) => i.lane === "done" ? <span className="tag tag-green">Done ✓</span>
    : i.onAct ? <button className={`btn btn-sm ${i.lane === "approve" ? "btn-primary" : "btn-dark"}`} onClick={(e) => { e.stopPropagation(); i.onAct!(); }}>{i.action}</button>
    : <span className="w-meta">{small ? "" : "Nothing to do"}</span>;
  const Who = ({ i }: { i: FItem }) => <span className={`who ${i.who === "Hunter" ? "who-h" : "who-y"}`} title={i.who === "Hunter" ? "Hunter did the work" : "Your move"}>{i.who === "Hunter" ? "H" : "You"}</span>;
  const open = (id: string) => onOpen(id);
  const key = (e: React.KeyboardEvent, id: string) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(id); } };

  return (
    <section className="finder">
      <div className="finder-bar">
        <div className="finder-left">
          <input type="checkbox" className="fcheck" checked={allOn} onChange={(e) => setMany(ids, e.target.checked)} aria-label="Select all" />
          {view === "board" ? <b>{label}</b> : (
            <nav className="ftabs" role="tablist" aria-label="Groups">
              <button role="tab" aria-selected={tab === "all"} className={tab === "all" ? "on" : ""} onClick={() => setTab("all")}>{label} <span className="ftab-n">{items.length}</span></button>
              {LANES.map((g) => count(g.lane) ? <button key={g.lane} role="tab" aria-selected={tab === g.lane} className={`${tab === g.lane ? "on" : ""} ftab-${g.lane}`} onClick={() => { setTab(g.lane); if (g.lane === "done") setShowDone(true); }}>{g.lane === "approve" ? "Needs approval" : g.title} <span className="ftab-n">{count(g.lane)}</span></button> : null)}
            </nav>
          )}
        </div>
        <div className="seg seg-sm" role="tablist" aria-label="View">
          {(["list", "table", "board"] as View[]).map((v) => <button key={v} role="tab" aria-selected={view === v} className={view === v ? "on" : ""} onClick={() => set({ views: { ...s.views, [persona]: v } })}>{v === "list" ? "List" : v === "table" ? "Table" : "Board"}</button>)}
        </div>
      </div>

      {view === "list" && LANES.filter((g) => tab === "all" || tab === g.lane).map((g) => {
        const rows = items.filter((i) => i.lane === g.lane);
        if (!rows.length) return null;
        const gIds = rows.filter(can).map((i) => i.id);
        const collapsed = g.lane === "done" && !showDone;
        return (
          <div key={g.lane} className={`fgroup fgroup-${g.lane}`}>
            <div className="fgroup-head">
              {gIds.length ? <input type="checkbox" className="fcheck" checked={gIds.every((id) => selected.includes(id))} onChange={(e) => setMany(gIds, e.target.checked)} aria-label={`Select all in ${g.title}`} /> : <span className="fcheck-sp" />}
              <span className="fgroup-title">{g.title}</span><span className="w-meta">{g.hint} · {rows.length}</span>
              {g.lane === "done" && <button className="link" style={{ marginLeft: "auto", fontSize: ".8rem" }} onClick={() => setShowDone(!showDone)}>{showDone ? "Hide" : "Show"}</button>}
            </div>
            {!collapsed && rows.map((i) => (
              <div key={i.id} className={`frow ${i.lane === "done" ? "frow-done" : ""}`} role="button" tabIndex={0} onClick={() => open(i.id)} onKeyDown={(e) => key(e, i.id)}>
                <Check i={i} />
                <Who i={i} />
                <div className="frow-main">
                  <div className="frow-title"><b>{i.title}</b><span className="frow-line">{i.line}</span></div>
                  <div className="frow-sub">{i.sub}</div>
                  {(i.chips || i.flags) && <div className="frow-chips">{i.chips}{i.flags}</div>}
                </div>
                {i.value && <div className="frow-value">{i.value}</div>}
                <div className="frow-when">{i.when}</div>
                <div className="frow-cta"><Cta i={i} /></div>
              </div>
            ))}
          </div>
        );
      })}

      {view === "table" && (
        <div className="ftable-wrap">
          <table className="ftable">
            <thead><tr><th style={{ width: 28 }} /><th>Account</th><th>Next step</th><th>Why now</th><th>Signal</th><th>Value</th><th>Owner</th><th>Status</th><th /></tr></thead>
            <tbody>{items.filter((i) => tab === "all" || i.lane === tab).map((i) => (
              <tr key={i.id} onClick={() => open(i.id)} className={i.lane === "done" ? "frow-done" : ""}>
                <td><Check i={i} /></td><td><b>{i.title}</b></td><td>{i.line}</td><td className="muted">{i.sub}</td><td>{i.signal}</td><td>{i.value ?? "—"}</td>
                <td><Who i={i} /></td><td><span className={`tag lane-${i.lane}`}>{LANES.find((l) => l.lane === i.lane)!.hint.replace("By Hunter and you, today", "Done")}</span></td><td><Cta i={i} small /></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}

      {view === "board" && (
        <div className="board">
          {LANES.map((g) => (
            <div key={g.lane} className={`bcol bcol-${g.lane}`}>
              <div className="bcol-head"><span>{g.lane === "approve" ? "Needs approval" : g.title}</span><span className="w-meta">{count(g.lane)}</span></div>
              {items.filter((i) => i.lane === g.lane).map((i) => (
                <div key={i.id} className="bcard" role="button" tabIndex={0} onClick={() => open(i.id)} onKeyDown={(e) => key(e, i.id)}>
                  <div className="bcard-top"><Who i={i} /><Check i={i} /></div>
                  <div className="bcard-title">{i.title}</div>
                  <div className="frow-sub">{i.line}</div>
                  <div className="bcard-foot"><span className="w-meta">{i.when}</span><Cta i={i} small /></div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {selected.length > 0 && (
        <div className="bulkbar" role="region" aria-label="Bulk actions">
          <span><b>{selected.length}</b> selected</span>
          <button className="btn btn-sm btn-primary" onClick={() => { onBulk(selected); setSel([]); }}>Act on {selected.length}</button>
          <button className="link" style={{ color: "#fff", opacity: .8 }} onClick={() => setSel([])}>Clear</button>
        </div>
      )}
    </section>
  );
}

/* ---------- Bulk act → offer auto-approve permissions, inside RevOps' guardrails ---------- */
export type AutoRule = { id: string; label: string; sub: string; locked?: string };
export function BulkDialog({ ids, names, rules, onClose, onConfirm }: { ids: string[] | null; names: string[]; rules: AutoRule[]; onClose: () => void; onConfirm: (rules: string[]) => void }) {
  const { s } = useStory();
  const [pick, setPick] = useState<string[]>([]);
  useEffect(() => {
    if (!ids) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ids, onClose]);
  if (!ids) return null;
  return (
    <>
      <div className="sheet-backdrop" onClick={onClose} />
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="bulk-title">
        <h2 id="bulk-title" className="sheet-title">Act on {ids.length}?</h2>
        <div className="w-meta" style={{ marginTop: 4 }}>{names.join(" · ")}</div>
        <div className="label" style={{ marginTop: "1.1rem" }}>Next time, let Hunter do these without asking</div>
        {rules.map((r) => {
          const on = pick.includes(r.id) || s.autoApprove.includes(r.id);
          return (
            <label key={r.id} className={`auto-row ${r.locked ? "auto-locked" : ""}`}>
              <input type="checkbox" disabled={!!r.locked || s.autoApprove.includes(r.id)} checked={on && !r.locked} onChange={(e) => setPick((p) => (e.target.checked ? [...p, r.id] : p.filter((x) => x !== r.id)))} />
              <span><b>{r.label}</b><span className="w-meta" style={{ display: "block" }}>{r.locked ? `🔒 ${r.locked}` : s.autoApprove.includes(r.id) ? "Already on" : r.sub}</span></span>
            </label>
          );
        })}
        <div className="dialog-foot">
          <button className="btn btn-soft" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => { onConfirm(pick); setPick([]); }}>{pick.length ? `Act on ${ids.length} + save ${pick.length} rule${pick.length > 1 ? "s" : ""}` : `Act on ${ids.length}`}</button>
        </div>
      </div>
    </>
  );
}

/* ---------- Detail container: Notion-style side peek, or a full-width bottom sheet to the top quartile ---------- */
export function Peek({ open, title, sub, onClose, children, footer }: { open: boolean; title: string; sub?: ReactNode; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  const { s, set } = useStory();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  const side = s.peek === "side";
  return (
    <>
      <div className={side ? "peek-scrim" : "sheet-backdrop"} onClick={onClose} />
      <aside className={side ? "peek-side" : "peek-sheet"} role="dialog" aria-modal="true" aria-labelledby="peek-title">
        <header className="peek-head">
          <div style={{ minWidth: 0 }}><h2 id="peek-title" className="sheet-title">{title}</h2>{sub && <div className="w-meta" style={{ marginTop: 3 }}>{sub}</div>}</div>
          <div className="peek-tools">
            <div className="seg seg-sm" aria-label="Open as">
              <button className={side ? "on" : ""} onClick={() => set({ peek: "side" })} title="Side panel">Side</button>
              <button className={!side ? "on" : ""} onClick={() => set({ peek: "sheet" })} title="Bottom sheet">Sheet</button>
            </div>
            <button className="close-x" aria-label="Close" onClick={onClose}>✕</button>
          </div>
        </header>
        <div className="peek-body">{children}</div>
        {footer && <footer className="peek-foot">{footer}</footer>}
      </aside>
    </>
  );
}

/* ---------- Why-now prose with numbered, linked sources ---------- */
export function Prose({ text, sources, id }: { text: string; sources: string[]; id: string }) {
  const parts = text.split(/\[(\d)\]/);
  return (
    <>
      <p className="prose">{parts.map((p, i) => (i % 2 ? <a key={i} href={`#src-${id}-${p}`} className="ref">{p}</a> : <span key={i}>{p}</span>))}</p>
      <ol className="srcs">{sources.map((x, i) => <li key={x} id={`src-${id}-${i + 1}`}><a href="#" onClick={(e) => e.preventDefault()} title="Mock source link">{x} ↗</a></li>)}</ol>
    </>
  );
}

const strengthTag = (s: string) => (s === "Strong" ? "tag tag-green" : s === "Medium" ? "tag tag-amber" : "tag");
export const SignalChips = ({ a }: { a: Acct }) => <>{a.signals.map((g) => <span key={g.kind} className={strengthTag(g.strength)}>{g.kind} · {g.strength}</span>)}<span className="tag">Tier {a.tier}</span></>;

/* ---------- Account detail, in the order reps read it ---------- */
export function AccountBody({ a, notes, extra, teach, notify }: { a: Acct; notes?: { head: string; text: string }[]; extra?: ReactNode; teach?: boolean; notify: (m: string, mem?: string) => void }) {
  return (
    <>
      <div>
        <p className="desc">{a.description}</p>
        <div className="links">
          <a href="#" onClick={(e) => e.preventDefault()} title="Mock link">🌐 Website ↗</a>
          <a href="#" onClick={(e) => e.preventDefault()} title="Mock link">in LinkedIn ↗</a>
          {a.value && <span className="w-meta">{a.value}</span>}
        </div>
      </div>
      <div>
        <div className="label">Why now</div>
        <div className="frow-chips" style={{ marginBottom: ".5rem" }}><SignalChips a={a} /></div>
        <Prose text={a.whyNow} sources={a.sources} id={a.id} />
      </div>
      {notes?.filter((n) => n.text).map((n) => <div key={n.head} className="note"><div className="note-head">{n.head}</div>{n.text}</div>)}
      {a.lane !== "done" && (
        <div>
          <div className="label">{a.action ? "Next step" : "What happens next"}</div>
          <div className="next-step">{a.line}{a.when ? <span className="w-meta"> · {a.when}</span> : null}</div>
          {a.draft && <div className="passage" style={{ marginTop: ".5rem" }}><div className="note-head" style={{ color: "var(--ink-3)" }}>Draft · {a.draft.channel} to {a.draft.to}</div>{a.draft.text}</div>}
        </div>
      )}
      {extra}
      {a.activity.length > 0 && (
        <div>
          <div className="label">Activity with Navan</div>
          <ul className="timeline">{a.activity.map((x) => <li key={x.date + x.text}><span className="tl-date">{x.date}</span><span>{x.text}</span></li>)}</ul>
        </div>
      )}
      <details className="disclose">
        <summary>What Hunter did <span className="w-meta">· {a.hunterDid.length} tasks{a.credits ? ` · ${a.credits}` : ""}</span></summary>
        <ul className="done-list">{a.hunterDid.map((x) => <li key={x}>✓ {x}</li>)}</ul>
        {a.checked && <><div className="label" style={{ marginTop: ".6rem" }}>How Hunter checked</div><ol className="steps">{a.checked.map((x) => <li key={x}>{x}</li>)}</ol></>}
      </details>
      {teach !== false && <Teach account={a.name} notify={notify} />}
    </>
  );
}

const quick = [
  { kind: "Useful", text: "more signals like this are worth your time" },
  { kind: "Not now", text: "timing was off here; snoozed 30 days" },
  { kind: "Wrong person", text: "the role mapping for this signal was wrong" },
];

function Teach({ account, notify }: { account: string; notify: (m: string, mem?: string) => void }) {
  const { remember } = useStory();
  const [note, setNote] = useState("");
  return (
    <details className="disclose">
      <summary>Teach Hunter <span className="w-meta">· optional</span></summary>
      <div className="chips" style={{ marginTop: ".5rem" }}>{quick.map((q) => <button key={q.kind} className="chip-btn" onClick={() => { remember(account, q.kind, q.text); notify("Thanks. Feedback saved.", q.text); }}>{q.kind}</button>)}</div>
      <form className="field" onSubmit={(e) => { e.preventDefault(); if (!note.trim()) return; remember(account, "You said", note.trim()); notify("Held. Hunter won't act on this until you say so.", note.trim()); setNote(""); }}>
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Hold on, I know something…" aria-label="Tell Hunter something it can't see" />
        <button className="btn btn-sm btn-soft" type="submit">Save</button>
      </form>
    </details>
  );
}

/* ---------- Tertiary CTA: hand off to the SDR with a note ---------- */
export function HandOffLink({ id, to = "Maya", notify }: { id: string; to?: string; notify: (m: string, mem?: string) => void }) {
  const { s, set } = useStory();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  if (s.handoffs.includes(id)) return <span className="w-meta">With {to} ✓</span>;
  if (!open) return <button className="link" onClick={() => setOpen(true)}>Hand off to {to}</button>;
  return (
    <form className="field handoff-form" onSubmit={(e) => { e.preventDefault(); set({ handoffs: [...s.handoffs, id], notes: { ...s.notes, [id]: note.trim() } }); setOpen(false); notify(`Handed to ${to}, with your note`, "which accounts you hand to your SDR"); }}>
      <input autoFocus value={note} onChange={(e) => setNote(e.target.value)} placeholder={`Note for ${to}`} aria-label={`Note for ${to}`} />
      <button className="btn btn-sm btn-primary" type="submit">Hand off</button>
    </form>
  );
}

/* ---------- Review with AI: answers built from the account ---------- */
const plain = (t: string) => t.replace(/\s?\[\d\]/g, "");
export function acctAnswer(a: Acct, q: string, learned: string[], act?: { label: string; run: () => void }): Answer {
  const ql = q.toLowerCase();
  const cites = a.sources;
  if (a.tips && (ql.includes("change") || ql.includes("mind"))) return { paras: ["Any one of these moves it into your moves today:"], bullets: a.tips, cites, followups: ["Hand it to Maya to test the need"] };
  if (ql.includes("shorter") && a.draft) return { paras: ["Shorter:", `“${a.draft.text.split(". ")[0]}. Worth a quick look?”`], actions: act ? [act] : [], followups: ["Who else should I loop in?"] };
  if (ql.includes("draft") && a.draft) return { paras: [`Here's the draft to ${a.draft.to}:`, `“${a.draft.text}”`], actions: act ? [act] : [], followups: ["Make it shorter", "Who else should I loop in?"] };
  if (ql.includes("who") || ql.includes("loop")) return { paras: [`Beyond your main contact at ${a.name}, I'd bring in:`], bullets: ["The initiative owner, after the warm path lands", "New hires in the relevant function; a good job for your SDR"], followups: ["Hand part of this to Maya", "Show me the draft"] };
  if (ql.includes("maya") || ql.includes("hand")) return { paras: ["Tap <b>Hand off to Maya</b> at the bottom of the panel and add a note. It lands at the top of Maya's list with your note."] };
  if (ql.includes("activity") || ql.includes("history")) return { paras: [`Here's the recent history between Navan and ${a.name}:`], bullets: a.activity.map((x) => `<b>${x.date}:</b> ${x.text}`), cites: ["CRM activity", "Email + calendar"], followups: ["What should I do first?"] };
  return {
    paras: [
      ...(learned.length ? [`<span class="mem-line">✦ From what you've taught me: ${learned.join("; ")}.</span>`] : []),
      a.action ? `<b>Do first:</b> ${a.line.charAt(0).toLowerCase() + a.line.slice(1)}.` : `<b>Nothing to do today.</b> ${a.line}.`,
      plain(a.whyNow),
      ...(a.compare ? [a.compare] : []),
    ],
    cites,
    actions: act ? [act] : [],
    followups: [a.draft ? "Show me the draft" : "Who else should I loop in?", "Show the activity history", a.tips ? "What would change your mind?" : "Hand part of this to Maya"],
  };
}
