/** RevOps: Navan's closed-won history and the calibration samples. All accounts are fictional.
 *  Volumes are re-anchored on 6 months of mid-market wins [assumption]: Navan publicly cites 10,000+ customers. */
export const winStats = { wins: 585, months: 6, calls: "46K", emails: "480K", publicWins: 152, medianDays: 38, window: 90 };

export type SigKey = "job" | "earnings" | "hiring" | "leader" | "expansion";
export const sigNames: Record<SigKey, string> = { job: "Champion job change", earnings: "Earnings call theme", hiring: "Hiring surge", leader: "New finance leader", expansion: "Office expansion" };

/** Vendors the org already has through the Data Vendor Gateway (shown while Hunter checks today's signals) */
export const haveVendors = [
  { name: "ZoomInfo", color: "#e4002b", gives: "Intent, firmographics, contacts" },
  { name: "Demandbase", color: "#5a2be6", gives: "Intent, buying groups" },
  { name: "Apollo", color: "#f5c300", ink: "#1d1d1f", gives: "People updates, job postings, contacts" },
];

/** Every signal as a share of ALL wins, present within 90 days before close, ranked */
export const analysis = [
  { key: "hiring", name: "Hiring surge (finance ops, field)", pct: 42, pts: 34, keep: "core", note: "" },
  { key: "job", name: "Champion job change", pct: 34, pts: 27, keep: "core", note: "" },
  { key: "leader", name: "New finance leader", pct: 21, pts: 17, keep: "pilot", note: "" },
  { key: "earnings", name: "Earnings call theme", pct: 19, pts: 15, keep: "core", note: "" },
  { key: "expansion", name: "Office expansion", pct: 9, pts: 7, keep: "pilot", note: "" },
  { key: "funding", name: "Funding round", pct: 6, pts: 0, keep: "drop", note: "" },
  { key: "intent", name: "Website intent spike", pct: 3, pts: 0, keep: "drop", note: "" },
] as const;

/** The signal model: rates accounts High (act now), Medium (act soon) or Low (watch). No number is shown to anyone.
 *  Prototype stand-in for what the model learns from wins: core signals and combinations decide the rating [assumption]. */
export type Rating = "High" | "Medium" | "Low";
const core: SigKey[] = ["hiring", "job", "earnings"];
export const rateWin = (keys: SigKey[]): Rating => {
  const k = [...new Set(keys)]; const c = k.filter((x) => core.includes(x)).length;
  return c >= 2 || (c >= 1 && k.length >= 3) ? "High" : c >= 1 || k.length >= 2 ? "Medium" : "Low";
};
export const modelStats = { sample: 400, recallHigh: 91, precisionHigh: 68 };
export const combos = [
  { combo: "Hiring surge + champion job change", share: 31, rating: "High" as Rating },
  { combo: "Any 3 signals within 30 days", share: 22, rating: "High" as Rating },
  { combo: "Earnings theme + hiring surge", share: 14, rating: "High" as Rating },
  { combo: "One core signal with a named need", share: 18, rating: "Medium" as Rating },
  { combo: "New finance leader or office expansion alone", share: 9, rating: "Low" as Rating },
];

export type SigHit = { key: SigKey; days: number; source: string; text: string };
export type WonRow = { name: string; industry: string; size: string; deal: string; won: string; hits: SigHit[] };

