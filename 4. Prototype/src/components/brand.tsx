import type { ReactNode } from "react";


/** Original Hunter mark for this concept (no public Hunter-specific graphic exists; we don't borrow Salesforce marks).
 *  A radar sweep: Hunter watches the whole TAM and points at what changed. */
export function HunterMark({ size = 28, title = "Hunter" }: { size?: number; title?: string }) {
  const id = `hm-${size}`;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" role="img" aria-label={title} className="hunter-mark">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0a84ff" /><stop offset="1" stopColor="#6e3ad6" /></linearGradient>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".9" /></linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill={`url(#${id}-g)`} />
      <circle cx="16" cy="16" r="9.5" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.4" />
      <circle cx="16" cy="16" r="5" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.4" />
      <path d="M16 16 L24.8 11.2 A9.5 9.5 0 0 1 25.5 16 Z" fill={`url(#${id}-s)`} />
      <circle cx="16" cy="16" r="1.8" fill="#fff" />
      <circle cx="22.6" cy="12.8" r="1.7" fill="#fff" />
    </svg>
  );
}

const people: Record<string, { initials: string; bg: string }> = {
  Jordan: { initials: "JL", bg: "linear-gradient(135deg,#ff9f0a,#ff6b3d)" },
  Maya: { initials: "MO", bg: "linear-gradient(135deg,#30d158,#0fa3a3)" },
  Avery: { initials: "AK", bg: "linear-gradient(135deg,#bf5af2,#6e3ad6)" },
  Riley: { initials: "RC", bg: "linear-gradient(135deg,#64d2ff,#0a84ff)" },
  Ana: { initials: "AR", bg: "linear-gradient(135deg,#ff375f,#ff9f0a)" },
  Dev: { initials: "DP", bg: "linear-gradient(135deg,#5e5ce6,#0a84ff)" },
};

/** Who acts on an item: Hunter's mark, or the person's avatar. */
export function Avatar({ who, size = 32 }: { who: string; size?: number }) {
  if (who === "Hunter") return <span className="avatar" title="Hunter did the work" style={{ width: size, height: size }}><HunterMark size={size} /></span>;
  const p = people[who] ?? { initials: who.slice(0, 2).toUpperCase(), bg: "#8e8e93" };
  return <span className="avatar avatar-p" title={who} style={{ width: size, height: size, background: p.bg, fontSize: size * 0.36 }}>{p.initials}</span>;
}

/** Vendor tile in the vendor's brand color. We don't embed third-party logo files we haven't been given. */
export function VendorMark({ name, color, ink = "#fff", size = 28 }: { name: string; color: string; ink?: string; size?: number }) {
  const label = name === "HG Insights" ? "HG" : name === "G2" ? "G2" : name.charAt(0);
  return <span className="vmark" title={name} style={{ width: size, height: size, background: color, color: ink, fontSize: size * (label.length > 1 ? 0.36 : 0.5), borderRadius: size * 0.28 }}>{label}</span>;
}

/** A simple Slack-style glyph for the Connect Slack button */
export function SlackGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="8" y="2" width="4" height="10" rx="2" fill="#36c5f0" />
      <rect x="12" y="8" width="10" height="4" rx="2" fill="#2eb67d" />
      <rect x="12" y="12" width="4" height="10" rx="2" fill="#ecb22e" />
      <rect x="2" y="12" width="10" height="4" rx="2" fill="#e01e5a" />
    </svg>
  );
}

/** Credits always read as money: a yellow pill with a coin. */
export function Coin({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="coin">
      <defs><linearGradient id="coin-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd84d" /><stop offset="1" stopColor="#f0a800" /></linearGradient></defs>
      <circle cx="8" cy="8" r="7.5" fill="url(#coin-g)" />
      <circle cx="8" cy="8" r="5.2" fill="none" stroke="#b97f00" strokeOpacity=".55" strokeWidth="1.1" />
      <path d="M8 5.2v5.6M6.6 6.4h2.1a1 1 0 0 1 0 2H7.3a1 1 0 0 0 0 2h2.1" fill="none" stroke="#9a6a00" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}
export function Credits({ children }: { children: ReactNode }) {
  return <span className="credits"><Coin />{children}</span>;
}

/** A person, shown as an icon rather than initials */
export function PersonIcon({ size = 44 }: { size?: number }) {
  return (
    <span className="person-ic" style={{ width: size, height: size }} aria-hidden="true">
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24"><circle cx="12" cy="8.2" r="4.2" fill="currentColor" /><path d="M3.8 21c.9-4.3 4.2-6.8 8.2-6.8s7.3 2.5 8.2 6.8" fill="currentColor" /></svg>
    </span>
  );
}
