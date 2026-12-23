import type { ReactNode } from "react";
import type { Receipt, Strength, Tier } from "@/data/types";

type IconProps = { sprite?: "utility" | "standard"; name: string; size?: "x-small" | "small" | "medium"; className?: string; colorClass?: string };

export function Icon({ sprite = "utility", name, size = "x-small", className = "", colorClass }: IconProps) {
  const base = sprite === "utility" ? `slds-icon slds-icon_${size} ${colorClass ?? "slds-icon-text-default"}` : `slds-icon slds-icon_${size}`;
  return (
    <svg className={`${base} ${className}`} aria-hidden="true">
      <use href={`/slds/assets/icons/${sprite}-sprite/svg/symbols.svg#${name}`} />
    </svg>
  );
}

export function StandardIcon({ name, size = "small" }: { name: string; size?: "small" | "medium" }) {
  return (
    <span className={`slds-icon_container slds-icon-standard-${name.replace(/_/g, "-")}`}>
      <Icon sprite="standard" name={name} size={size} />
    </span>
  );
}

export function Card({ title, icon, actions, children, footer, className = "" }: { title: ReactNode; icon?: string; actions?: ReactNode; children: ReactNode; footer?: ReactNode; className?: string }) {
  return (
    <article className={`slds-card ${className}`}>
      <div className="slds-card__header slds-grid">
        <header className="slds-media slds-media_center slds-has-flexi-truncate">
          {icon && <div className="slds-media__figure"><StandardIcon name={icon} /></div>}
          <div className="slds-media__body">
            <h2 className="slds-card__header-title">{title}</h2>
          </div>
          {actions && <div className="slds-no-flex">{actions}</div>}
        </header>
      </div>
      <div className="slds-card__body slds-card__body_inner">{children}</div>
      {footer && <footer className="slds-card__footer">{footer}</footer>}
    </article>
  );
}

export function Badge({ children, theme }: { children: ReactNode; theme?: "success" | "warning" | "error" | "inverse" | "lightest" }) {
  const cls = theme === "inverse" ? "slds-badge_inverse" : theme === "lightest" ? "slds-badge_lightest" : theme ? `slds-theme_${theme}` : "";
  return <span className={`slds-badge ${cls}`}>{children}</span>;
}

export function StrengthBadge({ strength, label }: { strength: Strength; label?: string }) {
  const theme = strength === "Strong" ? "success" : strength === "Medium" ? "warning" : "lightest";
  const pts = strength === "Strong" ? "Full points" : strength === "Medium" ? "Half points" : "No points";
  return <Badge theme={theme}>{label ? `${label} · ${pts}` : pts}</Badge>;
}

export function TierBadge({ tier }: { tier: Tier }) {
  return <Badge theme={tier <= 2 ? "inverse" : "lightest"}>Tier {tier}</Badge>;
}

export function ReceiptLine({ receipt, onView }: { receipt: Receipt; onView?: () => void }) {
  return (
    <div className="receipt slds-text-body_small slds-text-color_weak">
      <Icon name="description" className="slds-m-right_xx-small" />
      <span className="slds-text-title_bold">Receipt: </span>
      {receipt.source} · {receipt.date} · {receipt.description} ·{" "}
      <span className={receipt.confirmed ? "confirmed" : "unconfirmed"} title={receipt.confirmed ? "Confirmed: at least two sources agree, or Hunter verified it" : "Unconfirmed: sources disagree; outreach is held"}>{receipt.confirmed ? "Confirmed" : "Unconfirmed"}</span>
      {onView && (
        <>
          {" · "}
          <button className="slds-button" onClick={onView}>view</button>
        </>
      )}
    </div>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="slds-pill slds-m-right_xx-small slds-m-bottom_xx-small">
      <span className="slds-pill__label">{children}</span>
    </span>
  );
}

export function ProgressBar({ value, label }: { value: number; label?: string }) {
  return (
    <div>
      {label && <div className="slds-text-body_small slds-m-bottom_xx-small">{label}</div>}
      <div className="slds-progress-bar slds-progress-bar_large" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} role="progressbar">
        <span className="slds-progress-bar__value" style={{ width: `${Math.min(value, 100)}%` }} />
      </div>
    </div>
  );
}

export function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div className="slds-notify_container">
      <div className="slds-notify slds-notify_toast slds-theme_success" role="status">
        <span className="slds-icon_container slds-m-right_small"><Icon name="success" size="small" colorClass="slds-icon-text-default" className="slds-icon_inverse" /></span>
        <div className="slds-notify__content"><h2 className="slds-text-heading_small">{message}</h2></div>
        <div className="slds-notify__close">
          <button className="slds-button slds-button_icon slds-button_icon-inverse" title="Close" onClick={onClose}>
            <Icon name="close" size="small" className="slds-button__icon slds-icon_inverse" />
            <span className="slds-assistive-text">Close</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function Modal({ title, children, onClose, footer }: { title: string; children: ReactNode; onClose: () => void; footer: ReactNode }) {
  return (
    <>
      <section role="dialog" aria-modal="true" aria-labelledby="modal-title" className="slds-modal slds-fade-in-open">
        <div className="slds-modal__container">
          <button className="slds-button slds-button_icon slds-modal__close slds-button_icon-inverse" title="Close" onClick={onClose}>
            <Icon name="close" size="small" className="slds-button__icon slds-button__icon_large" />
            <span className="slds-assistive-text">Close</span>
          </button>
          <div className="slds-modal__header"><h1 id="modal-title" className="slds-modal__title slds-hyphenate">{title}</h1></div>
          <div className="slds-modal__content slds-p-around_medium">{children}</div>
          <div className="slds-modal__footer">{footer}</div>
        </div>
      </section>
      <div className="slds-backdrop slds-backdrop_open" role="presentation" />
    </>
  );
}

export function PageHeader({ icon, eyebrow, title, meta, actions }: { icon: string; eyebrow: string; title: string; meta?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="slds-page-header slds-m-bottom_medium">
      <div className="slds-page-header__row">
        <div className="slds-page-header__col-title">
          <div className="slds-media">
            <div className="slds-media__figure"><StandardIcon name={icon} size="medium" /></div>
            <div className="slds-media__body">
              <div className="slds-page-header__name-title">
                <span className="slds-text-title_caps">{eyebrow}</span>
                <h1 className="slds-page-header__title slds-truncate">{title}</h1>
              </div>
              {meta && <p className="slds-page-header__name-meta slds-m-top_xx-small">{meta}</p>}
            </div>
          </div>
        </div>
        {actions && <div className="slds-page-header__col-actions"><div className="slds-page-header__controls">{actions}</div></div>}
      </div>
    </div>
  );
}

export function Assumption() {
  return <span className="assumption">[assumption]</span>;
}

export function PersonaBar({ name, role, needs }: { name: string; role: string; needs: string; icon?: string }) {
  return (
    <p className="persona-bar slds-text-body_small slds-m-bottom_small">
      <span className="slds-text-title_caps">Viewing as {role}:</span> <strong>{name}</strong>. <span className="slds-text-color_weak">{needs}</span>
    </p>
  );
}
