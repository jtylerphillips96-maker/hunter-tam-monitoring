"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { Icon } from "./slds";

/** Bottom sheet: every task, queue item and account opens here instead of expanding on the page. */
export function BottomSheet({ open, title, subtitle, onClose, children, footer }: { open: boolean; title: string; subtitle?: ReactNode; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <>
      <div className="sheet-backdrop" onClick={onClose} />
      <section className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
        <div className="sheet-grip" aria-hidden="true" />
        <header className="sheet-head">
          <div>
            <h2 id="sheet-title" className="sheet-title">{title}</h2>
            {subtitle && <div className="slds-text-body_small slds-text-color_weak">{subtitle}</div>}
          </div>
          <button className="slds-button slds-button_icon" title="Close" onClick={onClose}>
            <Icon name="close" size="small" className="slds-button__icon" />
            <span className="slds-assistive-text">Close</span>
          </button>
        </header>
        <div className="sheet-body">{children}</div>
        {footer && <footer className="sheet-foot">{footer}</footer>}
      </section>
    </>
  );
}

export function Block({ title, meta, children }: { title: string; meta?: ReactNode; children: ReactNode }) {
  return (
    <section className="block">
      <div className="block-head">
        <h2>{title}</h2>
        {meta && <span className="slds-text-body_small slds-text-color_weak">{meta}</span>}
      </div>
      {children}
    </section>
  );
}

/** One-line row; the whole row opens a bottom sheet. */
export function Row({ lead, title, sub, right, done, onOpen }: { lead?: ReactNode; title: ReactNode; sub?: ReactNode; right?: ReactNode; done?: boolean; onOpen: () => void }) {
  return (
    <button className={`row ${done ? "row-done" : ""}`} onClick={onOpen}>
      {lead && <span className="row-lead">{lead}</span>}
      <span className="row-main">
        <span className="row-title">{done && <Icon name="check" colorClass="slds-icon-text-success" className="slds-m-right_xx-small" />}{title}</span>
        {sub && <span className="row-sub">{sub}</span>}
      </span>
      {right && <span className="row-right">{right}</span>}
      <Icon name="chevronright" />
    </button>
  );
}

export function NextFlow({ href, label }: { href: string; label: string }) {
  return (
    <div className="next-flow">
      <Link className="slds-button slds-button_brand" href={href}>{label} →</Link>
    </div>
  );
}

export function Toast({ msg }: { msg: string | null }) {
  if (!msg) return null;
  return <div className="hunter-toast" role="status">{msg}</div>;
}
