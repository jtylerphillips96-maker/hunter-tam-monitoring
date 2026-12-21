"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useStory } from "@/state/story";

/* ---------- Bottom sheet ---------- */
export function BottomSheet({ open, title, subtitle, onClose, children, footer }: { open: boolean; title: string; subtitle?: ReactNode; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <>
      <div className="sheet-backdrop" onClick={onClose} />
      <section className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
        <div className="sheet-grip" aria-hidden="true" />
        <header className="sheet-head">
          <div>
            <h2 id="sheet-title" className="sheet-title">{title}</h2>
            {subtitle && <div className="w-meta" style={{ marginTop: 4 }}>{subtitle}</div>}
          </div>
          <button className="close-x" aria-label="Close" onClick={onClose}>✕</button>
        </header>
        <div className="sheet-body">{children}</div>
        {footer && <footer className="sheet-foot">{footer}</footer>}
      </section>
    </>
  );
}

/* ---------- Rows ---------- */
export function Row({ lead, title, sub, right, done, onOpen }: { lead?: ReactNode; title: ReactNode; sub?: ReactNode; right?: ReactNode; done?: boolean; onOpen: () => void }) {
  return (
    <button className={`row ${done ? "row-done" : ""}`} onClick={onOpen}>
      {lead !== undefined && <span className="row-lead">{lead}</span>}
      <span className="row-main">
        <span className="row-title">{done && "✓ "}{title}</span>
        {sub && <span className="row-sub">{sub}</span>}
      </span>
      {right && <span className="row-right">{right}</span>}
    </button>
  );
}

export function Toast({ msg }: { msg: string | null }) {
  if (!msg) return null;
  return <div className="hunter-toast" role="status">{msg}</div>;
}

export function useToast() {
  const [msg, setMsg] = useState<string | null>(null);
  const notify = (m: string) => { setMsg(m); setTimeout(() => setMsg(null), 2800); };
  return { msg, notify };
}

/* ---------- Customizable widget home ---------- */
export type WidgetDef = { title: string; meta?: ReactNode; size?: "half" | "full" | "third"; render: () => ReactNode };

export function WidgetHome({ persona, registry, defaults }: { persona: string; registry: Record<string, WidgetDef>; defaults: string[] }) {
  const { s, set } = useStory();
  const [editing, setEditing] = useState(false);
  const [picker, setPicker] = useState(false);
  const layout = (s.layouts[persona] ?? defaults).filter((id) => registry[id]);
  const save = (next: string[]) => set({ layouts: { ...s.layouts, [persona]: next } });
  const move = (i: number, d: number) => { const n = [...layout]; const j = i + d; if (j < 0 || j >= n.length) return; [n[i], n[j]] = [n[j], n[i]]; save(n); };
  const available = Object.keys(registry).filter((id) => !layout.includes(id));

  return (
    <>
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1.5rem" }}>
        <button className={`btn btn-sm ${editing ? "btn-dark" : "btn-soft"}`} onClick={() => { setEditing(!editing); setPicker(false); }}>{editing ? "Done" : "Customize home"}</button>
      </div>
      <div className="widgets" style={{ marginTop: ".75rem" }}>
        {layout.map((id, i) => {
          const w = registry[id];
          const cls = w.size === "full" ? "w w-full" : w.size === "third" ? "w w-third" : "w";
          return (
            <div key={id} className={`${cls} ${editing ? "w-edit" : ""}`}>
              {editing && (
                <div className="w-tools">
                  <button className="w-tool" aria-label={`Move ${w.title} earlier`} onClick={() => move(i, -1)}>↑</button>
                  <button className="w-tool" aria-label={`Move ${w.title} later`} onClick={() => move(i, 1)}>↓</button>
                  <button className="w-tool rm" aria-label={`Remove ${w.title}`} onClick={() => save(layout.filter((x) => x !== id))}>−</button>
                </div>
              )}
              <div className="w-head"><span className="w-title">{w.title}</span>{w.meta && <span className="w-meta">{w.meta}</span>}</div>
              <div style={{ pointerEvents: editing ? "none" : undefined }}>{w.render()}</div>
            </div>
          );
        })}
        {editing && (
          picker ? (
            <div className="w w-full">
              <div className="w-head"><span className="w-title">Add a widget</span><button className="link" onClick={() => setPicker(false)}>Cancel</button></div>
              {available.length === 0 ? <div className="w-meta">Every widget is already on your home.</div> :
                <div className="chips">{available.map((id) => <button key={id} className="chip-btn" onClick={() => { save([...layout, id]); setPicker(false); }}>+ {registry[id].title}</button>)}</div>}
            </div>
          ) : <button className="add-tile" onClick={() => setPicker(true)}>+ Add widget</button>
        )}
      </div>
    </>
  );
}

