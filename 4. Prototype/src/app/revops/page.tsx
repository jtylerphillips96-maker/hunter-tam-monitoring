"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { org } from "@/data/org";
import { cost, bySignal } from "@/data/team";
import { JobChangesRules } from "@/components/signals/JobChanges";
import { EarningsRules } from "@/components/signals/Earnings";
import { HiringRules } from "@/components/signals/Hiring";
import { Badge, StrengthBadge } from "@/components/slds";
import { BottomSheet, Toast } from "@/components/ui";
import Link from "next/link";
import { useStory } from "@/state/story";

type Step = { user: string; hunter: ReactNode };

const steps: Step[] = [
  {
    user: "Set up TAM monitoring for our AEs. We sell travel + expense management to mid-market finance and travel teams.",
    hunter: (
      <>
        I read your last <b>12 won deals</b>: 1.4k calls and 10.8k emails over 2 days. Your TAM is <b>200,000 accounts in 400 books</b>, and I tiered it (T1 top 5% → T4 bottom 50%).
        <ul>
          <li>4 of 12 wins started with a former champion changing jobs</li>
          <li>3 of 4 public wins named a T&amp;E initiative on an earnings call</li>
          <li>5 of 12 had a finance ops or field hiring surge first</li>
        </ul>
      </>
    ),
  },
  {
    user: "Watch for champion job changes, earnings calls and hiring surges.",
    hunter: <>Done. I drafted a match rule for each from your wins (tap a signal in the preview to see the rules and an example). One earnings theme, <b>automate the finance close</b>, is at 74% and below the 80% eval gate, so it stays off until it passes.</>,
  },
  {
    user: "Send AEs a 7:30 brief in Salesforce and Slack. SDRs get Tier 3–4 and the AE's hand-offs.",
    hunter: <>Set. AEs get <b>summary → tasks → top accounts</b> at 7:30 local; a Slack digest has one-click approvals. Tier 1–2 go to AEs, Tier 3–4 to SDRs, and AE hand-offs land in the SDR queue.</>,
  },
  {
    user: "Reps approve anything customer-facing. SDRs can send on Tier 3–4. Don't let Hunter edit CRM fields. Cap spend at 8M credits.",
    hunter: <>Done. I turned that into permissions you can flip in the preview: <b>reps approve customer-facing</b>, <b>SDRs send on Tier 3–4</b>, <b>no CRM edits</b> (Hunter suggests instead), internal work runs within budget. At 400 AEs I estimate <b>~6.1M credits a month (~$76 per AE)</b>, under your 8M ceiling, and <b>~$7.50 per AE</b> of monitoring cost. Near the ceiling I degrade by tier, T4 first.</>,
  },
];

const prompts = steps.map((s) => s.user);

