import Link from "next/link";

const flows = [
  { href: "/revops", n: 1, who: "RevOps", title: "Build the app by chatting with Hunter", text: "Signals, brief and guardrails in plain language." },
  { href: "/ae", n: 2, who: "AE", title: "Get the morning brief", text: "Summary, tasks, top accounts. Teach Hunter; hand off to the SDR." },
  { href: "/sdr", n: 3, who: "SDR", title: "Work the hand-offs", text: "What's yours, what's on hold." },
  { href: "/leader", n: 4, who: "Sales leader", title: "See the pipeline it creates", text: "Approve signals, coach, decide on wave 2." },
];

export default function Home() {
  return (
    <div>
      <div className="hero">
        <div className="slds-text-title_caps">Hunter · concept</div>
        <h1>Watch the whole TAM. Act on what changed.</h1>
        <div className="sub">Every morning AEs know which accounts to work, <b>why now</b>, and <b>what Hunter already did</b>, paid for only when something changes.</div>
      </div>
      <div className="two-col">
        {flows.map((f) => (
          <Link key={f.href} href={f.href} className="block" style={{ textDecoration: "none", color: "inherit", display: "block" }}>
            <div className="slds-text-title_caps">{f.n} · {f.who}</div>
            <div className="block-head"><h2>{f.title}</h2></div>
            <div className="slds-text-color_weak">{f.text}</div>
          </Link>
        ))}
      </div>
      <div className="next-flow"><Link className="slds-button slds-button_brand" href="/revops">Start: build the app →</Link></div>
    </div>
  );
}
