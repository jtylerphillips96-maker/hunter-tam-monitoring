import Link from "next/link";

const flows = [
  { href: "/revops", n: 1, who: "RevOps", title: "Describe it. Hunter builds it.", text: "Signals, brief and permissions, set up in plain language." },
  { href: "/ae", n: 2, who: "AE", title: "Five moves, every morning.", text: "Why now, what Hunter did, and one tap to act." },
  { href: "/sdr", n: 3, who: "SDR", title: "Hand-offs with context.", text: "Jordan's notes ride along with every task." },
  { href: "/leader", n: 4, who: "Sales leader", title: "Pipeline you can prove.", text: "Lift versus teams not yet on Hunter." },
];

export default function Home() {
  return (
    <div>
      <div className="eyebrow">Hunter · TAM Monitoring · concept</div>
      <h1 className="hero-title" style={{ fontSize: "clamp(2.4rem, 5vw, 3.6rem)" }}>Watch the whole TAM.<br /><span className="blue">Act on what changed.</span></h1>
      <div className="hero-sub">200,000 accounts. Paid for only when something changes.</div>
      <div className="hero-actions"><Link className="btn btn-primary" href="/revops">Start with RevOps</Link></div>
      <div className="widgets">
        {flows.map((f) => (
          <Link key={f.href} href={f.href} className="w" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="eyebrow">{f.n} · {f.who}</div>
            <div style={{ fontSize: "1.35rem", fontWeight: 700, margin: ".35rem 0", letterSpacing: "-0.02em" }}>{f.title}</div>
            <div className="stat-sub">{f.text}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
