import { bySignal, cost, teamRollup } from "@/data/team";
import { Assumption, Badge, Card, PageHeader, PersonaBar } from "@/components/slds";

const m = (n: number) => (n === 0 ? "—" : `$${(n / 1e6).toFixed(2)}M`);

export default function TeamPage() {
  const on = teamRollup.filter((t) => t.pipeline > 0);
  const onAes = on.reduce((s, t) => s + t.aes, 0);
  const perAeOn = on.reduce((s, t) => s + t.pipeline, 0) / onAes;
  const perAeOff = 168000;
  const lift = Math.round((perAeOn / perAeOff - 1) * 100);

  return (
    <div>
      <PersonaBar name="CRO, Navan" role="Buyer · VP Sales / CRO" needs="Buys on one number: incremental pipeline. Everything else is a safeguard." icon="user" />
      <PageHeader icon="dashboard" eyebrow="Pilot readout · December to date" title={`+${lift}% pipeline per AE with Hunter (target +20%)`} meta={`Wave 1 (25 AEs) vs wave 2, not yet on (9 AEs), same weeks · ${lift < 20 ? "below target: tune the act gate before wave 2" : "on target"} · mock data`} />

      <div className="slds-grid slds-gutters slds-wrap slds-m-bottom_medium">
        {[
          { k: `$${Math.round(perAeOn / 1000)}K`, l: "Pipeline per AE, Hunter on" },
          { k: `$${Math.round(perAeOff / 1000)}K`, l: "Pipeline per AE, not yet on" },
        ].map((x) => (
          <div key={x.l} className="slds-col slds-size_1-of-2 slds-large-size_6-of-12">
            <div className="slds-box slds-theme_default"><div className="kpi">{x.k}</div><div className="slds-text-body_small slds-text-color_weak">{x.l}</div></div>
          </div>
        ))}
      </div>

      <div className="slds-grid slds-gutters slds-wrap">
        <div className="slds-col slds-size_1-of-1 slds-large-size_6-of-12">
          <Card title="Which signals drive pipeline" icon="feed">
            <table className="slds-table slds-table_bordered slds-table_cell-buffer">
              <thead><tr className="slds-line-height_reset"><th>Signal</th><th>Acted on</th><th>Pipeline</th></tr></thead>
              <tbody>{bySignal.map((s) => <tr key={s.signal}><td>{s.signal}</td><td>{s.actedOn} of {s.fired}</td><td>{m(s.pipeline)}</td></tr>)}</tbody>
            </table>
          </Card>
        </div>
        <div className="slds-col slds-size_1-of-1 slds-large-size_6-of-12">
          <Card title="By team" icon="groups">
            <table className="slds-table slds-table_bordered slds-table_cell-buffer">
              <thead><tr className="slds-line-height_reset"><th>Team</th><th>AEs</th><th>Acted on</th><th>Pipeline</th></tr></thead>
              <tbody>{teamRollup.map((t) => <tr key={t.team}><td>{t.team}</td><td>{t.aes}</td><td>{t.actedOn || "—"}</td><td>{m(t.pipeline)}</td></tr>)}</tbody>
            </table>
          </Card>
        </div>
      </div>

      <div className="slds-m-top_medium">
        <Card title="Safeguards: adoption and cost" icon="currency">
          <p className="slds-text-body_small slds-m-bottom_small"><strong>{cost.interactionRate}%</strong> positive task interaction (target ≥60%) · Salesforce model cost <strong>${cost.monitoringPerAe.toFixed(2)}</strong> per AE per month (bar ${cost.bar}) <Assumption /></p>
          <table className="slds-table slds-table_bordered slds-table_cell-buffer slds-text-body_small">
            <thead><tr className="slds-line-height_reset"><th>Customer Flex Credits (pilot, 25 AEs)</th><th>Formula</th><th>Credits</th><th>$</th></tr></thead>
            <tbody>
              {cost.stack.map((r) => <tr key={r.line}><td>{r.line}</td><td>{r.formula}</td><td>{r.credits.toLocaleString()}</td><td>${(r.credits * 0.005).toLocaleString()}</td></tr>)}
              <tr><td><strong>Total</strong></td><td>of a {cost.ceiling.toLocaleString()}-credit pilot ceiling</td><td><strong>{cost.creditsUsed.toLocaleString()}</strong></td><td><strong>${(cost.creditsUsed * 0.005).toLocaleString()}</strong> · ${Math.round((cost.creditsUsed * 0.005) / cost.liveAes)}/AE · {cost.costPerAccountSurfaced}/account surfaced</td></tr>
            </tbody>
          </table>
          <p className="slds-text-body_small slds-m-top_x-small">{cost.vendors.map((v) => <span key={v.name} className="slds-m-right_x-small">{v.name} <Badge theme={v.status === "Push live" ? "success" : undefined}>{v.status}</Badge></span>)}</p>
        </Card>
      </div>
    </div>
  );
}
