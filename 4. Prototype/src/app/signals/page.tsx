"use client";

import { useState } from "react";
import { JobChangesRules } from "@/components/signals/JobChanges";
import { EarningsRules } from "@/components/signals/Earnings";
import { HiringRules } from "@/components/signals/Hiring";
import { Badge, PageHeader, PersonaBar, Toast } from "@/components/slds";

const tabs = [
  { id: "job", label: "Job changes", body: <JobChangesRules />, short: ["A champion or power user at a healthy customer joins a Tier 1–2 account", "In a function that buys from Navan, days 0–90 in the new role", "The AE asks the colleague who knows them for a warm intro"] },
  { id: "earnings", label: "Earnings calls", body: <EarningsRules />, short: ["A company-side speaker names a Navan theme that passed the 80% eval gate", "Strong = named initiative + number, date or owner; passing mentions never surface", "Public companies only; acted on the same day the transcript posts"] },
  { id: "hiring", label: "Hiring surges", body: <HiringRules />, short: ["Fresh postings in field sales / CS, finance ops or people & workplace", "≥2× the account's own 90-day average, above a size floor", "A JD that names the need makes it Strong"] },
];

export default function SignalsPage() {
  const [tab, setTab] = useState("job");
  const [approved, setApproved] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const current = tabs.find((t) => t.id === tab)!;
  const isApproved = approved.includes(tab);

  return (
    <div>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      <PersonaBar name="Morgan Diaz" role="Sales manager · West MM (8 AEs)" needs="Approve one signal set for the whole team: same rules for everyone." icon="groups" />
      <PageHeader
        icon="feed"
        eyebrow="Signals · RevOps drafted, you approve"
        title="What counts as a meaningful match"
        meta={`${approved.length} of 3 signals approved for your team`}
        actions={
          <button
            className={`slds-button ${isApproved ? "slds-button_success" : "slds-button_brand"}`}
            onClick={() => {
              if (!isApproved) {
                setApproved([...approved, tab]);
                setToast(`${current.label} approved for West MM. Live in tomorrow's briefs.`);
                setTimeout(() => setToast(null), 3500);
              }
            }}
          >
            {isApproved ? `${current.label} approved` : `Approve ${current.label.toLowerCase()} for team`}
          </button>
        }
      />
      <div className="slds-tabs_default slds-m-bottom_medium">
        <ul className="slds-tabs_default__nav" role="tablist">
          {tabs.map((t) => (
            <li key={t.id} className={`slds-tabs_default__item ${tab === t.id ? "slds-is-active" : ""}`} role="presentation">
              <button id={`tab-${t.id}`} aria-controls={`panel-${t.id}`} className="slds-tabs_default__link" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} style={{ background: "none", border: "none" }}>
                {t.label} {approved.includes(t.id) && <Badge theme="success">Approved</Badge>}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        <div className="slds-box slds-theme_default slds-m-bottom_medium">
          <div className="slds-text-title_caps slds-m-bottom_x-small">In short</div>
          <ul className="list-dots">{current.short.map((l) => <li key={l}>{l}</li>)}</ul>
        </div>
        {current.body}
      </div>
    </div>
  );
}