export const wonRows: WonRow[] = [
  { name: "Ridgeway Freight", industry: "Logistics", size: "2,100", deal: "$180K", won: "Nov 2026", hits: [{ key: "job", days: 66, source: "Apollo", text: "Former champion joined as VP Finance" }, { key: "hiring", days: 70, source: "Apollo job postings", text: "5 finance ops roles (2.5×)" }, { key: "leader", days: 95, source: "ZoomInfo", text: "New Controller started" }, { key: "expansion", days: 118, source: "Exa (news)", text: "Opened a Dallas hub" }] },
  { name: "Ardent Foods", industry: "Food manufacturing", size: "3,400", deal: "$220K", won: "Nov 2026", hits: [{ key: "hiring", days: 84, source: "Apollo job postings", text: "6 AP roles (2.2×)" }, { key: "earnings", days: 66, source: "Earnings call", text: "CFO: “one travel and expense platform”" }, { key: "job", days: 88, source: "Apollo", text: "Power user joined from a customer" }, { key: "leader", days: 120, source: "ZoomInfo", text: "New VP Finance started" }] },
  { name: "Cobalt Ledger", industry: "Software", size: "1,200", deal: "$95K", won: "Oct 2026", hits: [{ key: "job", days: 81, source: "Apollo", text: "Champion joined as Controller" }, { key: "hiring", days: 70, source: "Apollo job postings", text: "4 AP roles (2.1×)" }, { key: "expansion", days: 100, source: "Exa (news)", text: "New Austin office" }] },
  { name: "Larch Transit", industry: "Logistics", size: "900", deal: "$70K", won: "Oct 2026", hits: [{ key: "leader", days: 88, source: "ZoomInfo", text: "New VP Finance started" }, { key: "job", days: 61, source: "Apollo", text: "Champion joined from a customer" }, { key: "hiring", days: 70, source: "Apollo job postings", text: "Field roles (2.2×)" }] },
  { name: "Fernway Analytics", industry: "Software", size: "650", deal: "$60K", won: "Sep 2026", hits: [{ key: "hiring", days: 52, source: "Apollo job postings", text: "Field sales roles (2.4×)" }] },
  { name: "Halden Medical", industry: "Healthcare", size: "4,800", deal: "$310K", won: "Sep 2026", hits: [{ key: "leader", days: 89, source: "ZoomInfo", text: "New CFO started" }, { key: "earnings", days: 74, source: "Earnings call", text: "CFO named a T&E cut with a date" }, { key: "hiring", days: 60, source: "Apollo job postings", text: "8 finance ops roles (2.6×)" }, { key: "job", days: 120, source: "Apollo", text: "Champion joined from a customer" }] },
  { name: "Kitebird Travel Co", industry: "Hospitality", size: "1,500", deal: "$120K", won: "Aug 2026", hits: [{ key: "expansion", days: 85, source: "Exa (news)", text: "2 new offices announced" }, { key: "hiring", days: 58, source: "Apollo job postings", text: "Field sales roles (2.3×)" }, { key: "job", days: 64, source: "Apollo", text: "Admin joined from a customer" }, { key: "leader", days: 100, source: "ZoomInfo", text: "New CFO started" }] },
  { name: "Marlow Energy", industry: "Energy", size: "2,700", deal: "$200K", won: "Aug 2026", hits: [{ key: "earnings", days: 79, source: "Earnings call", text: "CFO: “consolidate spend tools this year”" }, { key: "hiring", days: 62, source: "Apollo job postings", text: "AP roles (2.4×)" }, { key: "leader", days: 110, source: "ZoomInfo", text: "New Controller started" }] },
  { name: "Quintet Software", industry: "Software", size: "800", deal: "$65K", won: "Jul 2026", hits: [] },
  { name: "Riverbend Clinics", industry: "Healthcare", size: "1,900", deal: "$140K", won: "Jul 2026", hits: [{ key: "leader", days: 86, source: "ZoomInfo", text: "New Controller started" }, { key: "hiring", days: 63, source: "Apollo job postings", text: "AP roles (3×); JD names a T&E tool" }, { key: "job", days: 90, source: "Apollo", text: "Power user joined from a customer" }] },
  { name: "Sutter & Vale", industry: "Professional services", size: "1,100", deal: "$90K", won: "Jul 2026", hits: [{ key: "job", days: 55, source: "Apollo", text: "Power user joined from a customer" }] },
  { name: "Tamsin Robotics", industry: "Manufacturing", size: "1,300", deal: "$110K", won: "Jun 2026", hits: [{ key: "earnings", days: 82, source: "Earnings call", text: "CEO named in-person offsites" }, { key: "job", days: 55, source: "Apollo", text: "Power user joined from a customer" }, { key: "expansion", days: 95, source: "Exa (news)", text: "2 new plants announced" }, { key: "hiring", days: 70, source: "Apollo job postings", text: "Ops roles (2.0×)" }] },
];

export type Marker = { key: SigKey; day: number; text: string; source: string; flagged?: boolean };
export type Sample = { name: string; industry: string; size: string; amount: string; opp: number; markers: Marker[]; note?: string };

