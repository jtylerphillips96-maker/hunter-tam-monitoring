export const teamRollup = [
  { team: "West MM (Kim)", aes: 8, fired: 212, actedOn: 131, ignored: 38, pipeline: 1840000 },
  { team: "Central MM (Ruiz)", aes: 9, fired: 238, actedOn: 122, ignored: 61, pipeline: 1420000 },
  { team: "East MM (Patel)", aes: 8, fired: 197, actedOn: 118, ignored: 29, pipeline: 1610000 },
  { team: "Not yet on (wave 2)", aes: 9, fired: 0, actedOn: 0, ignored: 0, pipeline: 0 },
];

export const bySignal = [
  { signal: "Job change", fired: 96, actedOn: 71, pipeline: 1960000 },
  { signal: "Earnings call", fired: 41, actedOn: 24, pipeline: 880000 },
  { signal: "Hiring surge", fired: 510, actedOn: 276, pipeline: 2030000 },
];

export const cost = {
  // Pilot: 25 live AEs. Customer Flex Credits (1 credit = $0.005) [assumption on unit prices]
  stack: [
    { line: "Vendor events (Apollo, per matched event)", formula: "18,420 events × 10 credits", credits: 184200 },
    { line: "Verify lookups (Exa, per lookup)", formula: "6,110 lookups × 20 credits", credits: 122200 },
    { line: "Act enrichment (contacts, per hit)", formula: "371 accounts × ~200 credits", credits: 74200 },
  ],
  creditsUsed: 380600,
  ceiling: 600000,
  liveAes: 25,
  monitoringPerAe: 7.5,
  bar: 11,
  costPerAccountSurfaced: "$2.94",
  byTier: [
    { tier: "T1", credits: 171000 },
    { tier: "T2", credits: 139000 },
    { tier: "T3", credits: 51000 },
    { tier: "T4", credits: 19600 },
  ],
  vendors: [
    { name: "Apollo", role: "Hiring surges (push) + contacts", status: "Push live", events: "18,420 matched events this month" },
    { name: "Exa", role: "Verify lookups (JDs, bios, press)", status: "Pull · per lookup", events: "6,110 lookups" },
    { name: "Transcript vendor", role: "Earnings calls (on the earnings calendar)", status: "Calendar-driven", events: "1,930 transcripts" },
  ],
  interactionRate: 64,
};
