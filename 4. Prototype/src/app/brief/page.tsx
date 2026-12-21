"use client";

import { useState } from "react";
import { aeBrief, comparison } from "@/data/brief";
import type { FocusAccount } from "@/data/types";
import { Badge, Card, Icon, Modal, PersonaBar, ReceiptLine, StrengthBadge, TierBadge, Toast } from "@/components/slds";

const money = (n: number) => `$${Math.round(n / 1000)}K`;

type Move = { id: string; time: string; account: string; title: string; text: string; detail: string; kind: "approve" | "meeting" };

const moves: Move[] = [
  { id: "ap-1", time: "Now", account: "Meridian Freight", title: "Approve the intro ask to Alex Kim", text: "Approve the Slack intro ask to Alex Kim (your CSM who knows Priya)", detail: aeBrief.approvals[0].draft, kind: "approve" },
  { id: "m-1", time: "10:00", account: "Halcyon Health", title: "Halcyon call: ask Sam to bring in Lena Cho", text: "On the Stage 3 call, ask Sam to bring in Lena Cho, the new Head of Workplace", detail: aeBrief.meetings[0].sinceLastTouch, kind: "meeting" },
  { id: "m-2", time: "14:00", account: "Corvid Robotics", title: "Corvid intro call: mention Marcus Bell", text: "On the intro call, mention Marcus Bell, your former champion who just joined", detail: aeBrief.meetings[1].sinceLastTouch, kind: "meeting" },
];