/** Calibration rounds: 5 sample wins each, reviewed one at a time on a 120-day timeline before close */
export const rounds: Sample[][] = [
  [
    { name: "Ridgeway Freight", industry: "Logistics", size: "2,100", amount: "$180K", opp: 52, markers: [{ key: "job", day: 66, source: "Apollo", text: "Former champion joined as VP Finance" }, { key: "hiring", day: 70, source: "Apollo job postings", text: "5 finance ops roles (2.5×)" }, { key: "leader", day: 95, source: "ZoomInfo", text: "New Controller started" }, { key: "expansion", day: 118, source: "Exa (news)", text: "Opened a Dallas hub" }] },
    { name: "Ardent Foods", industry: "Food manufacturing", size: "3,400", amount: "$220K", opp: 40, markers: [{ key: "hiring", day: 104, source: "Apollo job postings", text: "40 store roles (2.1×)", flagged: true }, { key: "earnings", day: 66, source: "Earnings call", text: "CFO: “one travel and expense platform”" }, { key: "job", day: 88, source: "Apollo", text: "Power user joined from a customer" }, { key: "leader", day: 120, source: "ZoomInfo", text: "New VP Finance started" }] },
    { name: "Cobalt Ledger", industry: "Software", size: "1,200", amount: "$95K", opp: 35, markers: [{ key: "job", day: 81, source: "Apollo", text: "Champion joined as Controller" }, { key: "hiring", day: 70, source: "Apollo job postings", text: "4 AP roles (2.1×)" }, { key: "expansion", day: 100, source: "Exa (news)", text: "New Austin office" }] },
    { name: "Halden Medical", industry: "Healthcare", size: "4,800", amount: "$310K", opp: 48, markers: [{ key: "leader", day: 89, source: "ZoomInfo", text: "New CFO started" }, { key: "earnings", day: 74, source: "Earnings call", text: "CFO named a T&E cut with a date" }, { key: "hiring", day: 60, source: "Apollo job postings", text: "8 finance ops roles (2.6×)" }, { key: "job", day: 120, source: "Apollo", text: "Champion joined from a customer" }] },
    { name: "Kitebird Travel Co", industry: "Hospitality", size: "1,500", amount: "$120K", opp: 30, markers: [{ key: "expansion", day: 85, source: "Exa (news)", text: "2 new offices announced" }, { key: "hiring", day: 58, source: "Apollo job postings", text: "Field sales roles (2.3×)" }, { key: "job", day: 64, source: "Apollo", text: "Admin joined from a customer" }, { key: "leader", day: 100, source: "ZoomInfo", text: "New CFO started" }] },
  ],
  [
    { name: "Larch Transit", industry: "Logistics", size: "900", amount: "$70K", opp: 33, markers: [{ key: "leader", day: 88, source: "ZoomInfo", text: "New VP Finance started" }, { key: "job", day: 61, source: "Apollo", text: "Champion joined from a customer" }, { key: "hiring", day: 70, source: "Apollo job postings", text: "Field roles (2.2×)" }] },
    { name: "Marlow Energy", industry: "Energy", size: "2,700", amount: "$200K", opp: 44, markers: [{ key: "earnings", day: 79, source: "Earnings call", text: "CFO: “consolidate spend tools this year”" }, { key: "hiring", day: 62, source: "Apollo job postings", text: "AP roles (2.4×)" }, { key: "leader", day: 110, source: "ZoomInfo", text: "New Controller started" }] },
    { name: "Riverbend Clinics", industry: "Healthcare", size: "1,900", amount: "$140K", opp: 39, markers: [{ key: "leader", day: 86, source: "ZoomInfo", text: "New Controller started" }, { key: "hiring", day: 63, source: "Apollo job postings", text: "AP roles (3×); JD names a T&E tool" }, { key: "job", day: 90, source: "Apollo", text: "Power user joined from a customer" }] },
    { name: "Tamsin Robotics", industry: "Manufacturing", size: "1,300", amount: "$110K", opp: 36, markers: [{ key: "earnings", day: 82, source: "Earnings call", text: "CEO named in-person offsites" }, { key: "job", day: 55, source: "Apollo", text: "Power user joined from a customer" }, { key: "expansion", day: 95, source: "Exa (news)", text: "2 new plants announced" }, { key: "hiring", day: 70, source: "Apollo job postings", text: "Ops roles (2.0×)" }] },
    { name: "Pinehurst Retail", industry: "Retail", size: "2,200", amount: "$85K", opp: 28, note: "Seasonal store hiring now excluded, per your feedback", markers: [{ key: "job", day: 64, source: "Apollo", text: "Admin joined from a customer" }] },
  ],
];

