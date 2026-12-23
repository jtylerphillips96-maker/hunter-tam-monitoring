import { earnings } from "@/data/signals";
import { Badge, Card, StrengthBadge } from "@/components/slds";

export function EarningsRules() {
  const q = earnings.qualifying;
  const m = earnings.nearMiss;
  return (
    <div>
      <p className="slds-text-heading_small slds-m-bottom_medium">An executive discusses an initiative the seller can help with. What should Hunter listen for?</p>
      <div className="slds-grid slds-gutters slds-wrap">
        <div className="slds-col slds-size_1-of-1 slds-large-size_5-of-12 section-gap">
          <Card title="1. What to listen for: Navan's themes" icon="topic">
            <p className="slds-text-body_small slds-text-color_weak slds-m-bottom_small">Pulled from won-deal conversations where buyers said why they bought. A theme goes live only at ≥{earnings.gate}% accuracy on past customers&apos; calls.</p>
            {earnings.themes.map((t) => (
              <div key={t.name} className="slds-grid slds-grid_align-spread signal-row">
                <span>{t.name}</span>
                <Badge theme={t.accuracy >= earnings.gate ? "success" : "warning"}>{t.accuracy}% · {t.accuracy >= earnings.gate ? "live" : "needs work"}</Badge>
              </div>
            ))}
          </Card>
          <Card title="2. Who counts, and how strong" icon="people">
            <ul className="list-dots">
              <li><strong>Speaker:</strong> anyone on the company&apos;s side, in prepared remarks or Q&amp;A. Analysts don&apos;t count.</li>
              <li><strong>Counts most:</strong> a named initiative + number, date or owner</li>
              <li><strong>Counts less:</strong> a stated priority</li>
              <li><strong>Doesn&apos;t count:</strong> a passing mention. The model weighs the rest with your other signals.</li>
              <li><strong>Coverage:</strong> public companies only (~9% of a 200K TAM). Private-company news is next after v1.</li>
              <li><strong>Timing:</strong> acted on the same day the transcript posts</li>
            </ul>
          </Card>
        </div>
        <div className="slds-col slds-size_1-of-1 slds-large-size_7-of-12 section-gap">
          <Card title={<span>✅ Qualifies · <StrengthBadge strength="Strong" /></span>} icon="approval">
            <div className="slds-text-body_small slds-text-color_weak slds-m-bottom_x-small">{q.company} · {q.call} · {q.speaker}</div>
            <blockquote className="passage">
              &ldquo;{q.parts.map((p, i) => (p.h ? <mark key={i}>{p.t}</mark> : <span key={i}>{p.t}</span>))}&rdquo;
            </blockquote>
            <div className="slds-m-top_small"><strong>Theme:</strong> Consolidate travel &amp; expense tools</div>
            <ul className="list-dots slds-text-body_small slds-m-top_xx-small">{q.why.map((w) => <li key={w}>{w}</li>)}</ul>
          </Card>
          <Card title={<span>❌ Doesn&apos;t qualify · <StrengthBadge strength="Weak" /></span>} icon="unmatched">
            <div className="slds-text-body_small slds-text-color_weak slds-m-bottom_x-small">{m.company} · {m.call} · {m.speaker}</div>
            <blockquote className="passage miss">&ldquo;{m.text}&rdquo;</blockquote>
            <ul className="list-dots slds-text-body_small slds-m-top_small">{m.why.map((w) => <li key={w}>{w}</li>)}</ul>
          </Card>
          <p className="slds-text-body_small slds-text-color_weak">Fictional company and executives. The passage is written for this concept.</p>
        </div>
      </div>
    </div>
  );
}