export default function BriefPage() {
  const b = aeBrief;
  const [done, setDone] = useState<string[]>([]);
  const [open, setOpen] = useState<string>("meridian");
  const [held, setHeld] = useState<Record<string, string>>({});
  const [hidden, setHidden] = useState<string[]>([]);
  const [promoted, setPromoted] = useState(false);
  const [whyOpen, setWhyOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [holdFor, setHoldFor] = useState<string | null>(null);
  const [holdText, setHoldText] = useState("");
  const [source, setSource] = useState<{ title: string; body: string } | null>(null);

  const notify = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 3500);
  };
  const left = moves.filter((m) => !done.includes(m.id));
  const accounts = b.focus.filter((f) => !hidden.includes(f.id));
  const pct = Math.round((b.quota.closed / b.quota.quota) * 100);

  return (
    <div style={{ maxWidth: 880, margin: "0 auto" }}>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      <PersonaBar name="Jordan Lee" role="Account Executive · mid-market" needs="Reads this between calls. Wants today's moves first, details only on demand." />

      <div className="slds-box slds-theme_default hunter-hero slds-m-bottom_medium">
        <h1>Good morning, Jordan. You&apos;re {pct}% to quota</h1>
        <div className="sub">You&apos;ve closed <b>{money(b.quota.closed)}</b> of your <b>{money(b.quota.quota)}</b> quota · {b.quota.weeksLeft} weeks left · Hunter watched 412 accounts overnight</div>
        <div className="hunter-prompt"><span>Try &ldquo;Which of my accounts changed this week, and why?&rdquo;</span><span aria-hidden="true">➤</span></div>
        <div className="slds-text-heading_small slds-m-top_large"><strong>Your path to quota</strong> <span className="slds-text-color_weak slds-text-body_small slds-m-left_small">{b.date} · {left.length} moves · about {left.length + 1} minutes</span></div>
        {left.length === 0 && <p className="slds-text-color_weak slds-m-top_small">All done. Hunter will queue the note to Priya once Alex makes the intro.</p>}
        {left.map((m) => (
          <div key={m.id} className="path-card">
            <div className="move-time">{m.time}</div>
            <div style={{ flex: 1 }}>
              <div className="title">{m.title}</div>
              <div className="slds-text-body_small slds-m-top_xx-small">{m.kind === "approve" ? `Draft: "${m.detail}"` : m.detail}</div>
              <div className="slds-m-top_x-small">
                <span className="chip" style={{ ["--chip" as string]: "#0176d3" }}>{m.account}</span>
                <span className="chip" style={{ ["--chip" as string]: m.kind === "approve" ? "#a96404" : "#2e844a" }}>{m.kind === "approve" ? "1 approval · Slack" : "Meeting prep"}</span>
              </div>
            </div>
            <div>
              {m.kind === "approve" ? (
                <div className="slds-button-group" role="group">
                  <button className="slds-button slds-button_brand" onClick={() => { setDone([...done, m.id]); notify("Sent to Alex Kim in Slack"); }}>Send</button>
                  <button className="slds-button slds-button_neutral" onClick={() => notify("Draft opened for editing")}>Edit</button>
                </div>
              ) : (
                <button className="slds-button slds-button_neutral" onClick={() => { setDone([...done, m.id]); notify("Added to your meeting prep"); }}>Add to prep</button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="slds-m-top_medium">
        <Card title="Accounts to focus on" icon="opportunity">
          {accounts.map((f) => (
            <AccountRow key={f.id} f={f} open={open === f.id} heldNote={held[f.id]}
              onToggle={() => setOpen(open === f.id ? "" : f.id)}
              onHold={() => { setHoldFor(f.id); setHoldText(""); }}
              onHide={(msg) => { setHidden([...hidden, f.id]); notify(msg); }}
              onView={(title, body) => setSource({ title, body })}
              onDig={() => notify("Running: 3 more finance contacts (~120 credits, charged only on a hit). Results in tomorrow's brief.")}
              onUndo={() => notify(`Undo for ${f.name}: Hunter will list each action so you can reverse it.`)} />
          ))}
          {promoted && (
            <div className="acct-row slds-p-vertical_small">
              <strong>Larkspur Logistics</strong> <TierBadge tier={2} /> <Badge theme="warning">You promoted this</Badge>
              <div className="slds-text-body_small slds-m-top_xx-small">Hunter will find contacts and draft a first touch, and learn that this pattern is worth your time.</div>
            </div>
          )}
        </Card>
      </div>

      {!promoted && (
        <div className="slds-m-top_medium">
          <Card title="Keep watching" icon="hierarchy">
            {b.watching.map((w) => (
              <div key={w.id}>
                <div><strong>{w.name}</strong> <TierBadge tier={w.tier} /> <StrengthBadge strength={w.signal.strength} /> <span className="slds-text-body_small">{w.signal.headline}</span></div>
                <div className="slds-m-top_x-small">
                  <button className="slds-button" onClick={() => setWhyOpen(!whyOpen)}>{whyOpen ? "Hide" : "Why not today?"}</button>
                  <button className="slds-button slds-button_neutral slds-m-left_small" onClick={() => { setPromoted(true); notify("Larkspur moved to your focus list"); }}>Promote</button>
                </div>
                {whyOpen && (
                  <div className="slds-box slds-box_x-small slds-theme_shade slds-m-top_x-small">
                    <table className="slds-table slds-table_cell-buffer compare slds-text-body_small slds-no-row-hover" style={{ background: "transparent" }}>
                      <thead><tr className="slds-line-height_reset"><th /><th>Meridian · act</th><th>Larkspur · watch</th></tr></thead>
                      <tbody>{comparison.rows.map((r) => <tr key={r.label}><th scope="row"><strong>{r.label}</strong></th><td>{r.a}</td><td>{r.b}</td></tr>)}</tbody>
                    </table>
                    <p className="slds-text-body_small slds-m-top_x-small"><strong>Why:</strong> {comparison.why}</p>
                    <p className="slds-text-body_small slds-m-top_x-small"><strong>What would make it act-now:</strong> {w.wouldTip.join(" · ")}. Re-check Jan 4.</p>
                  </div>
                )}
              </div>
            ))}
            <p className="slds-text-body_small slds-text-color_weak slds-m-top_small">Also skipped as noise: {b.dismissed.map((d) => `${d.account} (${d.why.split(":")[0].toLowerCase()})`).join(", ")}.</p>
          </Card>
        </div>
      )}

      <div className="slds-m-top_medium">
        <Card title="Also in Slack at 7:30 (digest)" icon="feed">
          <div className="slack-preview">
            <div><strong>Hunter</strong> <span className="slds-text-color_weak slds-text-body_small">7:30 AM</span></div>
            <div>Morning, Jordan: {left.length} moves today · {pct}% to quota</div>
            <div>• <strong>Meridian Freight:</strong> intro ask to Alex Kim ready {done.includes("ap-1") ? <Badge theme="success">Sent</Badge> : <button className="slds-button slds-button_brand slds-button_small" onClick={() => { setDone([...done, "ap-1"]); notify("Sent to Alex Kim in Slack"); }}>Send</button>}</div>
            <div>• <strong>10:00 Halcyon:</strong> ask Sam about Lena Cho</div>
            <div>• <strong>14:00 Corvid:</strong> mention Marcus Bell</div>
            <div className="slds-text-body_small slds-text-color_weak">Open the full brief in Salesforce → · Done in one place clears everywhere</div>
          </div>
        </Card>
      </div>

      {holdFor && (
        <Modal title="Hold on, I know something" onClose={() => setHoldFor(null)}
          footer={<>
            <button className="slds-button slds-button_neutral" onClick={() => setHoldFor(null)}>Cancel</button>
            <button className="slds-button slds-button_brand" onClick={() => { setHeld({ ...held, [holdFor]: holdText || "Context added" }); setHoldFor(null); notify("Action held. Saved as a learning on the account."); }}>Hold and save</button>
          </>}>
          <p className="slds-m-bottom_small">Tell Hunter what it can&apos;t see. It holds the action and saves this as an editable learning on the account.</p>
          <div className="slds-form-element">
            <label className="slds-form-element__label" htmlFor="hold-text">What should Hunter know?</label>
            <div className="slds-form-element__control">
              <textarea id="hold-text" className="slds-textarea" placeholder="e.g., Our EMEA team already owns this relationship" value={holdText} onChange={(e) => setHoldText(e.target.value)} />
            </div>
          </div>
        </Modal>
      )}

      {source && (
        <Modal title={source.title} onClose={() => setSource(null)} footer={<button className="slds-button slds-button_neutral" onClick={() => setSource(null)}>Close</button>}>
          <blockquote className="passage">{source.body}</blockquote>
          <p className="slds-m-top_small slds-text-body_small slds-text-color_weak">In the product this opens the original: the transcript at the timestamp, the job postings, or the vendor record. Mock data.</p>
        </Modal>
      )}
    </div>
  );
}

function AccountRow({ f, open, heldNote, onToggle, onHold, onHide, onView, onDig, onUndo }: { f: FocusAccount; open: boolean; heldNote?: string; onToggle: () => void; onHold: () => void; onHide: (msg: string) => void; onView: (title: string, body: string) => void; onDig: () => void; onUndo: () => void }) {
  const [checked, setChecked] = useState(false);
  const [menu, setMenu] = useState(false);
  return (
    <div className="acct-row">
      <button className="acct-head" onClick={onToggle} aria-expanded={open}>
        <Icon name={open ? "chevrondown" : "chevronright"} />
        <strong>{f.name}</strong> <TierBadge tier={f.tier} />
        {f.signals.map((s) => <StrengthBadge key={s.kind} strength={s.strength} label={s.kind} />)}
        <span className="slds-text-body_small slds-text-color_weak">{f.stage}</span>
        {heldNote && <Badge theme="warning">Held</Badge>}
      </button>
      {open && (
        <div className="acct-body">
          {f.signals.map((s) => (
            <div key={s.kind} className="slds-m-bottom_x-small">
              <div><strong>{s.kind}:</strong> {s.headline}</div>
              <ReceiptLine receipt={s.receipt} onView={() => onView(`${s.kind} · ${s.receipt.source} · ${s.receipt.date}`, s.headline)} />
            </div>
          ))}
          {f.conflict && (
            <div className="slds-text-body_small slds-m-bottom_x-small">
              <em>{f.conflict.resolution}</em> <button className="slds-button" onClick={() => setChecked(!checked)}>{checked ? "Hide" : "How we checked"}</button>
              {checked && <ol className="slds-list_ordered slds-box slds-box_x-small slds-theme_shade slds-m-top_x-small">{f.conflict.steps.map((st) => <li key={st}>{st}</li>)}</ol>}
            </div>
          )}
          <div className="slds-text-body_small slds-m-bottom_xx-small"><strong>Toward quota:</strong> {f.quotaImpact}</div>
          <div className="slds-text-body_small"><strong>Done for you</strong> <span className="slds-text-color_weak">({f.creditsSpent})</span>: {f.hunterDid.join(" · ")} <button className="slds-button slds-text-body_small" onClick={() => onUndo()}>Undo</button></div>
          <div className="slds-text-body_small slds-m-top_xx-small"><strong>Account plan:</strong> {f.accountPlan}</div>
          {heldNote && <div className="slds-text-body_small slds-m-top_xx-small"><strong>Your context:</strong> {heldNote}</div>}
          <div className="slds-m-top_small">
            <button className="slds-button slds-button_neutral" onClick={onHold}>Hold on, I know something</button>
            <div className={`more-menu slds-dropdown-trigger slds-dropdown-trigger_click ${menu ? "slds-is-open" : ""}`}>
              <button className="slds-button slds-button_neutral" aria-haspopup="true" aria-expanded={menu} onClick={() => setMenu(!menu)}>More ▾</button>
              {menu && (
                <div className="slds-dropdown slds-dropdown_left">
                  <ul className="slds-dropdown__list" role="menu">
                    {[
                      ["Not now (snooze 30 days)", `${f.name} snoozed for 30 days`],
                      ["Dismiss", `Dismissed ${f.name}. Hunter will learn from this.`],
                      ["Wrong person", "Marked wrong person. Hunter will re-check the role mapping."],
                    ].map(([label, msg]) => (
                      <li key={label} className="slds-dropdown__item" role="presentation">
                        <a role="menuitem" tabIndex={0} href="#" onClick={(e) => { e.preventDefault(); setMenu(false); onHide(msg); }}><span className="slds-truncate">{label}</span></a>
                      </li>
                    ))}
                    <li className="slds-dropdown__item" role="presentation">
                      <a role="menuitem" tabIndex={0} href="#" onClick={(e) => { e.preventDefault(); setMenu(false); onDig(); }}><span className="slds-truncate">Dig deeper · ~120 credits</span></a>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