export default function RevOpsPage() {
  const { s, set } = useStory();
  const [tab, setTab] = useState<"build" | "manage">("build");
  const [sheet, setSheet] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const n = s.buildStep;

  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" }); }, [n]);

  const advance = () => { if (n < steps.length) set({ buildStep: n + 1 }); setDraft(""); };
  const publish = () => { set({ published: true, buildStep: steps.length }); setToast("Published to West MM · 8 AEs, 3 SDRs. First brief tomorrow at 7:30."); setTimeout(() => setToast(null), 3500); };

  return (
    <div>
      <Toast msg={toast} />
      <div className="eyebrow">Riley Chen · RevOps</div>
      <h1 className="hero-title">Build your monitoring app<br /><span className="blue">by describing it.</span></h1>
      <div className="hero-actions">
        <div className="seg" role="tablist">
          <button className={tab === "build" ? "on" : ""} onClick={() => setTab("build")}>Build</button>
          <button className={tab === "manage" ? "on" : ""} onClick={() => setTab("manage")} disabled={!s.published}>Manage</button>
        </div>
        {s.published && <Link className="btn btn-sm btn-soft" href="/ae">See Jordan&apos;s brief →</Link>}
      </div>

      {tab === "build" ? (
        <div className="build">
          <div className="build-chat">
            <div className="chat-scroll" ref={logRef}>
              <div className="chat-col">
                <div className="turn-ai"><span className="ai-avatar">H</span><div className="ai-body">Hi Riley. Describe what your sellers should watch. I&apos;ll build it from your sales history, and you can change anything before you publish.</div></div>
                {steps.slice(0, n).map((st, i) => (
                  <div key={i} style={{ display: "contents" }}>
                    <div className="turn-user">{st.user}</div>
                    <div className="turn-ai"><span className="ai-avatar">H</span><div className="ai-body">{st.hunter}</div></div>
                  </div>
                ))}
                {n >= steps.length && (
                  <div className="turn-ai"><span className="ai-avatar">H</span><div className="ai-body">
                    Your app is ready. {s.published ? <b>Published to West MM.</b> : <>Publish to <b>West MM</b> (8 AEs, 3 SDRs)? Their manager approves the signal set.</>}
                    {!s.published && <div className="ai-actions"><button className="btn btn-sm btn-primary" onClick={publish}>Publish to West MM</button></div>}
                  </div></div>
                )}
              </div>
            </div>
            {n < steps.length && (
              <div className="suggest-row"><button className="followup" onClick={advance}>{prompts[n]}</button></div>
            )}
            <div className="composer-wrap">
              <form className="composer" onSubmit={(e) => { e.preventDefault(); if (n < steps.length) advance(); else if (!s.published) publish(); }}>
                <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={n < steps.length ? "Describe what to watch…" : "Ask Hunter to change anything"} aria-label="Message Hunter" />
                <button className="send" type="submit" aria-label="Send">↑</button>
              </form>
              <div className="composer-note">Demo: any message runs the next build step.</div>
            </div>
          </div>

          <div className="preview">
            <div className="preview-inner">
              <div className="slds-grid slds-grid_align-spread slds-grid_vertical-align-center">
                <div><div className="eyebrow">App preview</div><div style={{ fontSize: "1.3rem", fontWeight: 700 }}>Navan · TAM Monitoring</div></div>
                {s.published ? <span className="tag tag-green">Published</span> : <span className="tag">Draft</span>}
              </div>

              <Card show={n >= 1} title="What you sell" ghost="Waiting for what you sell">Travel booking + expense management for mid-market finance and travel teams.</Card>
              <Card show={n >= 1} title="Your winning playbook" ghost="Hunter reads your won deals" onOpen={() => setSheet("playbook")}>
                Read 12 won deals · 1.4k calls · 10.8k emails · <b>200K accounts · 400 books · 4 tiers</b>
              </Card>
              <Card show={n >= 2} title="Signals" ghost="Signals appear here">
                <div className="slds-grid slds-wrap slds-gutters_x-small slds-m-top_x-small">
                  {[["job", "Champion job changes", "1,240 people at 380 customers"], ["earnings", "Earnings calls", "3 live themes · public accounts"], ["hiring", "Hiring surges", "3 functions · ≥2× 90-day avg"]].map(([id, t, d]) => (
                    <div key={id} className="slds-col slds-size_1-of-1 slds-medium-size_1-of-3 slds-m-bottom_x-small">
                      <button className="pcard pcard-click" style={{ marginTop: 0 }} onClick={() => setSheet(id)}>
                        <div className="pcard-title">{t}</div><div className="slds-text-body_small slds-text-color_weak">{d}</div><div className="slds-text-body_small slds-text-link slds-m-top_xx-small">See rules + example</div>
                      </button>
                    </div>
                  ))}
                </div>
              </Card>
              <Card show={n >= 3} title="Daily brief" ghost="Brief schedule appears here" onOpen={() => setSheet("brief")}>
                7:30 local · Salesforce + Slack · AE: Tier 1–2 · SDR: Tier 3–4 + hand-offs
              </Card>
              {n >= 4 ? <Guardrails onCost={() => setSheet("cost")} /> : <div className="pcard ghost"><div className="pcard-title">Permissions and guardrails appear here</div></div>}
              <Card show={n >= 4} title="Data sent to Apollo" ghost="" onOpen={() => setSheet("data")}>
                Account IDs + function filters only · 90-day retention · DPA accepted
              </Card>
            </div>
          </div>
        </div>
      ) : (
        <Manage onOpen={setSheet} />
      )}

      <BottomSheet open={sheet === "playbook"} title="Your winning playbook" subtitle={org.retro.lookback} onClose={() => setSheet(null)}>
        {org.retro.findings.map((f) => <div key={f.signal} className="signal-row"><b>{f.signal}</b><div className="slds-text-body_small">{f.note}</div></div>)}
        <div><b>{org.retro.cycle}.</b></div>
        {org.inferred.map((i) => <div key={i.label} className="signal-row"><div className="label">{i.label}</div><div>{i.value}</div><div className="slds-text-body_small slds-text-color_weak">From: {i.from}</div></div>)}
        <table className="slds-table slds-table_bordered slds-table_cell-buffer"><thead><tr className="slds-line-height_reset"><th>Tier</th><th>Share</th><th>Accounts</th><th>Signals go to</th></tr></thead>
          <tbody>{org.tiers.map((t) => <tr key={t.tier}><td>Tier {t.tier}</td><td>{t.share}</td><td>{t.accounts.toLocaleString()}</td><td>{t.focus === "SDR queue" ? "SDR queue" : "AE focus"}</td></tr>)}</tbody></table>
      </BottomSheet>
      <BottomSheet open={sheet === "job"} title="Champion job changes" subtitle="What counts as a meaningful match" onClose={() => setSheet(null)}><JobChangesRules /></BottomSheet>
      <BottomSheet open={sheet === "earnings"} title="Earnings calls" subtitle="What to listen for, and a passage that qualifies" onClose={() => setSheet(null)}><EarningsRules /></BottomSheet>
      <BottomSheet open={sheet === "hiring"} title="Hiring surges" subtitle="Which roles count, and what makes it meaningful" onClose={() => setSheet(null)}><HiringRules /></BottomSheet>
      <BottomSheet open={sheet === "brief"} title="Daily brief" onClose={() => setSheet(null)}>
        <ul className="list-dots">
          <li><b>When:</b> 7:30 local; each rep can change it</li>
          <li><b>Where:</b> Hunter home in Salesforce (full brief) + Slack/Teams digest with inline approvals; done in one place clears everywhere</li>
          <li><b>AE:</b> summary → task queue → top accounts (Tier 1–2 that pass the act gate)</li>
          <li><b>SDR:</b> Tier 3–4 signals + AE hand-offs; AE-led accounts are held</li>
          <li><b>Rep controls:</b> medium, time, dismiss · not now · wrong person · promote · &quot;Hold on, I know something&quot;</li>
        </ul>
      </BottomSheet>
      <BottomSheet open={sheet === "cost"} title="Guardrails and cost" subtitle="Value first, then cost" onClose={() => setSheet(null)}>
        <div><div className="label">Value</div>10 of your last 12 wins had one of these signals first, a median of 38 days before the opp.</div>
        <div><div className="label">Guardrails (reps can&apos;t override)</div><ul className="list-dots">{org.guardrails.revops.map((g) => <li key={g}>{g}</li>)}</ul></div>
        <table className="slds-table slds-table_bordered slds-table_cell-buffer"><thead><tr className="slds-line-height_reset"><th>Credits per account / month</th><th>Verify</th><th>Act</th></tr></thead><tbody>{org.caps.map((c) => <tr key={c.tier}><td>{c.tier}</td><td>{c.verify}</td><td>{c.act}</td></tr>)}</tbody></table>
        <div className="slds-text-body_small">1 credit = $0.005 · charged only on a hit · a quiet account costs ~$0 <span className="assumption">[assumption]</span></div>
      </BottomSheet>
      <BottomSheet open={sheet === "data"} title="Data sent to Apollo" onClose={() => setSheet(null)}>
        <ul className="list-dots">
          <li><b>Fields:</b> account domain, D-U-N-S, LinkedIn company URL, function filters. No tiers, themes or deal data.</li>
          <li><b>Subscription:</b> one per org; no Apollo account needed (admin credential at install).</li>
          <li><b>Region and retention:</b> the org&apos;s data region; 90 days, then expired.</li>
          <li><b>Deletion:</b> removing an account stops events the next day and purges it at the vendor.</li>
          <li><b>Job changes:</b> vendor outputs only, never scraping; EU contacts get GDPR Art. 14 notice.</li>
        </ul>
      </BottomSheet>
      <BottomSheet open={sheet === "spend"} title="Spend this month (pilot, 25 AEs)" onClose={() => setSheet(null)}>
        <table className="slds-table slds-table_bordered slds-table_cell-buffer"><thead><tr className="slds-line-height_reset"><th>Line</th><th>Formula</th><th>Credits</th></tr></thead>
          <tbody>{cost.stack.map((r) => <tr key={r.line}><td>{r.line}</td><td>{r.formula}</td><td>{r.credits.toLocaleString()}</td></tr>)}
            <tr><td><b>Total</b></td><td>of {cost.ceiling.toLocaleString()} ceiling</td><td><b>{cost.creditsUsed.toLocaleString()}</b> (${(cost.creditsUsed * 0.005).toLocaleString()})</td></tr></tbody></table>
      </BottomSheet>
    </div>
  );
}