/* ---------- Review with AI: chat following Claude / ChatGPT conventions ---------- */
export type Answer = { paras: string[]; bullets?: string[]; cites?: string[]; actions?: { label: string; run: () => void }[]; followups?: string[] };
type Turn = { role: "user" | "ai"; text?: string; answer?: Answer };

export function ReviewChat({ open, onClose, context, sub, opener, respond }: { open: boolean; onClose: () => void; context: string; sub?: string; opener: string; respond: (q: string) => Answer }) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [streamLen, setStreamLen] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);

  const ask = (q: string) => {
    setTurns((t) => [...t, { role: "user", text: q }, { role: "ai", answer: respond(q) }]);
    setStreamLen(0);
    setDraft("");
  };

  useEffect(() => {
    if (open && turns.length === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      ask(opener);
    }
    if (!open) { setTurns([]); setStreamLen(0); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const last = turns[turns.length - 1];
  const total = last?.answer ? [...last.answer.paras, ...(last.answer.bullets ?? [])].join(" ").length : 0;
  useEffect(() => {
    if (!last?.answer || streamLen >= total) return;
    const id = setTimeout(() => setStreamLen((n) => Math.min(total, n + 9)), 12);
    return () => clearTimeout(id);
  }, [streamLen, total, last]);
  useEffect(() => { scroller.current?.scrollTo({ top: scroller.current.scrollHeight }); }, [streamLen, turns.length]);

  if (!open) return null;
  const streaming = streamLen < total;

  return (
    <div className="chat-overlay" role="dialog" aria-modal="true" aria-label={`Review ${context} with Hunter`}>
      <div className="chat-top">
        <div className="chat-ctx"><span className="ai-avatar">H</span><div><b>Review with AI</b> · {context}{sub && <div className="w-meta">{sub}</div>}</div></div>
        <button className="close-x" aria-label="Close" onClick={onClose}>✕</button>
      </div>
      <div className="chat-scroll" ref={scroller}>
        <div className="chat-col">
          {turns.map((t, i) => t.role === "user"
            ? <div key={i} className="turn-user">{t.text}</div>
            : <AiTurn key={i} a={t.answer!} limit={i === turns.length - 1 ? streamLen : Infinity} streaming={i === turns.length - 1 && streaming} />)}
          {!streaming && last?.answer?.followups && (
            <div className="followups">{last.answer.followups.map((f) => <button key={f} className="followup" onClick={() => ask(f)}>{f}</button>)}</div>
          )}
        </div>
      </div>
      <div className="composer-wrap">
        <form className="composer" onSubmit={(e) => { e.preventDefault(); if (draft.trim() && !streaming) ask(draft.trim()); }}>
          <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={`Ask anything about ${context}`} aria-label="Message Hunter" />
          <button className="send" type="submit" disabled={!draft.trim() || streaming} aria-label="Send">↑</button>
        </form>
        <div className="composer-note">Hunter cites its sources. Nothing goes to a customer without your approval.</div>
      </div>
    </div>
  );
}

function AiTurn({ a, limit, streaming }: { a: Answer; limit: number; streaming: boolean }) {
  const all = [...a.paras, ...(a.bullets ?? [])];
  const starts = all.reduce<number[]>((acc, t, i) => [...acc, i === 0 ? 0 : acc[i - 1] + all[i - 1].length + 1], []);
  const cuts = all.map((t, i) => (limit - starts[i] >= t.length ? t : t.slice(0, Math.max(0, limit - starts[i]))));
  const paras = cuts.slice(0, a.paras.length);
  const bullets = cuts.slice(a.paras.length);
  const done = !streaming;
  return (
    <div className="turn-ai">
      <span className="ai-avatar">H</span>
      <div className="ai-body">
        {paras.map((p, i) => p && <p key={i} className={streaming && i === paras.length - 1 && !bullets.some(Boolean) ? "caret" : ""} dangerouslySetInnerHTML={{ __html: p }} />)}
        {bullets.some(Boolean) && <ul>{bullets.map((b, i) => b && <li key={i} dangerouslySetInnerHTML={{ __html: b }} />)}</ul>}
        {done && a.cites && <div style={{ marginTop: ".5rem" }}>{a.cites.map((c) => <span key={c} className="cite">↗ {c}</span>)}</div>}
        {done && a.actions && <div className="ai-actions">{a.actions.map((x) => <button key={x.label} className="btn btn-sm btn-primary" onClick={x.run}>{x.label}</button>)}</div>}
      </div>
    </div>
  );
}
