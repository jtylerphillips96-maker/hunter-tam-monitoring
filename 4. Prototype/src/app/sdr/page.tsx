"use client";

import { useState } from "react";
import { sdrTasks } from "@/data/brief";
import { Badge, Card, PageHeader, PersonaBar, TierBadge, Toast } from "@/components/slds";

export default function SdrPage() {
  const [sent, setSent] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const mine = sdrTasks.filter((t) => t.flag === "Yours to work");
  const hold = sdrTasks.filter((t) => t.flag !== "Yours to work");

  return (
    <div style={{ maxWidth: 880, margin: "0 auto" }}>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      <PersonaBar name="Maya Okafor" role="SDR · works Jordan's book" needs="Wants to know what's mine to work and what to leave alone, so no one gets double-touched." icon="lead" />
      <PageHeader icon="lead_list" eyebrow="SDR queue · Mon, Dec 21" title={`${mine.length} accounts to work · ${hold.length} on hold`} meta="Tier 3–4 signals are yours. Tier 1–2 belong to Jordan; you get them when Jordan hands them off." />

      <Card title={`Yours to work (${mine.length})`} icon="task">
        {mine.map((t) => (
          <div key={t.account} className="move-row">
            <div style={{ flex: 1 }}>
              <div><strong>{t.account}</strong> <TierBadge tier={t.tier} /></div>
              <div className="slds-text-body_small slds-m-top_xx-small">{t.task}</div>
            </div>
            {sent.includes(t.account) ? (
              <Badge theme="success">Sent</Badge>
            ) : (
              <button className="slds-button slds-button_brand" onClick={() => { setSent([...sent, t.account]); setToast(`First touch sent for ${t.account}`); setTimeout(() => setToast(null), 3000); }}>Approve draft</button>
            )}
          </div>
        ))}
      </Card>

      <div className="slds-m-top_medium">
        <Card title={`On hold: don't touch (${hold.length})`} icon="unmatched">
          {hold.map((t) => (
            <div key={t.account} className="move-row">
              <div style={{ flex: 1 }}>
                <div><strong>{t.account}</strong> <TierBadge tier={t.tier} /> <Badge theme="warning">{t.flag}</Badge></div>
                <div className="slds-text-body_small slds-m-top_xx-small">{t.task}</div>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