function Card({ show, title, ghost, children, onOpen }: { show: boolean; title: string; ghost: string; children: ReactNode; onOpen?: () => void }) {
  if (!show) return ghost ? <div className="pcard ghost"><div className="pcard-title">{ghost}</div></div> : null;
  if (onOpen) return <button className="pcard pcard-click" onClick={onOpen}><div className="pcard-title">{title}</div><div className="slds-text-body_small">{children}</div></button>;
  return <div className="pcard"><div className="pcard-title">{title}</div><div className="slds-text-body_small">{children}</div></div>;
}

const rules: { key: string; label: string; sub: string; locked?: boolean }[] = [
  { key: "approveCustomerFacing", label: "Reps approve anything customer-facing", sub: "Emails, LinkedIn, intro asks", locked: true },
  { key: "internalAuto", label: "Hunter does internal work on its own", sub: "Enrich, update the account plan, draft, queue SDR tasks" },
  { key: "sdrSendsTier34", label: "SDRs send on Tier 3–4 without the AE", sub: "Tier 1–2 stay AE-led" },
  { key: "autoUpdateCrm", label: "Hunter edits CRM fields directly", sub: "Off: Hunter suggests fixes to the record owner" },
  { key: "repsChangeSignals", label: "Reps can change signal rules", sub: "Off: reps tune their brief, not the rules" },
];

