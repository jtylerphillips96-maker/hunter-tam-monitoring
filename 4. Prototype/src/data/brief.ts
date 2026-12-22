import type { Brief, SdrTask } from "./types";

export const aeBrief: Brief = {
  seller: "Jordan Lee",
  date: "Mon, Dec 21",
  meetings: [
    {
      time: "10:00",
      account: "Halcyon Health",
      title: "Stage 3 call with Sam Ortiz (champion)",
      sinceLastTouch:
        "Since Dec 4: Lena Cho started as Head of Workplace (Dec 2). Her JD: “plan and run quarterly in-person offsites across 6 offices.”",
      ask: "Ask Sam to bring Lena into the evaluation. Hunter holds any outreach to Lena until after this call.",
    },
    {
      time: "14:00",
      account: "Corvid Robotics",
      title: "Intro call (booked by your SDR, Maya)",
      sinceLastTouch:
        "Since it was booked: Marcus Bell, your champion on a closed-won deal last year, joined as Director of Finance 12 days ago.",
      ask: "Mention Marcus, or invite Marcus to join. The meeting is the faster path than a cold email.",
    },
  ],
  approvals: [
    {
      id: "ap-1",
      account: "Meridian Freight Systems",
      action: "Intro ask",
      to: "Alex Kim (your CSM at Brightline)",
      channel: "Slack",
      draft:
        "Hey Alex, Priya Raman just started as VP Finance Ops at Meridian Freight. You worked with Priya at Brightline. Would you be open to a quick intro to Jordan? Meridian's CFO just announced a T&E consolidation, so the timing is good.",
    },
  ],
  focus: [
    {
      id: "meridian",
      name: "Meridian Freight Systems",
      tier: 1,
      stage: "Prospect · no open opp",
      signals: [
        {
          kind: "Earnings call",
          strength: "Strong",
          headline: "CFO is consolidating T&E across 14 countries; 15% cut by FY27; partner selection in Q1.",
          receipt: { source: "Q3 FY26 earnings call", date: "Nov 6", description: "CFO Dana Whitfield, Q&A", confirmed: true },
        },
        {
          kind: "Job change",
          strength: "Strong",
          headline: "Priya Raman, your champion at Brightline Logistics, joined as VP Finance Ops.",
          receipt: { source: "Apollo + email bounce", date: "Started Nov 29", description: "Day 22 of 90 · 2 sources", confirmed: true },
        },
        {
          kind: "Hiring surge",
          strength: "Strong",
          headline: "6 finance ops roles open (3× normal). One JD: “lead selection of a new travel and expense platform.”",
          receipt: { source: "Apollo job postings", date: "Dec 2–18", description: "6 postings · all ≤30 days and open", confirmed: true },
        },
      ],
      hunterDid: [
        "Verified Priya's move and resolved a CRM conflict (see How we checked)",
        "Found work emails for Priya and the CFO",
        "Found the warm path: Alex Kim, your CSM who worked with Priya",
        "Drafted the intro ask to Alex and your note to Priya (sends after the intro)",
        "Holding the CFO until Priya's intro lands",
        "Told your SDR: AE-led, don't cold-touch",
      ],
      creditsSpent: "240 credits · $1.20",
      quotaImpact: "~$150K new pipeline if the intro lands (next quarter) [assumption]",
      accountPlan: "Added Priya to the org chart as a likely champion. Added the CFO's T&E program to demand signals. Next step: intro via Alex Kim.",
      conflict: {
        steps: [
          "Precedence: the vendor wins on the event (the move), CRM activity wins on history (the Dec 10 QBR). They disagree, so look inside the activity.",
          "Read the activity (free): Priya was on the QBR invite as the recorded champion but declined. Her replacement attended. Her last Brightline email reply was Nov 21.",
          "Free tie-breaker: a Brightline email to Priya bounced on Dec 3.",
          "Second source: not needed. 0 verify credits spent.",
          "Decided: Confirmed. Suggested a fix to the Brightline CSM (mark Priya “left company”), and gave the Brightline team a heads-up.",
        ],
        resolution: "The CRM still listed Priya at Brightline; Hunter suggested a fix to the CSM.",
      },
    },
    {
      id: "halcyon",
      name: "Halcyon Health",
      tier: 1,
      stage: "Open opp · Stage 3 · $210K",
      signals: [
        {
          kind: "Hiring surge",
          strength: "Medium",
          headline: "8 people & workplace roles open (2.5× normal). The new Head of Workplace, Lena Cho, will run in-person offsites.",
          receipt: { source: "Apollo job postings", date: "Nov 25–Dec 18", description: "8 postings, all ≤30 days · open opp lowers the bar", confirmed: true },
        },
      ],
      hunterDid: [
        "Found Lena Cho (started Dec 2)",
        "Drafted talking points to multi-thread through Sam on today's call",
        "Queued Lena for your SDR after the call",
      ],
      creditsSpent: "80 credits · $0.40",
      quotaImpact: "$210K open opp, closing this quarter: takes you to 69%",
      accountPlan: "Added Lena Cho to the org chart as a new stakeholder for in-person events.",
    },
    {
      id: "corvid",
      name: "Corvid Robotics",
      tier: 2,
      stage: "Prospect · intro call today",
      signals: [
        {
          kind: "Job change",
          strength: "Strong",
          headline: "Marcus Bell, your champion on a closed-won deal last year, joined as Director of Finance.",
          receipt: { source: "Apollo + LinkedIn profile", date: "Started Dec 9", description: "Day 12 of 90 · 2 sources", confirmed: true },
        },
      ],
      hunterDid: ["Found Marcus's work email", "Folded the move into today's 14:00 call instead of a separate email"],
      creditsSpent: "80 credits · $0.40",
      quotaImpact: "~$90K new pipeline (next quarter) [assumption]",
      accountPlan: "Created an account plan with Marcus as champion.",
    },
    {
      id: "northgate",
      name: "Northgate Supply",
      tier: 2,
      stage: "Open opp · Stage 2 · $140K",
      signals: [
        {
          kind: "Earnings call",
          strength: "Medium",
          headline: "CFO named “simplifying spend tools” a 2027 priority, with no number or date yet.",
          receipt: { source: "Q3 FY26 earnings call", date: "Dec 11", description: "CFO, prepared remarks", confirmed: true },
        },
      ],
      hunterDid: ["Matched the CFO's priority to your open opp", "Drafted a follow-up to your champion, Ines Alvarez, citing the call"],
      creditsSpent: "0 credits",
      quotaImpact: "$140K open opp; a Medium signal on an open opp is enough to act",
      accountPlan: "Added the CFO's 2027 spend-tools priority to demand signals.",
    },
  ],
  watching: [
    {
      id: "larkspur",
      name: "Larkspur Logistics",
      tier: 2,
      profile: "Private · 1,800 employees · prospect",
      signal: {
        kind: "Hiring surge",
        strength: "Medium",
        headline: "7 field sales roles open (2.3× normal). JDs say “50% travel” but name no T&E need.",
        receipt: { source: "Apollo job postings", date: "Dec 1–17", description: "7 postings · verified full JDs", confirmed: true },
      },
      hunterDid: "Pulled the full JDs (verify, 40 credits). No act spend. Logged on the account plan. Re-check Jan 4.",
      wouldTip: [
        "A JD that names the need (“own travel policy,” “select a T&E tool”)",
        "A Navan champion joins Larkspur",
        "The surge holds or grows at the 14-day re-check",
      ],
    },
  ],
  dismissed: [
    { account: "Pinecrest Outfitters", why: "Seasonal retail hiring: same roles, same months last year" },
    { account: "Calder Systems", why: "Earnings: only an analyst asked about travel; no initiative stated" },
  ],
  quota: {
    closed: 410000,
    quota: 900000,
    weeksLeft: 6,
    note: "Halcyon ($210K) closing this quarter takes you to 69%. Meridian and Corvid are next-quarter pipeline.",
  },
};

