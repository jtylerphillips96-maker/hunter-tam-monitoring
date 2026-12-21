import { hiring } from "@/data/signals";
import { Assumption, Card, Icon, Pill, StrengthBadge } from "@/components/slds";

export function HiringRules() {
  const max = Math.max(...hiring.baseline.map((b) => b.n));
  const avg = 2;
  return (
    <div>
      <p className="slds-text-heading_small slds-m-bottom_medium">A target account speeds up hiring in a relevant function. Which roles count, and what makes the increase meaningful?</p>
      <div className="slds-grid slds-gutters slds-wrap">
        <div className="slds-col slds-size_1-of-1 slds-large-size_6-of-12 section-gap">
          <Card title="1. Which roles count" icon="skill">
            <div>{hiring.functions.map((f) => <Pill key={f}>{f}</Pill>)}</div>
            <p className="slds-text-body_small slds-text-color_weak slds-m-top_x-small">From titles on Navan&apos;s won deals. Function is the main factor; seniority is secondary.</p>
          </Card>
          <Card title="2. What makes it meaningful for that account" icon="filter">
            <table className="slds-table slds-table_bordered slds-table_cell-buffer compare">
              <tbody>{hiring.tests.map((t) => <tr key={t.name}><td><strong>{t.name}</strong></td><td>{t.rule}</td></tr>)}</tbody>
            </table>
            <p className="slds-text-body_small slds-m-top_x-small">Thresholds <Assumption /> · tuned by the eval set</p>
            <ul className="list-dots slds-text-body_small slds-m-top_small">
              <li><StrengthBadge strength="Strong" /> tests pass + a JD names the need</li>
              <li><StrengthBadge strength="Medium" /> tests pass + JDs imply it</li>
              <li><StrengthBadge strength="Weak" /> count only, never surfaced</li>
            </ul>
          </Card>
        </div>
        <div className="slds-col slds-size_1-of-1 slds-large-size_6-of-12 section-gap">
          <Card title={<span>Example: Meridian Freight · finance ops · <StrengthBadge strength="Strong" /></span>} icon="metrics">
            <p className="slds-text-body_small slds-m-bottom_small">2,400 employees · floor ≥5 · 90-day average 2 a month · this month 6 (3×)</p>
            <svg viewBox="0 0 320 150" width="100%" style={{ maxWidth: 420, display: "block" }} role="img" aria-label="Finance ops postings by month">
              <line x1="30" x2="310" y1={120 - (avg / max) * 100} y2={120 - (avg / max) * 100} stroke="#706e6b" strokeDasharray="4 4" />
              <text x="32" y={116 - (avg / max) * 100} fontSize="9" fill="#706e6b">90-day avg</text>
              <line x1="30" x2="310" y1={120 - ((avg * 2) / max) * 100} y2={120 - ((avg * 2) / max) * 100} stroke="#a96404" strokeDasharray="4 4" />
              <text x="32" y={116 - ((avg * 2) / max) * 100} fontSize="9" fill="#a96404">2× baseline</text>
              {hiring.baseline.map((b, i) => {
                const h = (b.n / max) * 100;
                const x = 90 + i * 56;
                const hot = b.n >= avg * 2;
                return (
                  <g key={b.week}>
                    <rect x={x} y={120 - h} width="40" height={h} fill={hot ? "#2e844a" : "#aacbff"} rx="2" />
                    <text x={x + 20} y={115 - h} fontSize="11" textAnchor="middle" fill="#181818">{b.n}</text>
                    <text x={x + 20} y="136" fontSize="11" textAnchor="middle" fill="#706e6b">{b.week}</text>
                  </g>
                );
              })}
              <line x1="30" x2="310" y1="120" y2="120" stroke="#706e6b" />
            </svg>
          </Card>
          <Card title="3. What the role will do: Hunter reads the JDs" icon="document">
            {hiring.jdLines.map((l) => (
              <div key={l.text} className="signal-row slds-grid slds-grid_align-spread">
                <span><Icon name={l.match ? "check" : "close"} colorClass={l.match ? "slds-icon-text-success" : "slds-icon-text-error"} /><span className="slds-assistive-text">{l.match ? "Counts" : "Ignored"}</span> &ldquo;{l.text}&rdquo;</span>
                <span className="slds-text-body_small slds-text-color_weak slds-m-left_small" style={{ whiteSpace: "nowrap" }}>{l.note}</span>
              </div>
            ))}
            <p className="slds-text-body_small slds-m-top_small"><strong>Who gets it:</strong> the AE gets the strategy (JD evidence + angle); the SDR gets the hiring manager and new hires. Acted on as soon as the thresholds pass.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
