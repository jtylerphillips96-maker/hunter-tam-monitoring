"use client";

import { useEffect, useState, type ReactNode } from "react";
import { rateOf, type Acct, type Lane } from "@/data/accounts";
import { useStory } from "@/state/story";
import { Avatar, Credits, HunterMark, PersonIcon, SlackGlyph } from "./brand";
import type { Answer } from "./ui";

/* ---------- Header: the RevOps home style carried over. Greeting left; Connect Slack + Customize top right ---------- */
export function PageTop({ title, sub, editing, onEdit, notify }: { title: ReactNode; sub?: ReactNode; editing: boolean; onEdit: () => void; notify: (m: string) => void }) {
  const { s, set } = useStory();
  return (
    <div className="pagetop">
      <div className="greet">
        <HunterMark size={40} />
        <div>
          <h1 className="greet-title">{title}</h1>
          {sub && <div className="hero-sub">{sub}</div>}
        </div>
      </div>
      <div className="pagetop-tools">
        {s.slack ? <span className="pill-ok"><SlackGlyph /> Slack connected <span className="dot" style={{ background: "#34c759" }} /></span>
          : <button className="btn btn-sm btn-soft" onClick={() => { set({ slack: true }); notify("Slack connected. Your digest arrives at 7:30 with one-tap approvals."); }}><SlackGlyph /> Connect Slack</button>}
        <button className={`btn btn-sm ${editing ? "btn-dark" : "btn-soft"}`} onClick={onEdit}>{editing ? "Done" : "Customize"}</button>
      </div>
    </div>
  );
}

/* ---------- Finder: a feed ranked by estimated attainment; agent and human work kept apart by tabs ---------- */
export type FItem = { rating?: "High" | "Medium" | "Low"; id: string; title: string; line: string; sub: string; lane: Lane; actor: string; when?: string; chips?: ReactNode; flags?: ReactNode; value?: string; signal?: string; attain?: number; action?: string; onAct?: () => void; contact?: { name: string; title: string } };
export type View = "feed" | "table" | "board";

const LANES: { lane: Lane; title: string; tab: string }[] = [
  { lane: "approve", title: "Hunter prepared", tab: "Needs approval" },
  { lane: "you", title: "Your moves", tab: "Your moves" },
  { lane: "next", title: "Coming next", tab: "Coming next" },
  { lane: "done", title: "Done", tab: "Done" },
];
const laneLabel = (l: Lane) => LANES.find((x) => x.lane === l)!.tab;