export const sdrTasks: SdrTask[] = [
  { account: "Meridian Freight Systems", tier: 1, task: "Priya Raman is AE-led. Hold all touches until Jordan's intro lands.", flag: "AE-led · don't cold-touch" },
  { account: "Halcyon Health", tier: 1, task: "Lena Cho queued for you after Jordan's 10:00 call. First-touch draft ready for Jordan's approval.", flag: "Don't touch today · AE meeting" },
  { account: "Corvid Robotics", tier: 2, task: "Your booked intro call is at 14:00 with Jordan. Marcus Bell context added to the prep.", flag: "Don't touch today · AE meeting" },
  { account: "Harbor Point Foods", tier: 3, task: "Strong job change: a power user at a Navan customer started as Finance Manager 20 days ago. Draft ready; you approve.", flag: "Yours to work" },
  { account: "Ellison Labs", tier: 3, task: "Job change: an admin at a Navan customer joined as Controller 9 days ago. Draft ready; you approve.", flag: "Yours to work" },
  { account: "Quillon Freightways", tier: 4, task: "Hiring surge in AP + controller roles (Strong). Suggested for a tier upgrade on this week's rising-accounts list.", flag: "Yours to work" },
];

export const comparison = {
  rows: [
    { label: "Profile", a: "Public · 2,400 employees · Tier 1", b: "Private · 1,800 employees · Tier 2" },
    { label: "What fired", a: "3 signals, all Strong: earnings, job change, hiring", b: "1 signal, Medium: hiring surge" },
    { label: "The evidence", a: "CFO named a program with a number and date; a champion joined; a JD names the need", b: "JDs say “50% travel” but name no T&E need" },
    { label: "Spend", a: "$1.20 act enrichment (contacts)", b: "$0.20 verify only · $0 act" },
    { label: "Hunter did", a: "Drafted the intro ask, updated the account plan, held the SDR", b: "Logged it on the account plan, set a 14-day re-check" },
    { label: "Seller sees", a: "A full card in Act today + 1 approval", b: "One line in Keep watching + a 14-day re-check" },
  ],
  why: "Need, person and timing are all confirmed at Meridian. Larkspur has an implied need only, with no person and no initiative, and as a private company there's no earnings call to confirm it. Same TAM, same night, same rules.",
};
