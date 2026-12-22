/** RevOps: Navan's closed-won history and the calibration samples. All accounts are fictional.
 *  Volumes are re-anchored on 24 months of mid-market wins [assumption]: Navan publicly cites 10,000+ customers. */
export const winStats = { wins: 2340, months: 24, calls: "186K", emails: "1.9M", publicWins: 610, medianDays: 38 };

export type SigKey = "job" | "earnings" | "hiring" | "leader" | "expansion";
export const sigNames: Record<SigKey, string> = { job: "Champion job change", earnings: "Earnings call theme", hiring: "Hiring surge", leader: "New finance leader", expansion: "Office expansion" };

/** How often each signal came before a win (90 days before the opp) */
export const analysis = [
  { key: "earnings", name: "Earnings call theme", pct: 74, base: "of 610 public wins", keep: "core" },
  { key: "hiring", name: "Hiring surge (finance ops, field)", pct: 42, base: "of 2,340 wins", keep: "core" },
  { key: "job", name: "Champion job change", pct: 34, base: "of 2,340 wins", keep: "core" },
  { key: "leader", name: "New finance leader", pct: 21, base: "of 2,340 wins", keep: "pilot" },
  { key: "expansion", name: "Office expansion", pct: 9, base: "of 2,340 wins", keep: "pilot" },
  { key: "funding", name: "Funding round", pct: 6, base: "of 2,340 wins", keep: "drop" },
  { key: "intent", name: "Website intent spike", pct: 3, base: "of 2,340 wins", keep: "drop" },
] as const;

export const wonRows: { name: string; won: string; size: string; amount: string; sigs: SigKey[] }[] = [
  { name: "Brightline Logistics", won: "Mar 2026", size: "2,100", amount: "$180K", sigs: ["job", "hiring"] },
  { name: "Ardent Foods", won: "Feb 2026", size: "3,400", amount: "$220K", sigs: ["hiring", "earnings"] },
  { name: "Corbel Systems", won: "Jan 2026", size: "1,200", amount: "$95K", sigs: ["job"] },
  { name: "Lumen Freight", won: "Nov 2025", size: "900", amount: "$70K", sigs: ["job", "leader"] },
  { name: "Fernway Analytics", won: "Oct 2025", size: "650", amount: "$60K", sigs: ["hiring"] },
  { name: "Halden Medical", won: "Sep 2025", size: "4,800", amount: "$310K", sigs: ["earnings", "leader"] },
  { name: "Kitebird Travel Co", won: "Aug 2025", size: "1,500", amount: "$120K", sigs: ["expansion", "hiring"] },
  { name: "Marlow Energy", won: "Jul 2025", size: "2,700", amount: "$200K", sigs: ["earnings"] },
  { name: "Quintet Software", won: "Jun 2025", size: "800", amount: "$65K", sigs: [] },
  { name: "Riverbend Clinics", won: "May 2025", size: "1,900", amount: "$140K", sigs: ["leader", "hiring"] },
  { name: "Sutter & Vale", won: "Apr 2025", size: "1,100", amount: "$90K", sigs: ["job"] },
  { name: "Tamsin Robotics", won: "Mar 2025", size: "1,300", amount: "$110K", sigs: ["earnings", "job"] },
];

export type Marker = { key: SigKey; day: number; text: string; flagged?: boolean };
export type Sample = { name: string; amount: string; opp: number; markers: Marker[]; note?: string };

/** Calibration rounds: 5 sample wins each, with signals on a 120-day timeline before close */
export const rounds: Sample[][] = [
  [
    { name: "Brightline Logistics", amount: "$180K", opp: 52, markers: [{ key: "job", day: 96, text: "Priya Raman joined from a customer" }, { key: "hiring", day: 70, text: "5 finance ops roles (2.5×)" }] },
    { name: "Ardent Foods", amount: "$220K", opp: 40, markers: [{ key: "hiring", day: 104, text: "40 store roles (2.1×)", flagged: true }, { key: "earnings", day: 66, text: "CFO: “one travel and expense platform”" }] },
    { name: "Corbel Systems", amount: "$95K", opp: 35, markers: [{ key: "job", day: 81, text: "Champion joined as Controller" }] },
    { name: "Halden Medical", amount: "$310K", opp: 48, markers: [{ key: "leader", day: 110, text: "New CFO started" }, { key: "earnings", day: 74, text: "CFO named a T&E cut with a date" }] },
    { name: "Kitebird Travel Co", amount: "$120K", opp: 30, markers: [{ key: "expansion", day: 90, text: "2 new offices announced" }, { key: "hiring", day: 58, text: "Field sales roles (2.3×)" }] },
  ],
  [
    { name: "Lumen Freight", amount: "$70K", opp: 33, markers: [{ key: "leader", day: 88, text: "New VP Finance started" }, { key: "job", day: 61, text: "Marcus Bell joined from a customer" }] },
    { name: "Marlow Energy", amount: "$200K", opp: 44, markers: [{ key: "earnings", day: 79, text: "CFO: “consolidate spend tools this year”" }] },
    { name: "Riverbend Clinics", amount: "$140K", opp: 39, markers: [{ key: "leader", day: 101, text: "New Controller started" }, { key: "hiring", day: 63, text: "AP roles (3×), JD names a T&E tool" }] },
    { name: "Tamsin Robotics", amount: "$110K", opp: 36, markers: [{ key: "earnings", day: 92, text: "CEO named in-person offsites" }, { key: "job", day: 55, text: "Power user joined from a customer" }] },
    { name: "Pinehurst Retail", amount: "$85K", opp: 28, note: "Seasonal store hiring now excluded, per your feedback", markers: [{ key: "job", day: 64, text: "Admin joined from a customer" }] },
  ],
];

export const roundFeedback = [
  ["Ardent's store hiring was seasonal, not a signal", "Count new CFOs and controllers as their own signal", "Looks right"],
  ["Looks right"],
];

/** Which data source each signal needs. Subscribing is per org, billed in Flex Credits, no vendor contract. */
export const sourcesFor = [
  { vendor: "Apollo", feed: "People updates (push)", signals: "Champion job changes · New finance leader", price: "10 credits per matched event" },
  { vendor: "Apollo", feed: "Job postings (push)", signals: "Hiring surges", price: "10 credits per matched event" },
  { vendor: "Transcript vendor", feed: "Earnings calendar + transcripts", signals: "Earnings calls", price: "15 credits per transcript" },
  { vendor: "Exa", feed: "News and web lookups", signals: "Office expansion · verification", price: "20 credits per lookup" },
];

export const recentArtifacts = [
  { title: "West MM daily brief", meta: "v3 · published", tone: "blue" },
  { title: "Q3 territory plan", meta: "Oct 2 · 400 books", tone: "green" },
  { title: "Pipeline from signals · leadership", meta: "Dec 1 · monthly", tone: "violet" },
];