export const roundFeedback = [
  ["Ardent's store hiring was seasonal, not a signal", "Count new CFOs and controllers as their own signal", "Looks right"],
  ["Looks right"],
];

/** Data sources by signal. Apollo, ZoomInfo and Demandbase are already connected; Exa and Quartr are new. */
export type Source = { id: string; vendor: string; color: string; ink?: string; feed: string; signals: string; price: string; have: boolean; terms?: string[] };
export const sources: Source[] = [
  { id: "apollo", vendor: "Apollo", color: "#f5c300", ink: "#1d1d1f", feed: "People updates + job postings (push) · setup history paid by Salesforce (free preview)", signals: "Job changes · New finance leader · Hiring surges", price: "10 credits per matched event", have: true },
  { id: "zoominfo", vendor: "ZoomInfo", color: "#e4002b", feed: "Firmographics, exec changes, intent", signals: "New finance leader · ranking", price: "10 credits per matched exec change", have: true },
  { id: "demandbase", vendor: "Demandbase", color: "#5a2be6", feed: "Intent + buying groups", signals: "Ranking · buying group for each account", price: "2 credits per account refresh", have: true },
  { id: "exa", vendor: "Exa", color: "#1f3dff", feed: "News and web lookups", signals: "Office expansion · verifying T1–2 signals", price: "20 credits per lookup", have: false,
    terms: ["Pay per lookup in Flex Credits; no minimum, no annual contract", "Hunter sends a company name or domain and a query; no CRM data", "Results cached 30 days in your org; Exa keeps query logs 30 days", "Cancel any time from RevOps settings"] },
  { id: "quartr", vendor: "Quartr", color: "#111", feed: "Earnings calendar + live transcripts (18,000+ companies)", signals: "Earnings call themes", price: "15 credits per transcript", have: false,
    terms: ["Pay per transcript in Flex Credits on the earnings calendar; no seat fees", "Hunter sends only tickers on your TAM; no CRM data", "Transcripts stored in your org; quotes shown with a link to the source", "Not yet a Gateway partner: onboarding needed [assumption]", "Cancel any time from RevOps settings"] },
];

/** Monthly cost estimate before anything runs. Signals bill to the org; contact enrichment comes out of each AE's cap [assumption] */
export const costEstimate = [
  { line: "Apollo events, filtered to your buying functions", credits: 1500000, group: "org" },
  { line: "ZoomInfo exec changes (new finance leaders)", credits: 200000, group: "org" },
  { line: "Demandbase intent + buying groups (T1 only, weekly)", credits: 100000, group: "org" },
  { line: "Exa lookups (expansion + verifying T1–2 only)", credits: 600000, group: "org" },
  { line: "Quartr transcripts (4,800 public accounts, quarterly)", credits: 300000, group: "org" },
  { line: "Contacts for act-today accounts only", credits: 900000, group: "ae" },
];

/** "Find more signals": suggestions tied to new Gateway vendors [assumption on lift] */
export const moreSignals = [
  { name: "Competitor contract renewal", vendor: "HG Insights", why: "Accounts using a competing T&E tool, 90–120 days before renewal", lift: "Seen in 11% of wins" },
  { name: "T&E software research", vendor: "G2", why: "Teams comparing travel and expense tools on G2 this month", lift: "Seen in 8% of wins" },
  { name: "Champion tracking at scale", vendor: "UserGems", why: "Covers past users beyond your top 1,240 champions", lift: "+30% more job changes caught" },
];

export const recentArtifacts = [
  { title: "West MM daily brief", meta: "v3 · published", tone: "blue" },
  { title: "Q3 territory plan", meta: "Oct 2 · 400 books", tone: "green" },
  { title: "Pipeline from signals · leadership", meta: "Dec 1 · monthly", tone: "violet" },
];
