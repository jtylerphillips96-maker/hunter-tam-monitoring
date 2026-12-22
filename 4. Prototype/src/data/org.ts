export const org = {
  seller: "Navan",
  tamSize: 200000,
  books: 400,
  vendor: "Apollo",
  tiers: [
    { tier: 1, share: "Top 5%", accounts: 10000, depth: "Push + verify + highest caps", focus: "Can reach Focus today" },
    { tier: 2, share: "5–25%", accounts: 40000, depth: "Push + verify", focus: "Can reach Focus today" },
    { tier: 3, share: "25–50%", accounts: 50000, depth: "Push + verify only", focus: "SDR queue" },
    { tier: 4, share: "Bottom 50%", accounts: 100000, depth: "Push only", focus: "SDR queue" },
  ],
  retro: {
    wins: 12,
    lookback: "Opps created Oct 29 – Dec 18, so each has ≥40 days of the 90-day vendor history behind it. Ask vendors for 90 days + one sales cycle to widen this",
    findings: [
      { signal: "Champion job change", seen: 4, note: "4 of 12 wins had a former champion join first, a median of 41 days before the opp" },
      { signal: "Earnings-call theme", seen: 3, note: "3 of 4 public wins named a T&E or tool-consolidation initiative before the opp" },
      { signal: "Hiring surge", seen: 5, note: "5 of 12 wins had a surge in finance ops or field roles first" },
    ],
    cycle: "Median 38 days from first signal to opp creation",
  },
  inferred: [
    { label: "Earnings themes", value: "Live: Control T&E spend · Consolidate travel & expense tools · Bring teams together in person. Below the 80% gate: Automate the finance close", from: "Won-deal conversations where buyers said why they bought" },
    { label: "Champions to watch", value: "1,240 people at 380 customers", from: "Usage, meetings, sentiment and recency" },
    { label: "Relevant functions", value: "Field sales / CS · Finance ops / AP / controller · People & workplace", from: "Titles on won deals" },
    { label: "Sales cycle", value: "38 days, first signal → opp", from: "Opp history (sets the eval replay window)" },
  ],
  guardrails: {
    revops: [
      "Signals, thresholds and themes",
      "Tiers (Hunter suggests upgrades weekly)",
      "Anything customer-facing needs the user's approval",
      "Flex Credit caps per account by tier, and the org ceiling",
      "Auto-update of low-risk CRM fields: off",
    ],
    ae: [
      "Where the brief arrives: Salesforce, Slack, email, mobile",
      "Delivery time (default 7:30 local)",
      "Feedback: dismiss · not now · wrong person · promote · Hold on, I know something",
      "“Dig deeper,” priced before it runs (5,000 credits a month)",
    ],
  },
  caps: [
    { tier: "T1", verify: 400, act: 1000 },
    { tier: "T2", verify: 200, act: 400 },
    { tier: "T3", verify: 100, act: 200 },
    { tier: "T4", verify: 0, act: 0 },
  ],
  estimate: {
    monitoringPerAe: 7.5,
    bar: 11,
    enrichmentMonthlyCredits: 5900000,
    ceilingCredits: 8000000,
  },
};
