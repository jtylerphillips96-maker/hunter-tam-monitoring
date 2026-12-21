import { jobChange } from "@/data/signals";
import { Assumption, Card, ReceiptLine, StrengthBadge } from "@/components/slds";

export function JobChangesRules() {
  return (
    <div>
      <p className="slds-text-heading_small slds-m-bottom_medium">Someone who worked at an existing customer joins a prospect account. Which relationships and role changes matter?</p>
      <div className="slds-grid slds-gutters slds-wrap">
        <div className="slds-col slds-size_1-of-1 slds-large-size_6-of-12 section-gap">
          <Card title="1. Which customers count (priority order)" icon="account">
            <ul className="list-plain">
              {jobChange.customers.map((c) => (
                <li key={c.rank} className="slds-grid slds-grid_align-spread signal-row">
                  <span>{c.rank}. {c.label}</span>
                  <label className="slds-checkbox_toggle slds-grid" title="Set by RevOps">
                    <input type="checkbox" checked={c.on} disabled readOnly aria-label={`${c.label}: ${c.on ? "on" : "off"}, set by RevOps`} />
                    <span className="slds-checkbox_faux_container"><span className="slds-checkbox_faux" /></span>
                  </label>
                </li>
              ))}
            </ul>
            <p className="slds-text-body_small slds-text-color_weak">Hunter infers health from CRM + call sentiment. RevOps can override.</p>
          </Card>
          <Card title="2. Which relationships count" icon="relationship">
            <table className="slds-table slds-table_bordered slds-table_cell-buffer">
              <thead><tr className="slds-line-height_reset"><th>Role at the customer</th><th>Weight</th></tr></thead>
              <tbody>{jobChange.relationships.map((r) => <tr key={r.role}><td>{r.role}</td><td>{r.weight}</td></tr>)}</tbody>
            </table>
            <p className="slds-text-body_small slds-m-top_small"><strong>Strength inputs:</strong> {jobChange.strengthInputs.join(" · ")}</p>
          </Card>
        </div>
        <div className="slds-col slds-size_1-of-1 slds-large-size_6-of-12 section-gap">
          <Card title="3. Which role changes count" icon="change_request">
            <table className="slds-table slds-table_bordered slds-table_cell-buffer compare">
              <thead><tr className="slds-line-height_reset"><th>Test</th><th>Rule</th><th>Weight</th></tr></thead>
              <tbody>{jobChange.roleRules.map((r) => <tr key={r.label}><td><strong>{r.label}</strong></td><td>{r.value}</td><td>{r.weight}</td></tr>)}</tbody>
            </table>
            <p className="slds-text-body_small slds-m-top_x-small">Window timing <Assumption /> · not on announcement day: new execs get flooded, so Hunter waits and uses a warm path.</p>
          </Card>
          <Card title="4. Where they land" icon="location">
            <table className="slds-table slds-table_bordered slds-table_cell-buffer compare">
              <tbody>{jobChange.destination.map((d) => <tr key={d.rule}><td>{d.rule}</td><td><strong>{d.result}</strong></td></tr>)}</tbody>
            </table>
          </Card>
          <Card title="Example: a meaningful match" icon="lead">
            <div><StrengthBadge strength="Strong" /> <strong>Priya Raman</strong>, champion at Brightline Logistics (healthy customer, high usage), started as <strong>VP Finance Ops at Meridian Freight</strong> (Tier 1, in Jordan&apos;s book).</div>
            <ReceiptLine receipt={{ source: "Apollo + email bounce", date: "Started Nov 29", description: "Day 22 of 90 · 2 sources", confirmed: true }} />
            <p className="slds-text-body_small slds-m-top_small"><strong>Data sourcing:</strong> job changes come from vendors&apos; outputs through the Gateway, never scraping. Each event carries its license scope; EU contacts get GDPR Art. 14 notice.</p>
            <p className="slds-text-body_small slds-m-top_small"><strong>Then:</strong> the AE owns it. Hunter names the colleague who knows Priya (CSM Alex Kim), drafts the ask, and Jordan sends it in one click via Slack. The SDR sees it as AE-led.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
