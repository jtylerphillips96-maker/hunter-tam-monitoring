export const jobChange = {
  customers: [
    { rank: 1, label: "Active, healthy customers", on: true },
    { rank: 2, label: "Recently won (last 12 months)", on: true },
    { rank: 3, label: "Closed-lost with a strong champion", on: true },
    { rank: 4, label: "Active, at risk (flagged)", on: true },
    { rank: 5, label: "Churned (off by default)", on: false },
  ],
  relationships: [
    { role: "Champion", weight: "Highest" },
    { role: "Power user / admin", weight: "High" },
    { role: "Economic buyer", weight: "Medium" },
    { role: "Evaluator", weight: "Low" },
    { role: "Light touch (one webinar, one email)", weight: "Doesn't count" },
  ],
  strengthInputs: ["Product usage (#1)", "Number of meetings", "Call sentiment", "Relationship to our team", "Recency"],
  roleRules: [
    { label: "Function", value: "Same function, or one that buys from Navan (from won deals)", weight: "Critical" },
    { label: "Time in new role", value: "Days 0–90 from the start date; intro ask from ~day 14; peak 30–60", weight: "Critical" },
    { label: "Seniority", value: "Hard to read from titles", weight: "Low" },
  ],
  destination: [
    { rule: "In the TAM and in a book", result: "Counts" },
    { rule: "Open opp at the new company", result: "Counts · framed “multi-thread / de-risk”" },
    { rule: "Already a Navan customer", result: "Doesn't count (v1)" },
    { rule: "Outside the TAM", result: "TAM-gap count for RevOps only" },
  ],
};

export const earnings = {
  themes: [
    { name: "Control T&E spend", accuracy: 88 },
    { name: "Consolidate travel & expense tools", accuracy: 86 },
    { name: "Bring teams together in person", accuracy: 81 },
    { name: "Automate the finance close", accuracy: 74 },
  ],
  gate: 80,
  qualifying: {
    company: "Meridian Freight Systems",
    call: "Q3 FY26 earnings call · Nov 6 · Q&A",
    speaker: "Dana Whitfield, CFO",
    parts: [
      { t: "We're spending roughly ", h: false },
      { t: "$40 million a year on T&E across 14 countries", h: true },
      { t: ", and after two acquisitions ", h: false },
      { t: "we're running three booking tools and two expense systems", h: true },
      { t: ". This quarter ", h: false },
      { t: "we kicked off a consolidation program", h: true },
      { t: ". Our target is ", h: false },
      { t: "a 15% reduction in T&E by the end of FY27", h: true },
      { t: ", and ", h: false },
      { t: "we expect to select a single partner in Q1", h: true },
      { t: ".", h: false },
    ],
    why: ["Named initiative: consolidation program", "Number: $40M, 15%", "Date: end of FY27, partner in Q1", "Owner: the CFO, on the record"],
  },
  nearMiss: {
    company: "Meridian Freight Systems",
    call: "Q3 FY26 earnings call · Nov 6 · Prepared remarks",
    speaker: "CEO",
    text: "Travel costs normalized this quarter and came in line with plan. We remain disciplined on SG&A across the business.",
    why: ["Passing mention", "No initiative, owner or date", "Not surfaced"],
  },
};

export const hiring = {
  functions: ["Field sales / CS", "Finance ops / AP / controller", "People & workplace"],
  tests: [
    { name: "Relevant function", rule: "Postings in the functions above (from won deals). Seniority is secondary." },
    { name: "Fresh", rule: "Posted ≤30 days and still open. Reposts collapse to the original date. Seasonal roles are filtered out." },
    { name: "More than usual", rule: "≥2× the account's own 90-day average in those functions." },
    { name: "Size floor", rule: "≥3 under 1K employees · ≥5 under 10K · ≥10 above." },
    { name: "Need in the JD", rule: "Hunter reads the job descriptions for responsibilities tied to Navan." },
  ],
  baseline: [
    { week: "Sep", n: 2 },
    { week: "Oct", n: 2 },
    { week: "Nov", n: 2 },
    { week: "Dec", n: 6 },
  ],
  jdLines: [
    { text: "Own the global T&E policy and lead selection of a new travel and expense platform", match: true, note: "Names the need → Strong" },
    { text: "50–70% travel across EMEA", match: true, note: "Implies the need" },
    { text: "Consolidate reporting across three acquired entities' AP systems", match: true, note: "Implies tool consolidation" },
    { text: "Experience with Excel; strong communicator", match: false, note: "Generic, ignored" },
  ],
};