function Guardrails({ onCost }: { onCost: () => void }) {
  const { s, set } = useStory();
  return (
    <div className="pcard">
      <div className="pcard-title">Permissions and guardrails</div>
      {rules.map((r) => (
        <div key={r.key} className="toggle-row">
          <div><div className="slds-text-body_regular">{r.label}</div><div className="slds-text-body_small slds-text-color_weak">{r.sub}{r.locked ? " · always on" : ""}</div></div>
          <label className="slds-checkbox_toggle slds-grid">
            <input type="checkbox" checked={s.guardrails[r.key]} disabled={r.locked} onChange={(e) => set({ guardrails: { ...s.guardrails, [r.key]: e.target.checked } })} aria-label={r.label} />
            <span className="slds-checkbox_faux_container"><span className="slds-checkbox_faux" /></span>
          </label>
        </div>
      ))}
      <button className="toggle-row pcard-click" style={{ border: "none", borderTop: "1px solid #eef0f3", padding: "0.5rem 0" }} onClick={onCost}>
        <div><div>Spend ceiling: 8M credits/month</div><div className="slds-text-body_small slds-text-color_weak">Est. ~6.1M (~$76/AE) · degrade T4 first · see caps</div></div><span className="slds-text-link">Caps</span>
      </button>
    </div>
  );
}

function Manage({ onOpen }: { onOpen: (id: string) => void }) {
  const used = Math.round((cost.creditsUsed / cost.ceiling) * 100);
  return (
    <div className="two-col" style={{ marginTop: "1.75rem" }}>
      <section className="w" style={{ gridColumn: "auto" }}>
        <div className="w-head"><span className="w-title">Signal health</span><span className="w-meta">December to date · West MM</span></div>
        <table className="slds-table slds-table_cell-buffer"><thead><tr className="slds-line-height_reset"><th>Signal</th><th>Fired</th><th>Acted on</th><th>Act rate</th></tr></thead>
          <tbody>{bySignal.map((b) => <tr key={b.signal}><td>{b.signal}</td><td>{b.fired}</td><td>{b.actedOn}</td><td>{Math.round((b.actedOn / b.fired) * 100)}%</td></tr>)}</tbody></table>
        <div className="slds-m-top_small"><StrengthBadge strength="Medium" label="Hiring surge" /> <span className="slds-text-body_small">Lowest act rate (54%). Hunter suggests raising the size floor for Tier 2.</span></div>
      </section>
      <section className="w" style={{ gridColumn: "auto" }}>
        <div className="w-head"><span className="w-title">Spend and vendors</span></div>
        <button className="row" onClick={() => onOpen("spend")}><span className="row-main"><span className="row-title">{used}% of the pilot credit ceiling</span><span className="row-sub">{cost.creditsUsed.toLocaleString()} of {cost.ceiling.toLocaleString()} credits · {cost.costPerAccountSurfaced} per account surfaced</span></span></button>
        {cost.vendors.map((v) => <div key={v.name} className="row" style={{ cursor: "default" }}><span className="row-main"><span className="row-title">{v.name} <Badge theme={v.status === "Push live" ? "success" : undefined}>{v.status}</Badge></span><span className="row-sub">{v.role} · {v.events}</span></span></div>)}
        <button className="row" onClick={() => onOpen("data")}><span className="row-main"><span className="row-title">Data sent to Apollo</span><span className="row-sub">Fields, region, retention, deletion</span></span></button>
      </section>
    </div>
  );
}
