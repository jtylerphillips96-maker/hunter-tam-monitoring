"use client";

import { useState } from "react";
import { org } from "@/data/org";
import { Assumption, Badge, Card, Icon, PageHeader, PersonaBar, ProgressBar, Toast } from "@/components/slds";

const steps = ["Connect TAM", "What Hunter inferred", "Guardrails", "Value, then cost"];

export default function SetupPage() {
  const [step, setStep] = useState(0);
  const [on, setOn] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  return (
    <div>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      <PersonaBar name="Riley Chen" role="RevOps · setup owner" needs="Rolls this out once for 400 books, with cost known before anything turns on." icon="settings" />
      <PageHeader icon="settings" eyebrow="Setup · RevOps" title="Turn on TAM monitoring for Navan" meta="RevOps sets the org, books, tiers, guardrails and budget · managers approve the team signal set · AEs tune their own brief" />

      <div className="slds-path slds-m-bottom_medium">
        <div className="slds-grid slds-path__track">
          <div className="slds-grid slds-path__scroller-container">
            <div className="slds-path__scroller">
              <div className="slds-path__scroller_inner">
                <ul className="slds-path__nav" role="listbox">
                  {steps.map((s, i) => (
                    <li key={s} className={`slds-path__item ${i < step ? "slds-is-complete" : i === step ? "slds-is-current slds-is-active" : "slds-is-incomplete"}`} role="presentation">
                      <a className="slds-path__link" role="option" aria-selected={i === step} tabIndex={0} onClick={() => setStep(i)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setStep(i); } }} style={{ cursor: "pointer" }}>
                        <span className="slds-path__stage"><Icon name="check" size="x-small" /></span>
                        <span className="slds-path__title">{i + 1}. {s}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {step === 0 && (
        <div className="slds-grid slds-gutters slds-wrap">
          <div className="slds-col slds-size_1-of-1 slds-large-size_7-of-12 section-gap">
            <Card title="What you sell" icon="product">
              <p><strong>Navan:</strong> travel booking + expense management for mid-market and enterprise finance and travel teams.</p>
              <p className="slds-text-body_small slds-text-color_weak slds-m-top_x-small">Hunter pairs this with why your buyers bought (from won-deal calls) to draft themes, relevant functions and who to watch. Edit anytime.</p>
            </Card>
            <Card title="Your TAM: 200,000 accounts in 400 books" icon="account">
              <p className="slds-m-bottom_small">Every account is assigned to a book, so every signal has an owner. RevOps sets the tiers; Hunter suggests upgrades weekly.</p>
              <table className="slds-table slds-table_bordered slds-table_cell-buffer">
                <thead><tr className="slds-line-height_reset"><th>Tier</th><th>Share</th><th>Accounts</th><th>Watch depth</th><th>Where signals go</th></tr></thead>
                <tbody>
                  {org.tiers.map((t) => (
                    <tr key={t.tier}>
                      <td><Badge theme={t.tier <= 2 ? "inverse" : "lightest"}>Tier {t.tier}</Badge></td>
                      <td>{t.share}</td>
                      <td>{t.accounts.toLocaleString()}</td>
                      <td>{t.depth}</td>
                      <td>{t.focus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
          <div className="slds-col slds-size_1-of-1 slds-large-size_5-of-12 section-gap">
            <Card title="Signal vendors" icon="data_streams">
              <ul className="list-plain">
                <li className="signal-row"><strong>Apollo · hiring surges</strong> <Badge theme="success">Push</Badge><div className="slds-text-body_small">One subscription for this org. No Apollo account needed: the admin credential was set once at install. 90 days of history load first.</div></li>
                <li className="signal-row"><strong>Transcript vendor · earnings calls</strong> <Badge>Calendar</Badge><div className="slds-text-body_small">Public accounts only (~9% of the TAM), pulled when each transcript posts.</div></li>
                <li className="signal-row"><strong>Job changes · champions</strong> <Badge>Watchlist</Badge><div className="slds-text-body_small">Watches 1,240 people at your customers, not 200K accounts.</div></li>
                <li className="signal-row"><strong>Exa · verify lookups</strong> <Badge>Per lookup</Badge><div className="slds-text-body_small">Full JDs, bios, press: only after a matched event.</div></li>
              </ul>
              <p className="slds-text-body_small slds-text-color_weak slds-m-top_small">Metered in Flex Credits through Hunter. Charged only on a hit.</p>
            </Card>
            <Card title="Data sent to Apollo" icon="data_streams">
              <ul className="list-dots slds-text-body_small">
                <li><strong>Fields:</strong> account domain, D-U-N-S, LinkedIn company URL, function filters. No tiers, themes or deal data.</li>
                <li><strong>Region:</strong> processed in the org&apos;s data region; retention 90 days, then expired.</li>
                <li><strong>Deletion:</strong> removing an account stops events the next day and purges it at the vendor.</li>
                <li><strong>Job-change contacts:</strong> vendor outputs only, never scraping; EU contacts get GDPR Art. 14 notice.</li>
              </ul>
              <div className="slds-form-element slds-m-top_x-small">
                <div className="slds-form-element__control"><div className="slds-checkbox"><input type="checkbox" id="dpa" defaultChecked /><label className="slds-checkbox__label" htmlFor="dpa"><span className="slds-checkbox_faux" /><span className="slds-form-element__label">Admin accepted the data processing terms at subscribe</span></label></div></div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="slds-grid slds-gutters slds-wrap">
          <div className="slds-col slds-size_1-of-1 slds-large-size_6-of-12">
            <Card title={`Heads-up: what fired before your last ${org.retro.wins} wins`} icon="insights">
              <p className="slds-text-body_small slds-text-color_weak slds-m-bottom_small">{org.retro.lookback}. These seed the match definitions.</p>
              {org.retro.findings.map((f) => (
                <div key={f.signal} className="signal-row">
                  <div className="slds-grid slds-grid_align-spread"><strong>{f.signal}</strong><span>{f.seen} of {org.retro.wins}</span></div>
                  <ProgressBar value={(f.seen / org.retro.wins) * 100} />
                  <div className="slds-text-body_small slds-m-top_xx-small">{f.note}</div>
                </div>
              ))}
              <p className="slds-m-top_small"><strong>{org.retro.cycle}.</strong></p>
            </Card>
          </div>
          <div className="slds-col slds-size_1-of-1 slds-large-size_6-of-12">
            <div className="slds-box slds-theme_default slds-m-bottom_medium">
              <div className="slds-text-title_caps">Knowledge</div>
              <div className="slds-text-heading_medium slds-m-vertical_x-small"><strong>Your winning playbook</strong></div>
              <div className="playbook"><div className="stat"><div className="slds-text-color_weak">Ran for</div>2 days</div><div className="stat"><div className="slds-text-color_weak">Read</div>12 won deals · 1.4k calls · 10.8k emails <span className="assumption">[mock]</span></div><button className="slds-button slds-button_outline-brand">Got it</button></div>
            </div>
            <Card title="What Hunter inferred from your sales history" icon="bot">
              {org.inferred.map((i) => (
                <div key={i.label} className="signal-row">
                  <div className="slds-text-title_caps">{i.label}</div>
                  <div>{i.value}</div>
                  <div className="slds-text-body_small slds-text-color_weak">From: {i.from}</div>
                </div>
              ))}
              <p className="slds-text-body_small slds-m-top_small">Everything here is editable. Themes go live only after passing the 80% eval gate.</p>
            </Card>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="slds-grid slds-gutters slds-wrap">
          <div className="slds-col slds-size_1-of-1 slds-large-size_6-of-12">
            <Card title="RevOps controls (reps can't override)" icon="custom_notification">
              <ul className="list-dots">{org.guardrails.revops.map((g) => <li key={g}>{g}</li>)}</ul>
              <table className="slds-table slds-table_bordered slds-table_cell-buffer slds-m-top_small">
                <thead><tr className="slds-line-height_reset"><th>Flex Credit caps per account per month</th><th>Verify</th><th>Act</th></tr></thead>
                <tbody>{org.caps.map((c) => <tr key={c.tier}><td>{c.tier}</td><td>{c.verify}</td><td>{c.act}</td></tr>)}</tbody>
              </table>
              <p className="slds-text-body_small slds-m-top_x-small">1 credit = $0.005 · charged only on a hit <Assumption /></p>
            </Card>
          </div>
          <div className="slds-col slds-size_1-of-1 slds-large-size_6-of-12">
            <Card title="Each AE controls their brief" icon="user">
              <ul className="list-dots">{org.guardrails.ae.map((g) => <li key={g}>{g}</li>)}</ul>
              <p className="slds-text-body_small slds-text-color_weak slds-m-top_small">Feedback re-ranks the AE&apos;s own brief and feeds Hunter&apos;s nightly learning, inside these guardrails.</p>
            </Card>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="slds-grid slds-gutters slds-wrap">
          <div className="slds-col slds-size_1-of-1 slds-large-size_6-of-12">
            <Card title="① The value" icon="metrics">
              <ul className="list-dots">
                <li><strong>~4,800 accounts a month</strong> expected to pass the act gate across 400 AEs <Assumption /></li>
                <li><strong>10 of your last 12 wins</strong> had at least one of these signals before the opp (replay window in step 2)</li>
                <li><strong>Median 38 days</strong> from first signal to opp: a head start on every one</li>
              </ul>
            </Card>
          </div>
          <div className="slds-col slds-size_1-of-1 slds-large-size_6-of-12">
            <Card title="② The cost, up front" icon="currency">
              <div className="slds-grid slds-gutters">
                <div className="slds-col"><div className="kpi">${org.estimate.monitoringPerAe.toFixed(2)}</div><div className="slds-text-body_small">monitoring per AE per month (bar: ${org.estimate.bar}) <Assumption /></div></div>
                <div className="slds-col"><div className="kpi">{(org.estimate.enrichmentMonthlyCredits / 1e6).toFixed(1)}M</div><div className="slds-text-body_small">est. enrichment credits a month for 400 AEs (~$76 per AE), under a {(org.estimate.ceilingCredits / 1e6).toFixed(1)}M ceiling <Assumption /></div></div>
              </div>
              <p className="slds-text-body_small slds-m-top_small">A quiet account costs ~$0. Near the ceiling, Hunter degrades by tier: Tier 4 first, Tier 1 last.</p>
              <button className={`slds-button ${on ? "slds-button_success" : "slds-button_brand"} slds-m-top_small`} onClick={() => { setOn(true); setToast("Monitoring is on. First morning brief at 7:30 tomorrow."); setTimeout(() => setToast(null), 3500); }}>
                {on ? "Monitoring on" : "Turn on monitoring"}
              </button>
            </Card>
          </div>
        </div>
      )}

      <div className="slds-m-top_medium">
        {step > 0 && <button className="slds-button slds-button_neutral" onClick={() => setStep(step - 1)}>Back</button>}
        {step < steps.length - 1 && <button className="slds-button slds-button_brand" onClick={() => setStep(step + 1)}>Next: {steps[step + 1]}</button>}
      </div>
    </div>
  );
}
