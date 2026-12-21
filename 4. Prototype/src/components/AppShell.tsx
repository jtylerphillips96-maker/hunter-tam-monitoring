"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Icon } from "./slds";

const tabs = [
  { href: "/", label: "Overview" },
  { href: "/setup", label: "Setup · RevOps" },
  { href: "/signals", label: "Signals · Manager" },
  { href: "/brief", label: "Morning brief · AE" },
  { href: "/sdr", label: "Queue · SDR" },
  { href: "/team", label: "Pipeline · CRO" },
];

export function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  return (
    <div className="app">
      <header className="slds-global-header_container">
        <div className="slds-global-header slds-grid slds-grid_align-spread">
          <div className="slds-global-header__item slds-grid slds-grid_vertical-align-center">
            <span className="brand-mark">H</span>
            <span className="slds-text-heading_small slds-m-left_x-small">Hunter</span>
            <span className="slds-text-body_small slds-text-color_weak slds-m-left_small">TAM Monitoring · Sales Cloud</span>
          </div>
          <div className="slds-global-header__item slds-text-body_small slds-text-color_weak">Navan (concept)</div>
        </div>
      </header>
      <div className="slds-context-bar">
        <div className="slds-context-bar__primary">
          <div className="slds-context-bar__item slds-no-hover">
            <span className="slds-context-bar__label-action slds-context-bar__app-name">
              <span className="slds-truncate">Hunter</span>
            </span>
          </div>
        </div>
        <nav className="slds-context-bar__secondary" role="navigation">
          <ul className="slds-grid">
            {tabs.map((t) => {
              const active = t.href === "/" ? path === "/" : path.startsWith(t.href);
              return (
                <li key={t.href} className={`slds-context-bar__item ${active ? "slds-is-active" : ""}`}>
                  <Link href={t.href} className="slds-context-bar__label-action">
                    <span className="slds-truncate">{t.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <div className="slds-notify slds-notify_alert slds-alert_info concept-banner" role="status">
        <Icon name="info" colorClass="slds-icon-text-default" className="slds-icon_inverse slds-m-right_x-small" />
        <h2>Concept prototype · mock data · Navan is not a Hunter customer. All prospects, people and numbers are fictional.</h2>
      </div>
      <main className="slds-p-around_medium page">{children}</main>
    </div>
  );
}