export function Finder({ persona, items, onOpen, onBulk, learned = [], label = "All" }: { persona: string; items: FItem[]; onOpen: (id: string, order: string[]) => void; onBulk: (ids: string[]) => void; learned?: string[]; label?: string; unit?: string }) {
  const { s, set } = useStory();
  const raw = s.views[persona] as string | undefined;
  const view: View = raw === "table" || raw === "board" ? raw : "feed";
  const [sel, setSel] = useState<string[]>([]);
  const [tab, setTab] = useState<Lane | "all">("all");
  const can = (i: FItem) => !!i.onAct && (i.lane === "approve" || i.lane === "you");
  const ro = { High: 0, Medium: 1, Low: 2 } as const;
  const rank = (a: FItem, b: FItem) => (a.lane === "done" ? 1 : 0) - (b.lane === "done" ? 1 : 0) || (a.rating ? ro[a.rating] : 3) - (b.rating ? ro[b.rating] : 3) || (b.attain ?? 0) - (a.attain ?? 0);
  const shown = items.filter((i) => (tab === "all" ? true : i.lane === tab)).sort(rank);
  const order = shown.map((i) => i.id);
  const ids = shown.filter(can).map((i) => i.id);
  const selected = sel.filter((id) => ids.includes(id));
  const toggle = (id: string) => setSel((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]));
  const count = (l: Lane) => items.filter((i) => i.lane === l).length;
  const allOn = ids.length > 0 && ids.every((id) => selected.includes(id));
  const open = (id: string) => onOpen(id, view === "board" ? [...items].sort(rank).map((i) => i.id) : order);
  const key = (e: React.KeyboardEvent, id: string) => { if (e.key === "Enter") { e.preventDefault(); open(id); } };

  const Check = ({ i }: { i: FItem }) => can(i)
    ? <input type="checkbox" className="fcheck" checked={selected.includes(i.id)} onChange={() => toggle(i.id)} onClick={(e) => e.stopPropagation()} aria-label={`Select ${i.title}`} />
    : <span className="fcheck-sp" />;
  const Cta = ({ i }: { i: FItem }) => i.lane === "done" ? <span className="tag tag-green">Done ✓</span>
    : i.onAct ? <button className={`btn btn-sm ${i.lane === "approve" ? "btn-primary" : "btn-dark"}`} onClick={(e) => { e.stopPropagation(); i.onAct!(); }}>{i.action}</button>
    : <span className="w-meta">{i.when}</span>;
  const Attain = ({ i }: { i: FItem }) => i.rating ? <div className="attain"><Impact level={i.rating} value={i.value} why={i.signal} /></div> : null;

  return (
    <section className="finder">
      <div className="finder-bar">
        <nav className="tabs" role="tablist" aria-label="Groups">
          <button role="tab" aria-selected={tab === "all"} className={tab === "all" ? "on" : ""} onClick={() => setTab("all")}>{label}<span className="tab-n">{items.length}</span></button>
          {LANES.map((g) => <button key={g.lane} role="tab" aria-selected={tab === g.lane} className={`${tab === g.lane ? "on" : ""} tab-${g.lane}`} onClick={() => setTab(g.lane)}>{g.tab}<span className="tab-n">{count(g.lane)}</span></button>)}
        </nav>
        <div className="finder-tools">
          {ids.length > 0 && view !== "board" && <label className="selall"><input type="checkbox" className="fcheck" checked={allOn} onChange={(e) => setSel(e.target.checked ? ids : [])} /> Select all</label>}
          <div className="seg seg-sm" role="tablist" aria-label="View">
            {(["feed", "table", "board"] as View[]).map((v) => <button key={v} role="tab" aria-selected={view === v} className={view === v ? "on" : ""} onClick={() => set({ views: { ...s.views, [persona]: v } })}>{v === "feed" ? "Feed" : v === "table" ? "Table" : "Board"}</button>)}
          </div>
        </div>
      </div>

      {view === "feed" && (
        <div className="feed">
          {tab === "done" && learned.length > 0 && (
            <div className="learned">
              <div className="learned-head"><HunterMark size={22} /> What Hunter learned today</div>
              <ul>{learned.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          )}
          {shown.length === 0 && <div className="empty">Nothing here. Nice work.</div>}
          {shown.map((i, n) => (
            <article key={i.id} className={`card ${i.lane === "done" ? "card-done" : ""}`} role="button" tabIndex={0} onClick={() => open(i.id)} onKeyDown={(e) => key(e, i.id)}>
              <Check i={i} />
              <span className="card-rank">{i.lane === "done" ? "" : n + 1}</span>
              <Avatar who={i.actor} size={36} />
              <div className="card-main">
                <div className="card-top"><b className="card-name">{i.title}</b>{tab === "all" && <span className={`lane lane-${i.lane}`}>{laneLabel(i.lane)}</span>}{i.when && <span className="w-meta">· {i.when}</span>}</div>
                <div className="card-line">{i.line}</div>
                <div className="card-sub">{i.sub}</div>
                {i.contact && <div className="card-contact"><span className="cc-av">{i.contact.name.split(" ").map((w) => w[0]).join("")}</span><b>{i.contact.name}</b><span className="w-meta">{i.contact.title}</span><span className="cc-ok" title="Verified contact">✓</span></div>}
                {(i.chips || i.flags) && <div className="frow-chips">{i.chips}{i.flags}</div>}
              </div>
              <Attain i={i} />
              <div className="card-cta"><Cta i={i} /></div>
            </article>
          ))}
        </div>
      )}

      {view === "table" && (
        <div className="ftable-wrap">
          <table className="ftable">
            <thead><tr><th style={{ width: 28 }} /><th>Account</th><th>Next step</th><th>Why now</th><th>Signal</th><th>Impact</th><th>Owner</th><th>Status</th><th /></tr></thead>
            <tbody>{shown.map((i) => (
              <tr key={i.id} onClick={() => open(i.id)} className={i.lane === "done" ? "frow-done" : ""}>
                <td><Check i={i} /></td><td><b>{i.title}</b></td><td>{i.line}</td><td className="muted">{i.sub}</td><td>{i.signal}</td><td>{i.rating ? <Impact level={i.rating} value={i.value} why={i.signal} /> : "—"}</td>
                <td><Avatar who={i.actor} size={24} /></td><td><span className={`lane lane-${i.lane}`}>{laneLabel(i.lane)}</span></td><td><Cta i={i} /></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}

      {view === "board" && (
        <div className="board">
          {LANES.map((g) => (
            <div key={g.lane} className={`bcol bcol-${g.lane}`}>
              <div className="bcol-head"><span>{g.tab}</span><span className="w-meta">{count(g.lane)}</span></div>
              {items.filter((i) => i.lane === g.lane).sort(rank).map((i) => (
                <div key={i.id} className="bcard" role="button" tabIndex={0} onClick={() => open(i.id)} onKeyDown={(e) => key(e, i.id)}>
                  <div className="bcard-top"><Avatar who={i.actor} size={24} />{i.rating ? <Impact level={i.rating} value={i.value} why={i.signal} /> : null}</div>
                  <div className="bcard-title">{i.title}</div>
                  <div className="frow-sub">{i.line}</div>
                  <div className="bcard-foot"><span className="w-meta">{i.when}</span><Cta i={i} /></div>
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

/* ---------- Rating: the signal model says High (act now), Medium (act soon) or Low (watch). No number, ever. ---------- */
const act = { High: "act now", Medium: "act soon", Low: "watch" } as const;
export function Impact({ level, value, why }: { level: "High" | "Medium" | "Low"; value?: string; why?: string }) {
  return (
    <span className={`impact impact-${level.toLowerCase()}`} tabIndex={0} onClick={(e) => e.stopPropagation()}>
      <span className="impact-bars" aria-hidden="true"><i /><i /><i /></span>{level} · {act[level]}
      <span className="impact-pop" role="tooltip">
        <b>{level}: {act[level]}</b>
        {why && <span>Driven by: {why}.</span>}
        {value && <span>Deal value: {value}.</span>}
        <span className="w-meta">Rated by a model trained on your wins and retrained monthly.</span>
      </span>
    </span>
  );
}

/* ---------- Bulk act → offer auto-approve permissions, inside RevOps' guardrails ---------- */
export type AutoRule = { id: string; label: string; sub: string; locked?: string; request?: boolean };
export function BulkDialog({ ids, names, rules, onClose, onConfirm }: { ids: string[] | null; names: string[]; rules: AutoRule[]; onClose: () => void; onConfirm: (rules: string[]) => void }) {
  const { s } = useStory();
  const [pick, setPick] = useState<string[]>([]);
  useEsc(!!ids, onClose);
  if (!ids) return null;
  return (
    <>
      <div className="sheet-backdrop" onClick={onClose} />
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="bulk-title">
        <h2 id="bulk-title" className="sheet-title">Act on {ids.length}?</h2>
        <div className="w-meta" style={{ marginTop: 4 }}>{names.join(" · ")}</div>
        <div className="label" style={{ marginTop: "1.1rem" }}>Next time, let Hunter do these without asking</div>
        {rules.map((r) => {
          const req = s.autoRequests.find((x) => x.type === r.id);
          const on = pick.includes(r.id) || s.autoApprove.includes(r.id) || req?.status === "pending";
          return (
            <label key={r.id} className={`auto-row ${r.locked ? "auto-locked" : ""}`}>
              <input type="checkbox" disabled={!!r.locked || s.autoApprove.includes(r.id) || req?.status === "pending"} checked={on && !r.locked} onChange={(e) => setPick((p) => (e.target.checked ? [...p, r.id] : p.filter((x) => x !== r.id)))} />
              <span><b>{r.label}</b><span className="w-meta" style={{ display: "block" }}>{r.locked ? `🔒 ${r.locked}` : s.autoApprove.includes(r.id) ? "Already on" : req?.status === "pending" ? "Pending RevOps" : r.request ? `${r.sub} · RevOps approves first` : r.sub}</span></span>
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

/* ---------- After approving one item: offer to auto-approve that type of action ---------- */
export function AutoAsk({ type, onYes, onNo, onNever }: { type: string | null; onYes: () => void; onNo: () => void; onNever?: () => void }) {
  useEsc(!!type, onNo);
  if (!type) return null;
  return (
    <>
      <div className="sheet-backdrop" style={{ zIndex: 105 }} onClick={onNo} />
      <div className="dialog" style={{ zIndex: 115 }} role="dialog" aria-modal="true" aria-labelledby="auto-title">
        <HunterMark size={34} />
        <h2 id="auto-title" className="sheet-title" style={{ marginTop: ".6rem" }}>Auto-approve these next time?</h2>
        <p className="stat-sub">You&apos;ve approved several of these. Hunter would send <b>{type}</b> without asking. Because AI would message customers for you, <b>RevOps approves this first</b>. Until then, Hunter keeps asking.</p>
        <div className="dialog-foot">{onNever && <button className="link" style={{ marginRight: "auto" }} onClick={onNever}>Don&apos;t show again</button>}<button className="btn btn-soft" onClick={onNo}>Keep asking me</button><button className="btn btn-primary" onClick={onYes}>Request from RevOps</button></div>
      </div>
    </>
  );
}

function useEsc(open: boolean, fn: () => void) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && fn();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, fn]);
}

/* ---------- Sheet: full width to the top quartile; cycle through the feed with ‹ › or ← → ---------- */
export function Peek({ open, title, sub, onClose, children, footer, pos, onPrev, onNext }: { open: boolean; title: string; sub?: ReactNode; onClose: () => void; children: ReactNode; footer?: ReactNode; pos?: string; onPrev?: () => void; onNext?: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.tagName === "INPUT" || (e.target as HTMLElement)?.tagName === "TEXTAREA";
      if (e.key === "Escape") onClose();
      if (!typing && e.key === "ArrowLeft") onPrev?.();
      if (!typing && e.key === "ArrowRight") onNext?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, onPrev, onNext]);
  if (!open) return null;
  return (
    <>
      <div className="sheet-backdrop" onClick={onClose} />
      <aside className="peek-sheet" role="dialog" aria-modal="true" aria-labelledby="peek-title">
        <div className="sheet-grip" aria-hidden="true" />
        <header className="peek-head">
          <div style={{ minWidth: 0 }}><h2 id="peek-title" className="sheet-title">{title}</h2>{sub && <div className="w-meta" style={{ marginTop: 3 }}>{sub}</div>}</div>
          <div className="peek-tools">
            {pos && <div className="cycler"><button className="cyc" aria-label="Previous" onClick={onPrev} disabled={!onPrev}>‹</button><span className="w-meta">{pos}</span><button className="cyc" aria-label="Next" onClick={onNext} disabled={!onNext}>›</button></div>}
            <button className="close-x" aria-label="Close" onClick={onClose}>✕</button>
          </div>
        </header>
        <div className="peek-body" key={title}>{children}</div>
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

export const SignalChips = ({ a }: { a: Acct }) => <>{a.signals.map((g) => <span key={g.kind} className="tag tag-signal">{g.kind}</span>)}{a.pilot && <span className="tag tag-violet">Preview signal</span>}{a.strategy && <span className="tag tag-strategy">🎯 {a.strategy.suggested ? "From account strategy" : "Fits account strategy"}</span>}<span className="tag">Tier {a.tier}</span></>;

/* ---------- Account detail: description → links → activity → why now → next step (the person, then the action) ---------- */
export function AccountBody({ a, notes, extra, teach, notify, onAsset }: { a: Acct; notes?: { head: string; text: string }[]; extra?: ReactNode; teach?: boolean; notify: (m: string, mem?: string) => void; onAsset?: () => void }) {
  return (
    <div className="detail">
      <section>
        <p className="desc">{a.description}</p>
        <div className="links">
          <a href="#" onClick={(e) => e.preventDefault()} title="Mock link">🌐 Website ↗</a>
          <a href="#" onClick={(e) => e.preventDefault()} title="Mock link">in LinkedIn ↗</a>
          {a.value && <span className="w-meta">{a.value}</span>}
          <Impact level={rateOf(a)} value={a.value} why={a.signals.map((g) => g.kind).join(", ")} />
        </div>
      </section>
      {notes?.filter((n) => n.text).map((n) => <div key={n.head} className="note"><div className="note-head">{n.head}</div>{n.text}</div>)}
      {a.activity.length > 0 && (
        <section>
          <div className="label">Activity history with Navan</div>
          <ul className="timeline">{a.activity.map((x) => <li key={x.date + x.text}><span className="tl-date">{x.date}</span><span>{x.text}</span></li>)}</ul>
        </section>
      )}
      <section>
        <div className="label">Why now</div>
        <div className="frow-chips" style={{ marginBottom: ".5rem" }}><SignalChips a={a} /></div>
        <Prose text={a.whyNow} sources={a.sources} id={a.id} />
      </section>
      {a.strategy && (
        <section className="strategy">
          <div className="label">🎯 {a.strategy.suggested ? "Suggested by the account strategy" : "Fits the account strategy"}</div>
          <div className="strategy-goal">{a.strategy.goal}</div>
          <div className="strategy-fit">{a.strategy.fit}</div>
        </section>
      )}
      {a.lane !== "done" && (
        <section className="nextstep">
          <div className="label">{a.action ? "Next step" : "What happens next"}</div>
          {a.contact && (
            <div className="next-contact">
              <PersonIcon size={44} />
              <div className="nc-who">
                <div className="nc-top"><b>{a.contact.name}</b><a className="li" href="#" onClick={(e) => e.preventDefault()} title="Mock link"><b>in</b>LinkedIn profile ↗</a></div>
                <div className="w-meta">{a.contact.title}</div>
                {a.contact.resp && <div className="resp"><b>Role at {a.name.split(" ")[0]}:</b> {a.contact.resp}</div>}
                <span className="verified" style={{ marginTop: ".4rem", display: "inline-block" }}>✓ {a.contact.how}</span>
              </div>
            </div>
          )}
          <div className="nba"><span className="label">{a.action ? "Next best action" : "Then"}</span></div>
          <div className="next-step">{a.line}{a.when ? <span className="w-meta"> · {a.when}</span> : null}</div>
          {a.draft && <div className="passage" style={{ marginTop: ".6rem" }}><div className="note-head" style={{ color: "var(--ink-3)" }}>Draft · {a.draft.channel} to {a.draft.to}</div>{a.draft.text}
            {a.asset && <button className="asset-chip" onClick={onAsset}><span className="asset-ic">📄</span><span><b>{a.asset.title}</b><span className="w-meta"> · {a.asset.pages}-page proposal · built by Hunter</span></span><span className="link">View</span></button>}
          </div>}
          {teach !== false && <InlineTeach account={a.name} notify={notify} />}
        </section>
      )}
      {extra}
      <details className="disclose">
        <summary>What Hunter did <span className="w-meta">· {a.hunterDid.length} tasks</span>{a.credits ? <> <Credits>{a.credits}</Credits></> : null}</summary>
        <ul className="done-list">{a.hunterDid.map((x) => <li key={x}>✓ {x}</li>)}</ul>
        {a.checked && <><div className="label" style={{ marginTop: ".6rem" }}>How Hunter checked</div><ol className="steps">{a.checked.map((x) => <li key={x}>{x}</li>)}</ol></>}
      </details>
    </div>
  );
}

const quick = [
  { kind: "Useful", text: "more signals like this are worth your time" },
  { kind: "Not now", text: "timing was off here; snoozed 30 days" },
  { kind: "Wrong person", text: "the role mapping for this signal was wrong" },
];

/** Teaching sits in the flow, right under the next step: one row, no drop-down. */
function InlineTeach({ account, notify }: { account: string; notify: (m: string, mem?: string) => void }) {
  const { remember } = useStory();
  const [note, setNote] = useState("");
  const [done, setDone] = useState<string | null>(null);
  return (
    <div className="teach">
      <span className="w-meta">Was this right?</span>
      {quick.map((q) => <button key={q.kind} className={`chip-btn chip-sm ${done === q.kind ? "chip-on" : ""}`} onClick={() => { remember(account, q.kind, q.text); setDone(q.kind); notify("Thanks. Feedback saved.", q.text); }}>{q.kind}</button>)}
      <form className="teach-field" onSubmit={(e) => { e.preventDefault(); if (!note.trim()) return; remember(account, "You said", note.trim()); notify("Held. Hunter won't act on this until you say so.", note.trim()); setNote(""); }}>
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Tell Hunter something it can't see…" aria-label="Tell Hunter something it can't see" />
      </form>
    </div>
  );
}

/* ---------- Asset viewer: see what Hunter built before it's sent ---------- */
export function AssetViewer({ a, onClose, onSend }: { a: Acct | null; onClose: () => void; onSend?: () => void }) {
  useEsc(!!a, onClose);
  if (!a?.asset) return null;
  return (
    <>
      <div className="sheet-backdrop" style={{ zIndex: 105 }} onClick={onClose} />
      <div className="asset-view" role="dialog" aria-modal="true" aria-labelledby="asset-title">
        <div className="asset-bar"><span className="w-meta">Built by Hunter · draft · {a.asset.pages} pages</span><button className="close-x" aria-label="Close" onClick={onClose}>✕</button></div>
        <div className="asset-page">
          <div className="eyebrow">Navan × {a.name.split(" ")[0]}</div>
          <h2 id="asset-title" className="asset-title">{a.asset.title}</h2>
          {a.asset.sections.map((x) => <div key={x.h} className="asset-sec"><h3>{x.h}</h3><p>{x.p}</p></div>)}
          <div className="w-meta" style={{ marginTop: "1rem" }}>Sources: {a.sources.join(" · ")}</div>
        </div>
        <div className="dialog-foot"><button className="btn btn-soft" onClick={onClose}>Edit later</button>{onSend && <button className="btn btn-primary" onClick={onSend}>Send with the follow-up</button>}</div>
      </div>
    </>
  );
}

/* ---------- Tertiary CTA: hand off to the SDR. The note pops up above the link, then submits ---------- */
export function HandOffLink({ id, to = "Maya", notify }: { id: string; to?: string; notify: (m: string, mem?: string) => void }) {
  const { s, set } = useStory();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  if (s.handoffs.includes(id)) return <span className="w-meta">With {to} ✓</span>;
  return (
    <span className="handoff">
      <button className="link" onClick={() => setOpen(!open)} aria-expanded={open}>Hand off to {to}</button>
      {open && (
        <form className="popover" onSubmit={(e) => { e.preventDefault(); set({ handoffs: [...s.handoffs, id], notes: { ...s.notes, [id]: note.trim() } }); setOpen(false); notify(`Handed to ${to}, with your note`, "which accounts you hand to your SDR"); }}>
          <div className="label">Note for {to}</div>
          <textarea autoFocus rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Reach the new hires after my call" aria-label={`Note for ${to}`} />
          <div className="pop-foot"><button type="button" className="btn btn-sm btn-soft" onClick={() => setOpen(false)}>Cancel</button><button className="btn btn-sm btn-primary" type="submit">Hand off</button></div>
        </form>
      )}
    </span>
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
  if (ql.includes("who") || ql.includes("loop")) return { paras: [`Beyond ${a.contact?.name ?? "your main contact"} at ${a.name}, I'd bring in:`], bullets: ["The initiative owner, after the warm path lands", "New hires in the relevant function; a good job for your SDR"], followups: ["Hand part of this to Maya", "Show me the draft"] };
  if (ql.includes("maya") || ql.includes("hand")) return { paras: ["Tap <b>Hand off to Maya</b> at the bottom of the sheet and add a note. It lands at the top of Maya's feed with your note."] };
  if (ql.includes("activity") || ql.includes("history")) return { paras: [`Here's the recent history between Navan and ${a.name}:`], bullets: a.activity.map((x) => `<b>${x.date}:</b> ${x.text}`), cites: ["CRM activity", "Email + calendar"], followups: ["What should I do first?"] };
  if (!/^(why|should|help|how|walk|what)/.test(ql) && !ql.includes("first") && !ql.includes("compare")) return { paras: [`Got it. I saved that to my memory for <b>${a.name}</b> and will use it next time I rank or draft for this account.`], followups: ["What should I do first?", "Show me the draft"] };
  return {
    paras: [
      ...(learned.length ? [`<span class="mem-line">✦ From what you've taught me: ${learned.join("; ")}.</span>`] : []),
      a.action ? `<b>Do first:</b> ${a.line.charAt(0).toLowerCase() + a.line.slice(1)}.` : `<b>Nothing to do today.</b> ${a.line}.`,
      plain(a.whyNow),
      ...(a.contact ? [`<b>Contact:</b> ${a.contact.name}, ${a.contact.title} (${a.contact.how.toLowerCase()}).`] : []),
      ...(a.compare ? [a.compare] : []),
    ],
    cites,
    actions: act ? [act] : [],
    followups: [a.draft ? "Show me the draft" : "Who else should I loop in?", "Show the activity history", a.tips ? "What would change your mind?" : "Hand part of this to Maya"],
  };
}

/* ---------- Call from Hunter: dial, follow the opener, take notes, pick an outcome; it logs itself ---------- */
const outcomes = ["Meeting booked", "Connected, follow up", "Voicemail", "No answer"];
export function CallSheet({ a, onClose, onLogged }: { a: Acct | null; onClose: () => void; onLogged: (outcome: string, notes: string) => void }) {
  const [phase, setPhase] = useState<"ringing" | "live" | "ended">("ringing");
  const [sec, setSec] = useState(0);
  const [muted, setMuted] = useState(false);
  const [notes, setNotes] = useState("");
  const [out, setOut] = useState<string | null>(null);
  useEsc(!!a, onClose);
  useEffect(() => {
    if (!a) return;
    const t = setTimeout(() => setPhase((p) => (p === "ringing" ? "live" : p)), 1600);
    return () => clearTimeout(t);
  }, [a]);
  useEffect(() => {
    if (phase !== "live") return;
    const id = setInterval(() => setSec((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, [phase]);
  if (!a?.contact) return null;
  const mm = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
  return (
    <>
      <div className="sheet-backdrop" style={{ zIndex: 105 }} onClick={onClose} />
      <div className="callsheet" role="dialog" aria-modal="true" aria-labelledby="call-title">
        <div className="call-top">
          <span className="call-av">{a.contact.name.split(" ").map((w) => w[0]).join("")}</span>
          <div style={{ flex: 1 }}>
            <h2 id="call-title" className="sheet-title" style={{ fontSize: "1.2rem" }}>{a.contact.name}</h2>
            <div className="w-meta">{a.contact.title} · {a.name} · {a.contact.phone}</div>
          </div>
          <div className={`call-state call-${phase}`}>{phase === "ringing" ? "Calling…" : phase === "live" ? `● ${mm}` : `Ended · ${mm}`}</div>
        </div>
        <div className="call-body">
          <div className="call-script">
            <div className="label">Hunter&apos;s opener</div>
            <p>“Hi {a.contact.name.split(" ")[0]}, it&apos;s Maya from Navan. I noticed {(() => { const t = a.whyNow.replace(/\s?\[\d\]/g, "").split(". ")[0]; return t.charAt(0).toLowerCase() + t.slice(1); })()}. Is getting a handle on T&amp;E on your list this quarter?”</p>
            <div className="label" style={{ marginTop: ".6rem" }}>If they push back</div>
            <p>“Totally fair. Can I send a 1-page benchmark and check back after the new year?”</p>
          </div>
          <div>
            <div className="label">Notes</div>
            <textarea className="call-notes" rows={5} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="What did you learn? Hunter saves it to the account and its memory." />
            {phase === "ended" && <>
              <div className="label" style={{ marginTop: ".6rem" }}>Outcome</div>
              <div className="chips">{outcomes.map((o) => <button key={o} className={`chip-btn chip-sm ${out === o ? "chip-on" : ""}`} onClick={() => setOut(o)}>{o}</button>)}</div>
            </>}
          </div>
        </div>
        <div className="call-foot">
          {phase !== "ended" ? <>
            <button className={`call-btn ${muted ? "on" : ""}`} onClick={() => setMuted(!muted)} disabled={phase !== "live"}>{muted ? "Unmute" : "Mute"}</button>
            <button className="call-btn" disabled={phase !== "live"}>Keypad</button>
            <button className="call-end" onClick={() => setPhase("ended")}>End call</button>
          </> : <>
            <span className="w-meta" style={{ flex: 1 }}>Logs to Salesforce with the recording link and your notes.</span>
            <button className="btn btn-primary" disabled={!out} onClick={() => { onLogged(out!, notes.trim()); setPhase("ringing"); setSec(0); setNotes(""); setOut(null); }}>Log and next</button>
          </>}
        </div>
      </div>
    </>
  );
}
