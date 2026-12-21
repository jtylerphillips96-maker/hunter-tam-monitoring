import Link from "next/link";
import { Card, PageHeader } from "@/components/slds";

const tour = [
  { href: "/setup", title: "1 · Setup", who: "RevOps · Riley", text: "Connect 200K accounts in 400 books, see what Hunter inferred from your wins, set guardrails, see value and then cost." },
  { href: "/signals", title: "2 · Signals", who: "Sales manager · Morgan", text: "What counts as a match for job changes, earnings calls and hiring surges, with examples. Approve once for the team." },
  { href: "/brief", title: "3 · Morning brief", who: "AE · Jordan", text: "Three moves today. Meridian gets action; Larkspur keeps watching, and \"Why not today?\" shows why." },
  { href: "/sdr", title: "4 · SDR queue", who: "SDR · Maya", text: "What's yours to work (Tier 3–4) and what to leave alone because it's AE-led." },
  { href: "/team", title: "5 · Pipeline", who: "CRO", text: "Incremental pipeline per AE vs teams not yet on, by signal, with spend as a safeguard." },
];

export default function Home() {
  return (
    <div>
      <PageHeader icon="home" eyebrow="Hunter · concept" title="Watch the whole TAM. Act on what changed." meta="Hunter watches your whole TAM so every morning AEs know which accounts to work, why now, and what Hunter already did, paid for only when something changes." />
      <div className="slds-grid slds-gutters slds-wrap">
        {tour.map((t) => (
          <div key={t.href} className="slds-col slds-size_1-of-1 slds-medium-size_1-of-2 slds-large-size_1-of-3 slds-m-bottom_medium">
            <Card title={<Link href={t.href}>{t.title}</Link>}>
              <div className="slds-text-title_caps slds-m-bottom_xx-small">{t.who}</div>
              <p>{t.text}</p>
            </Card>
          </div>
        ))}
      </div>
      <Card title="How it works in one line">
        <p><code>Vendor pushes a matched event → rules → small model scores it → verify → act gate by tier → brief or SDR queue → seller approves → Hunter learns</code></p>
        <p className="slds-text-body_small slds-text-color_weak slds-m-top_x-small">A quiet account costs ~$0. Customer-facing always needs approval; internal work runs within budget.</p>
      </Card>
    </div>
  );
}
