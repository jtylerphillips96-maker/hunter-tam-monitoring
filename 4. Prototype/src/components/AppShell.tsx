"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { StoryProvider, useStory } from "@/state/story";
import { HunterMark } from "./brand";

const flows = [
  { href: "/revops", n: 1, label: "RevOps builds the app", who: "Riley · RevOps" },
  { href: "/ae", n: 2, label: "AE gets the brief", who: "Jordan · AE" },
  { href: "/sdr", n: 3, label: "SDR works the hand-offs", who: "Maya · SDR" },
  { href: "/leader", n: 4, label: "Leader sees the pipeline", who: "Sales leader" },
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <StoryProvider>
      <Shell>{children}</Shell>
    </StoryProvider>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { s, reset } = useStory();
  return (
    <div className="app">
      <header className="topbar">
        <Link href="/" className="brand"><HunterMark size={26} /><span>Hunter</span><span className="brand-sub">TAM Monitoring</span></Link>
        <nav className="stepper" aria-label="Flows">
          {flows.map((f) => {
            const active = path.startsWith(f.href);
            const locked = f.n > 1 && !s.published;
            return (
              <Link key={f.href} href={f.href} className={`step ${active ? "step-active" : ""} ${locked ? "step-locked" : ""}`} aria-current={active ? "page" : undefined}>
                <span className="step-n">{f.n}</span>
                {f.n === 1 && s.autoRequests.some((x) => x.status === "pending") && <span className="step-badge" title="Approval requests waiting">{s.autoRequests.filter((x) => x.status === "pending").length}</span>}
                <span className="step-text"><span className="step-label">{f.label}</span><span className="step-who">{f.who}</span></span>
              </Link>
            );
          })}
        </nav>
      </header>
      <main className={path.startsWith("/revops") ? "page-full" : "page page-wide"}>{children}</main>
      <footer className="concept-foot">
        Concept prototype · mock data · Navan is not a Hunter customer; prospects, people and numbers are fictional. ·{" "}
        <button className="link" onClick={reset}>Reset demo</button>
      </footer>
    </div>
  );
}
