import type { Strength, Tier } from "./types";

/** v5: one account model shared by the AE, SDR and leader Finder views, the detail panel and Review with AI.
 *  All companies and people are fictional. Links are mock. */
export type Lane = "approve" | "you" | "next" | "done";

export interface Acct {
  id: string;
  name: string;
  tier: Tier;
  stage: string;
  value?: string;
  description: string;
  signals: { kind: string; strength: Strength }[];
  /** the next step, in a few words (row title) */
  line: string;
  /** one-line why now (row subtitle) */
  short: string;
  /** prose with [n] markers that link to sources */
  whyNow: string;
  sources: string[];
  lane: Lane;
  who: "Hunter" | "You";
  when?: string;
  action?: string;
  doneMsg?: string;
  /** what Hunter learns when the rep acts */
  learns?: string;
  draft?: { to: string; channel: string; text: string };
  activity: { date: string; text: string }[];
  hunterDid: string[];
  credits?: string;
  checked?: string[];
  managerNote?: string;
  aeNote?: string;
  tips?: string[];
  compare?: string;
  rep?: string;
  /** estimated attainment: expected value as % of the rep's quota (ranks the feed) */
  attain?: number;
  /** the verified person this step is about */
  contact?: { name: string; title: string; how: string; phone?: string; resp?: string };
  /** an asset Hunter already built (Strong signals, RevOps permission) */
  asset?: { title: string; pages: number; sections: { h: string; p: string }[] };
  /** the model's rating when it differs from the lane default (High = act now, Medium = act soon, Low = watch) */
  rating?: Rating;
  /** a preview signal beyond the core three */
  pilot?: boolean;
  /** T1 only: the account strategy this step serves; "suggested" = the step came from the strategy, not a signal */
  strategy?: { goal: string; fit: string; suggested?: boolean };
  /** an approval type the rep can auto-approve next time */
  autoType?: string;
}

export const aeAccounts: Acct[] = [
  {
    id: "meridian", strategy: { goal: "Win Meridian before its Q1 partner pick: a champion in finance ops, then the CFO as sponsor", fit: "Priya is the finance-ops champion the strategy is missing. The warm intro comes first; the CFO follows." }, attain: 5.0, contact: { name: "Priya Raman", title: "VP Finance Ops · started Nov 29", resp: "Owns AP, T&E policy and finance systems across 14 countries; likely runs the CFO's consolidation program", how: "Verified: Apollo + a bounced Brightline email" }, name: "Meridian Freight Systems", tier: 1, stage: "Prospect · no open opp", value: "~$150K new pipeline",
    description: "Freight and logistics software. Public, 2,400 employees, offices in 14 countries.",
    signals: [{ kind: "Earnings call", strength: "Strong" }, { kind: "Job change", strength: "Strong" }, { kind: "Hiring surge", strength: "Strong" }, { kind: "Office expansion", strength: "Medium" }],
    line: "Send the intro ask to Alex Kim", short: "CFO is consolidating T&E; your Brightline champion just joined",
    whyNow: "Meridian's CFO announced a program to consolidate T&E across 14 countries, cutting 15% by FY27 and picking one partner in Q1 [1]. Priya Raman, your champion at Brightline Logistics, joined as VP Finance Ops on Nov 29 [2]. Six finance ops roles are open, 3× normal, and one asks for someone to lead the selection of a new travel and expense platform [3].",
    sources: ["Q3 FY26 earnings call · Nov 6 · CFO Q&A", "Apollo + email bounce · Nov 29 · 2 sources", "Apollo job postings · Dec 2–18"],
    lane: "approve", who: "Hunter", when: "Now", action: "Send intro ask", doneMsg: "Sent to Alex Kim in Slack",
    learns: "you prefer a warm intro over a cold note on Tier 1",
    draft: { to: "Alex Kim (your CSM at Brightline)", channel: "Slack", text: "Hey Alex, Priya Raman just started as VP Finance Ops at Meridian Freight. You worked with Priya at Brightline. Would you be open to a quick intro to Jordan? Meridian's CFO just announced a T&E consolidation, so the timing is good." },
    activity: [
      { date: "Dec 10", text: "Brightline QBR: Priya declined; a replacement attended" },
      { date: "Dec 3", text: "Your email to Priya at Brightline bounced" },
      { date: "Nov 21", text: "Priya's last reply from Brightline" },
      { date: "Mar 2026", text: "Brightline closed-won, with Priya as champion" },
      { date: "12 months", text: "No touches with anyone at Meridian" },
    ],
    hunterDid: ["Verified Priya's move with 2 sources", "Found work emails for Priya and the CFO", "Found the warm path: Alex Kim, who worked with Priya", "Drafted the intro ask, and a note to Priya that sends after the intro", "Holding the CFO until the intro lands", "Told Maya to hold off"],
    credits: "240 credits · $1.20",
    checked: [
      "The vendor says Priya moved; CRM still lists Priya at Brightline. The vendor wins on events, CRM on history, so Hunter read the activity.",
      "Priya was on the Dec 10 QBR invite but declined; a replacement attended. Last reply Nov 21.",
      "Free tie-breaker: a Dec 3 email to Priya at Brightline bounced. Confirmed, 0 verify credits.",
      "Suggested a fix to the Brightline CSM: mark Priya “left company.”",
    ],
    managerNote: "Q1 priority. Loop me in before you meet the CFO.",
  },
  {
    id: "northgate", attain: 7.8, autoType: "follow-ups to existing contacts on open opps", contact: { name: "Ines Alvarez", title: "Director of Finance · your champion", resp: "Runs FP&A and the travel budget; sponsor on the open opp and signs off on vendor consolidation", how: "Verified: CRM contact, active thread Dec 12" }, asset: { title: "Northgate · Simplifying spend tools by mid-2027", pages: 2, sections: [{ h: "What your CFO committed to", p: "Consolidate spend tools by mid-2027 with a $3M savings target (Q3 FY26 call, Dec 11)." }, { h: "Where Navan fits", p: "One platform for travel booking, cards and expenses across your 22 branches, replacing 3 tools." }, { h: "Savings model", p: "Peers your size saw 12–18% lower T&E within a year. At Northgate’s spend that covers about half of the $3M target. [assumption]" }, { h: "Next step", p: "A 30-minute session with Ines and finance ops to size it against your current tools." }] }, name: "Northgate Supply", tier: 2, stage: "Open opp · Stage 2", value: "$140K open opp",
    description: "Industrial parts distributor. Public, 3,100 employees across 22 branches.",
    signals: [{ kind: "Earnings call", strength: "Strong" }, { kind: "Hiring surge", strength: "Medium" }, { kind: "New finance leader", strength: "Medium" }],
    line: "Approve the follow-up and proposal to Ines", short: "CFO committed to consolidating spend tools by mid-2027",
    whyNow: "On the Dec 11 earnings call, Northgate's CFO committed to consolidating spend tools by mid-2027, with a $3M savings target [1]. You have an open opp, and Ines, your champion, already opened your pricing deck three times [2]. Hunter built a short proposal mapped to the CFO's target.",
    sources: ["Q3 FY26 earnings call · Dec 11 · CFO remarks", "Email tracking · Nov 18"],
    lane: "approve", who: "Hunter", when: "Now", action: "Approve follow-up", doneMsg: "Follow-up sent to Ines",
    learns: "you send a proposal with follow-ups when the CFO names a target",
    draft: { to: "Ines Alvarez", channel: "Email", text: "Ines, your CFO committed to consolidating spend tools by mid-2027 on last week's call. I mapped our proposal to that $3M target (attached) so it's easy to bring upstairs. Worth 20 minutes this week?" },
    activity: [
      { date: "Dec 12", text: "Discovery call with Ines Alvarez (Stage 2)" },
      { date: "Nov 30", text: "Opp created · $140K" },
      { date: "Nov 18", text: "Ines opened the pricing deck 3 times" },
      { date: "Oct 2", text: "First meeting, booked by Maya" },
    ],
    hunterDid: ["Matched the CFO's target to your open opp", "Built a 2-page proposal (rated High; RevOps allows assets)", "Drafted the follow-up citing the call"],
    credits: "0 credits",
  },
  {
    id: "pellham", strategy: { goal: "Open Pellham this quarter: first finance meeting by Feb, then sell field travel for 900 technicians", fit: "Rowan is the first finance contact in a year, and runs the team that pays for field travel." }, attain: 3.3, contact: { name: "Rowan Tate", title: "Controller · started Dec 3", resp: "Owns the close, expense audit and AP; field technician travel runs through this team", how: "Verified: Apollo + LinkedIn profile" }, name: "Pellham Energy Services", tier: 1, stage: "Prospect · no open opp", value: "~$120K new pipeline",
    description: "Field services for energy utilities. Private, 4,200 employees, heavy field travel.",
    signals: [{ kind: "Job change", strength: "Strong" }, { kind: "Hiring surge", strength: "Medium" }, { kind: "Office expansion", strength: "Medium" }],
    line: "Approve the note to Rowan Tate", short: "A Navan power user just became Controller here",
    whyNow: "Rowan Tate ran the Navan rollout at Corbel Systems, a healthy customer, and started as Controller at Pellham 18 days ago [1]. Pellham sends about 900 technicians into the field each month, and nobody at Navan has talked to them in a year [2].",
    sources: ["Apollo + LinkedIn profile · Dec 3 · 2 sources", "CRM activity · last 12 months"],
    lane: "approve", who: "Hunter", when: "Now", action: "Send note to Rowan", doneMsg: "Note sent to Rowan",
    learns: "power users count as champions for you, not just buyers",
    draft: { to: "Rowan Tate", channel: "Email", text: "Rowan, congrats on the Controller role at Pellham. You made the Corbel rollout look easy. If field travel is on your list in the first 90 days, I'd love to compare notes." },
    activity: [
      { date: "Apr 2026", text: "Rowan led the Navan rollout at Corbel (14 meetings)" },
      { date: "12 months", text: "No touches with anyone at Pellham" },
    ],
    hunterDid: ["Confirmed the move with 2 sources", "Found Rowan's work email", "Drafted the note"],
    credits: "80 credits · $0.40",
  },
  {
    id: "halcyon", strategy: { goal: "Close by Jan 31: workplace and finance both sign off", fit: "Lena owns travel policy and offsites: the workplace sign-off the strategy calls for." }, attain: 16.3, contact: { name: "Lena Cho", title: "Head of Workplace · started Dec 2", resp: "New role: owns offices, offsites and travel policy for 5,600 staff; the JD names choosing a travel platform", how: "Verified: Apollo + Lena’s JD on the careers page" }, name: "Halcyon Health", tier: 1, stage: "Open opp · Stage 3", value: "$210K, closing this quarter",
    description: "Outpatient clinic network. Private, 5,600 employees across 6 offices.",
    signals: [{ kind: "Office expansion", strength: "Strong" }, { kind: "Hiring surge", strength: "Medium" }, { kind: "New finance leader", strength: "Medium" }],
    line: "Ask Sam to bring Lena Cho into the deal", short: "New Head of Workplace runs in-person offsites",
    whyNow: "Eight people and workplace roles are open, 2.5× normal [1]. The new Head of Workplace, Lena Cho, started Dec 2, and the job description says Lena will “plan and run quarterly in-person offsites across 6 offices” [2]. You meet Sam, your champion, at 10:00.",
    sources: ["Apollo job postings · Nov 25–Dec 18", "Lena Cho's job description · Dec 2"],
    lane: "you", who: "You", when: "10:00", action: "Add to my 10:00 prep", doneMsg: "Added to your 10:00 prep",
    learns: "you multi-thread through your champion, not around them",
    activity: [
      { date: "Dec 4", text: "Demo with Sam Ortiz and 3 evaluators" },
      { date: "Nov 20", text: "Opp moved to Stage 3 · $210K" },
      { date: "Nov 2", text: "First meeting with Sam" },
    ],
    hunterDid: ["Found Lena Cho", "Drafted talking points for 10:00", "Queued Lena for Maya after the call"],
    credits: "80 credits · $0.40",
    managerNote: "Push for a mutual close plan by Jan 15.",
  },
  {
    id: "halcyon-cfo", attain: 6.0, strategy: { goal: "Close by Jan 31: workplace and finance both sign off", fit: "No new signal. Finance is the sign-off the plan still lacks, and nobody has met the CFO.", suggested: true },
    contact: { name: "Graham Okoye", title: "CFO · in role 3 years", resp: "Signs off on any spend tool over $100K; owns the T&E budget", how: "Verified: CRM + company leadership page" },
    name: "Halcyon Health", tier: 1, stage: "Open opp · Stage 3", value: "$210K open opp",
    description: "Outpatient clinic network. Private, 5,600 employees across 6 offices.",
    signals: [],
    line: "Ask Sam to set up a business-case call with the CFO", short: "From the account strategy: finance hasn't been engaged",
    whyNow: "Halcyon's account strategy needs workplace and finance to sign off by Jan 31 [1]. Workplace is covered with Lena. Nobody has met Graham, the CFO, and deals this size need his approval [2].",
    sources: ["Account strategy · Halcyon · updated Dec 15", "Opp history · Stage 3 · $210K"],
    lane: "you", who: "You", when: "This week", action: "Ask Sam", doneMsg: "Asked Sam for a CFO business-case call",
    learns: "you act on strategy gaps, not just new signals",
    draft: { to: "Sam (your champion)", channel: "Email", text: "Sam, to hit the Jan 31 date we'll need Graham comfortable with the business case. Could you help set up 30 minutes with him next week? I'll bring the savings model." },
    activity: [{ date: "Dec 15", text: "Account strategy updated: finance sign-off still open" }],
    hunterDid: ["Read the account strategy", "Found the gap: no finance contact engaged", "Drafted the ask to Sam"], credits: "0 credits",
  },
  {
    id: "corvid", attain: 3.0, contact: { name: "Marcus Bell", title: "Director of Finance · started Dec 9", resp: "Runs FP&A and spend controls; picked Navan at Lumen as champion", how: "Verified: Apollo + LinkedIn profile" }, name: "Corvid Robotics", tier: 2, stage: "Prospect · intro call today", value: "~$90K new pipeline",
    description: "Warehouse robotics maker. Private, 900 employees.",
    signals: [{ kind: "Job change", strength: "Strong" }, { kind: "Hiring surge", strength: "Medium" }, { kind: "Office expansion", strength: "Medium" }],
    line: "Mention Marcus Bell on the 14:00 call", short: "Your past champion joined as Director of Finance",
    whyNow: "Marcus Bell, your champion on a closed-won deal last year, joined Corvid as Director of Finance 12 days ago [1]. Maya already booked an intro call for 14:00, so the meeting is a faster path than a cold email.",
    sources: ["Apollo + LinkedIn profile · Dec 9 · 2 sources"],
    lane: "you", who: "You", when: "14:00", action: "Add to my 14:00 prep", doneMsg: "Added to your 14:00 prep",
    learns: "a booked meeting beats a separate email for you",
    activity: [
      { date: "Dec 15", text: "Intro call booked by Maya for today" },
      { date: "2025", text: "Lumen Freight closed-won, with Marcus as champion" },
    ],
    hunterDid: ["Found Marcus's work email", "Folded the move into today's call instead of a separate email"],
    credits: "80 credits · $0.40",
  },
  {
    id: "larkspur", attain: 0.8, name: "Larkspur Logistics", tier: 2, stage: "Prospect · keep watching",
    description: "Regional logistics carrier. Private, 1,800 employees.",
    signals: [{ kind: "Hiring surge", strength: "Medium" }],
    line: "14-day re-check on Jan 4: Hunter sends you what changed", short: "7 field sales roles open; no stated T&E need",
    whyNow: "Seven field sales roles are open, 2.3× normal [1]. The job descriptions say “50% travel” but none names a T&E need, there's no person to reach, and as a private company there's no earnings call to confirm it.",
    sources: ["Apollo job postings · Dec 1–17 · full JDs pulled (40 credits)"],
    lane: "next", who: "Hunter", when: "Jan 4",
    activity: [{ date: "12 months", text: "No touches with anyone at Larkspur" }],
    hunterDid: ["Pulled the full JDs (verify only, 40 credits)", "Logged it on the account plan", "Set a re-check for Jan 4"],
    credits: "40 credits · $0.20",
    tips: ["A JD that names the need, like “own travel policy”", "A Navan champion joins Larkspur", "The surge holds or grows at the Jan 4 re-check"],
    compare: "Meridian gets action and Larkspur waits. At Meridian, need, person and timing are all confirmed. Larkspur has an implied need only, with no person and no initiative. Same TAM, same night, same rules.",
  },
  {
    id: "tessaly", attain: 1.2, name: "Tessaly Foods", tier: 2, stage: "Prospect",
    description: "Packaged foods maker. Public, 2,900 employees.",
    signals: [{ kind: "Earnings call", strength: "Medium" }],
    line: "Hunter listens to the Jan 8 earnings call", short: "Last call hinted at cost control; next call in 18 days",
    whyNow: "Tessaly's CEO mentioned “tightening discretionary spend” last quarter, but named no program [1]. Hunter will listen to the Jan 8 call for a stated T&E initiative and bring it to you only if it qualifies.",
    sources: ["Q2 FY26 earnings call · Oct 9 · CEO remarks"],
    lane: "next", who: "Hunter", when: "Jan 8",
    activity: [{ date: "Sep 2026", text: "Webinar attendee from Tessaly finance" }],
    hunterDid: ["Added Tessaly to the earnings calendar watch"],
    credits: "0 credits",
  },
  {
    id: "veritas", attain: 2.2, pilot: true, rating: "Medium", contact: { name: "Noor Haddad", title: "CFO · started Dec 1", resp: "Owns finance, procurement and the spend tools; new CFOs review tools in their first 90 days", how: "Verified: press release + LinkedIn" },
    name: "Veritas Home Health", tier: 2, stage: "Prospect", value: "~$100K new pipeline",
    description: "Home health provider. Private, 3,400 caregivers who travel between patients daily.",
    signals: [{ kind: "New finance leader", strength: "Strong" }, { kind: "Hiring surge", strength: "Medium" }, { kind: "Office expansion", strength: "Medium" }],
    line: "Send a first note to the new CFO", short: "Preview signal: a new CFO in the first 30 days",
    whyNow: "Noor Haddad started as CFO on Dec 1 [1]. New finance leaders often review spend tools in their first 90 days, and Veritas has 3,400 caregivers on the road [2]. This is a preview signal, so Hunter labels it while RevOps checks how well it predicts wins.",
    sources: ["Company press release · Dec 1", "Careers page · caregiver roles"],
    lane: "approve", who: "Hunter", when: "Now", action: "Approve note", doneMsg: "Note sent to Noor",
    learns: "new CFOs are worth a first note for you",
    draft: { to: "Noor Haddad", channel: "Email", text: "Noor, congrats on joining Veritas. Teams with caregivers on the road often start by getting mileage and travel into one place. Happy to share a 1-page benchmark." },
    activity: [{ date: "12 months", text: "No touches with anyone at Veritas" }],
    hunterDid: ["Confirmed the new CFO", "Found a work email", "Drafted the note"], credits: "60 credits · $0.30",
  },
  {
    id: "orrin", attain: 1.8, pilot: true,
    name: "Orrin Biotech", tier: 2, stage: "Prospect", value: "~$80K new pipeline",
    description: "Biotech research company. Public, 1,700 employees, opening 2 sites.",
    signals: [{ kind: "Office expansion", strength: "Medium" }],
    line: "Hunter re-checks after the Jan 15 site announcement", short: "Preview signal: 2 new research sites in 2027",
    whyNow: "Orrin announced two new research sites opening in 2027 [1]. Moving teams between sites drives travel, but no one owns travel yet. Hunter is watching for a workplace or travel hire.",
    sources: ["Investor update · Dec 14"],
    lane: "next", who: "Hunter", when: "Jan 15",
    activity: [{ date: "Mar 2026", text: "Closed-lost: chose to wait until the expansion" }],
    hunterDid: ["Logged the expansion on the account plan", "Set a watch for workplace and travel hires"], credits: "20 credits · $0.10",
  },
  {
    id: "brightline-qbr", attain: 0.5,
    name: "Brightline Logistics", tier: 1, stage: "Customer",
    description: "Logistics company and Navan customer. Priya Raman's former employer.",
    signals: [{ kind: "Job change", strength: "Medium" }],
    line: "Hunter briefs you on the new owner before the Jan 12 QBR", short: "Priya's replacement is the new day-to-day owner",
    whyNow: "Priya left for Meridian, and a replacement attended the Dec 10 QBR [1]. Hunter will build a brief on the new owner before the Jan 12 QBR so the account stays healthy.",
    sources: ["CRM · Brightline QBR Dec 10"],
    lane: "next", who: "Hunter", when: "Jan 12",
    activity: [{ date: "Dec 10", text: "QBR with Priya's replacement" }], hunterDid: ["Told the CSM about the change"], credits: "0 credits",
  },
  {
    id: "pinecrest", name: "Pinecrest Outfitters", tier: 2, stage: "Prospect",
    description: "Outdoor retailer. Private, 2,200 employees.",
    signals: [{ kind: "Hiring surge", strength: "Weak" }],
    line: "Dismissed: seasonal hiring", short: "Same roles, same months last year",
    whyNow: "Store hiring jumped, but the same roles opened in the same months last year [1]. Hunter dismissed it so you don't spend time on it.",
    sources: ["Apollo job postings · 2025 vs 2026"],
    lane: "done", who: "Hunter",
    activity: [], hunterDid: ["Compared with last year's postings", "Dismissed, no spend"], credits: "0 credits",
  },
  {
    id: "calder", name: "Calder Systems", tier: 2, stage: "Prospect",
    description: "Payments software. Public, 1,400 employees.",
    signals: [{ kind: "Earnings call", strength: "Weak" }],
    line: "Dismissed: only an analyst asked", short: "No initiative stated by the company",
    whyNow: "An analyst asked about travel costs, but nobody at Calder stated an initiative [1]. Analyst questions don't count.",
    sources: ["Q3 FY26 earnings call · Dec 4 · analyst Q&A"],
    lane: "done", who: "Hunter",
    activity: [], hunterDid: ["Read the transcript", "Dismissed, no spend"], credits: "0 credits",
  },
];

/** The SDR version of an account Jordan hands off */
export const handoffFor: Record<string, { line: string; short: string; draft: string }> = {
  meridian: { line: "Reach the new finance ops hires", short: "From Jordan · after the intro lands", draft: "Saw Meridian is growing finance ops. Teams in that spot often consolidate expense tools first. Open to a quick look?" },
  northgate: { line: "Reach the spend-tools owner under the CFO", short: "From Jordan · CFO committed to consolidating by mid-2027", draft: "Your CFO committed to consolidating spend tools by mid-2027. Happy to share how peers scoped it." },
  pellham: { line: "Reach the field ops travel lead", short: "From Jordan · 900 technicians travel monthly", draft: "Pellham sends a lot of people into the field. Happy to share how similar teams keep travel predictable." },
  halcyon: { line: "Follow up with Lena Cho after Jordan's call", short: "From Jordan · Lena runs in-person offsites", draft: "Jordan mentioned you're planning quarterly offsites across six offices. Happy to share how teams book and expense group travel in one place." },
  corvid: { line: "Multi-thread finance after the intro call", short: "From Jordan · Marcus Bell just joined", draft: "Following today's call with Jordan, sharing a 2-minute overview of how finance teams close T&E faster." },
  larkspur: { line: "Test the need with the field sales hiring manager", short: "From Jordan · 7 field roles, 50% travel", draft: "Noticed Larkspur is growing the field team with a lot of travel. Happy to share how similar teams keep travel costs predictable." },
};

export const sdrAccounts: Acct[] = [
  {
    id: "selden", contact: { name: "Robin Reyes", title: "Controller · started Dec 10", resp: "Owns the close and expense audit; signs off on finance tools", how: "Verified: Apollo + LinkedIn", phone: "+1 (555) 010-4471" }, attain: 4.1, name: "Selden Marine", tier: 2, stage: "Prospect", rep: "Jordan",
    description: "Marine equipment supplier. Private, 1,100 employees.",
    signals: [{ kind: "Job change", strength: "Strong" }, { kind: "Hiring surge", strength: "Medium" }, { kind: "Office expansion", strength: "Medium" }],
    line: "First touch to the new Controller", short: "From Jordan, yesterday · a Navan admin joined",
    whyNow: "Robin Reyes, a Navan admin at a customer, joined Selden as Controller 11 days ago [1]. Jordan handed it to you yesterday.",
    sources: ["Apollo + LinkedIn profile · Dec 10 · 2 sources"],
    lane: "approve", who: "Hunter", when: "Now", action: "Approve and send", doneMsg: "First touch sent. Logged for Jordan.",
    learns: "you lead with policy, not product, for new controllers",
    draft: { to: "Robin Reyes", channel: "Email", text: "Robin, welcome to Selden. New controllers usually start by tightening expense policy. Happy to share the 2-minute checklist your old team used." },
    activity: [{ date: "Dec 20", text: "Jordan handed Selden to you" }, { date: "12 months", text: "No touches with anyone at Selden" }],
    hunterDid: ["Confirmed the move", "Found Robin's work email", "Drafted the first touch"], credits: "80 credits · $0.40",
    aeNote: "Controller is new. Ask about expense policy before you pitch travel. — Jordan",
  },
  {
    id: "harbor", contact: { name: "Casey Lin", title: "Finance Manager · started Dec 1", resp: "Runs AP and expense reports for 3 plants", how: "Verified: Apollo + email bounce", phone: "+1 (555) 010-2218" }, attain: 3.2, name: "Harbor Point Foods", tier: 3, stage: "Prospect",
    description: "Regional food distributor. Private, 700 employees.",
    signals: [{ kind: "Job change", strength: "Strong" }, { kind: "Hiring surge", strength: "Medium" }, { kind: "New finance leader", strength: "Medium" }],
    line: "First touch to the new Finance Manager", short: "A power user at a Navan customer joined 20 days ago",
    whyNow: "A power user at a healthy Navan customer started at Harbor Point as Finance Manager 20 days ago [1].",
    sources: ["Apollo + email bounce · Dec 1 · 2 sources"],
    lane: "approve", who: "Hunter", when: "Now", action: "Approve and send", doneMsg: "First touch sent",
    learns: "you like short first touches that name the old team",
    draft: { to: "Finance Manager", channel: "Email", text: "Congrats on the new role at Harbor Point. Your old team used Navan to get T&E under control. Worth 15 minutes in your first 90 days?" },
    activity: [{ date: "14 days", text: "No one at Harbor Point touched" }], hunterDid: ["Confirmed the move", "Drafted the first touch"], credits: "40 credits · $0.20",
  },
  {
    id: "ellison", contact: { name: "Jamie Ortega", title: "Controller · started Dec 12", resp: "Owns accounting, AP and the expense policy", how: "Verified: Apollo + LinkedIn", phone: "+1 (555) 010-7735" }, attain: 2.6, name: "Ellison Labs", tier: 3, stage: "Prospect",
    description: "Contract research lab. Private, 450 employees.",
    signals: [{ kind: "Job change", strength: "Strong" }, { kind: "Hiring surge", strength: "Medium" }, { kind: "Office expansion", strength: "Medium" }],
    line: "First touch to the new Controller", short: "A Navan admin joined as Controller 9 days ago",
    whyNow: "An admin at a Navan customer joined Ellison as Controller 9 days ago [1].",
    sources: ["Apollo + LinkedIn profile · Dec 12"],
    lane: "approve", who: "Hunter", when: "Now", action: "Approve and send", doneMsg: "First touch sent",
    draft: { to: "Controller", channel: "Email", text: "Welcome to Ellison. Controllers we work with usually start by cleaning up expense policy. Happy to share a 2-minute checklist." },
    activity: [{ date: "Jul 2026", text: "Inbound demo request; no follow-up" }], hunterDid: ["Confirmed the move", "Drafted the first touch"], credits: "40 credits · $0.20",
  },
  {
    id: "quillon", contact: { name: "Drew Malik", title: "AP hiring manager", resp: "Hiring 6 AP roles; the JDs name a new T&E tool", how: "Verified: JD + LinkedIn", phone: "+1 (555) 010-3092" }, attain: 3.6, name: "Quillon Freightways", tier: 4, stage: "Prospect · rising",
    description: "Trucking company. Private, 1,300 employees across 4 entities.",
    signals: [{ kind: "Hiring surge", strength: "Strong" }, { kind: "New finance leader", strength: "Medium" }, { kind: "Office expansion", strength: "Medium" }],
    line: "Reach the AP hiring manager", short: "6 AP + controller roles open, 3× normal",
    whyNow: "Six AP and controller roles are open, 3× normal [1]. One JD asks to “consolidate expense tools across 4 entities” [2]. Hunter also suggested a tier upgrade on this week's rising-accounts list.",
    sources: ["Apollo job postings · Dec 4–19", "JD: AP Manager · Dec 9"],
    lane: "approve", who: "Hunter", when: "Now", action: "Approve and send", doneMsg: "First touch sent",
    draft: { to: "AP hiring manager", channel: "LinkedIn", text: "Saw Quillon is building out AP across four entities. Teams in that spot often consolidate expense tools first. Open to a quick look?" },
    activity: [{ date: "12 months", text: "No touches" }], hunterDid: ["Pulled the JDs", "Found the hiring manager", "Drafted the first touch"], credits: "60 credits · $0.30",
  },
  {
    id: "kestrel", rating: "Medium", contact: { name: "Taylor Brooks", title: "VP Finance · started Nov 21", resp: "Owns finance ops and procurement", how: "Verified: Apollo", phone: "+1 (555) 010-6610" }, attain: 1.4, name: "Kestrel Analytics", tier: 3, stage: "Prospect",
    description: "Data analytics firm. Private, 380 employees.",
    signals: [{ kind: "Job change", strength: "Medium" }],
    line: "Connect with the new VP Finance on LinkedIn", short: "An evaluator from a won deal joined 30 days ago",
    whyNow: "An evaluator on a deal you won last spring joined Kestrel as VP Finance 30 days ago [1]. Evaluators are a lighter tie than champions, so Hunter suggests a LinkedIn connect, not an email.",
    sources: ["Apollo · Nov 21"],
    lane: "approve", who: "Hunter", when: "Now", action: "Approve connect", doneMsg: "Connect request sent",
    draft: { to: "VP Finance", channel: "LinkedIn", text: "We worked together on the travel rollout last spring. Congrats on Kestrel. Would love to stay connected." },
    activity: [{ date: "Apr 2026", text: "Evaluator on the Fernway deal (won)" }], hunterDid: ["Confirmed the move", "Drafted the connect note"], credits: "20 credits · $0.10",
  },
  {
    id: "bramble", contact: { name: "Morgan Hale", title: "AP Manager", resp: "Runs AP and expense approvals across 40 clinics", how: "Verified: direct dial via ZoomInfo", phone: "+1 (555) 010-5584" }, attain: 2.9, name: "Bramblewood Clinics", tier: 4, stage: "Prospect · rising",
    description: "Dental clinic group. Private, 600 employees.",
    signals: [{ kind: "Hiring surge", strength: "Strong" }, { kind: "New finance leader", strength: "Medium" }, { kind: "Office expansion", strength: "Medium" }],
    line: "Call the AP manager", short: "5 finance roles open; JD names a T&E tool",
    whyNow: "Five finance roles are open, 2.5× normal, and the AP Manager JD says “select and roll out a T&E tool” [1]. A direct dial is on file, so a call beats an email here.",
    sources: ["Apollo job postings · Dec 8–18"],
    lane: "you", who: "You", when: "11:00", action: "Call", doneMsg: "Call logged",
    learns: "you call when a direct dial is on file",
    activity: [{ date: "12 months", text: "No touches" }], hunterDid: ["Found a direct dial", "Wrote a 3-line call opener"], credits: "60 credits · $0.30",
  },
  {
    id: "dunmore", attain: 2.0, name: "Dunmore Outfitters", tier: 3, stage: "Prospect",
    description: "Outdoor gear brand. Private, 520 employees.",
    signals: [{ kind: "Hiring surge", strength: "Medium" }],
    line: "Pick who to reach: two new finance hires", short: "Two finance leaders started this month",
    whyNow: "Two finance leaders started this month: a Controller and an FP&A lead [1]. Hunter can't tell who owns T&E, so you pick.",
    sources: ["Apollo · Dec 2 and Dec 9"],
    lane: "you", who: "You", when: "Today", action: "Pick the Controller", doneMsg: "Controller picked. Hunter drafts the touch.",
    learns: "controllers own T&E at companies this size",
    activity: [{ date: "12 months", text: "No touches" }], hunterDid: ["Found both people", "Held the draft until you pick"], credits: "40 credits · $0.20",
  },
  {
    id: "meridian-hold", strategy: { goal: "Win Meridian before its Q1 partner pick, led by Jordan", fit: "The strategy makes Meridian AE-led, so Hunter keeps SDR touches off until the intro lands." }, attain: 1.1, name: "Meridian Freight Systems", tier: 1, stage: "Jordan's account",
    description: "Freight and logistics software. Public, 2,400 employees.",
    signals: [{ kind: "Job change", strength: "Strong" }],
    line: "Waiting on Jordan's warm intro", short: "Jordan owns the intro to Priya via Alex Kim",
    whyNow: "Jordan is asking Alex Kim for a warm intro to Priya Raman [1]. Touching Meridian now could burn that path, so Hunter holds it until the intro lands.",
    sources: ["Jordan's approval queue · today"],
    lane: "next", who: "Hunter", when: "After intro",
    activity: [{ date: "Today", text: "Jordan's intro ask is in review" }], hunterDid: ["Held all touches"], credits: "0 credits",
  },
  {
    id: "halcyon-hold", attain: 1.0, name: "Halcyon Health", tier: 1, stage: "Jordan's account",
    description: "Outpatient clinic network. Private, 5,600 employees.",
    signals: [{ kind: "Hiring surge", strength: "Medium" }],
    line: "Lena Cho comes to you after 10:00", short: "Jordan meets Sam Ortiz first",
    whyNow: "Jordan meets Sam at 10:00 [1]. If Jordan hands Lena off after the call, Hunter has a first touch ready for you.",
    sources: ["Jordan's calendar · today"],
    lane: "next", who: "Hunter", when: "After 10:00",
    activity: [{ date: "Dec 4", text: "Demo with Sam Ortiz" }], hunterDid: ["Drafted Lena's first touch, on hold"], credits: "0 credits",
  },
  {
    id: "fenwick", attain: 0, name: "Fenwick Tools", tier: 3, stage: "Prospect",
    description: "Hand tools maker. Private, 300 employees.",
    signals: [{ kind: "Job change", strength: "Weak" }],
    line: "Dismissed: already a customer", short: "Matched an existing Navan account",
    whyNow: "The job change landed at a company that's already a Navan customer [1], so it isn't new business.",
    sources: ["CRM account match"],
    lane: "done", who: "Hunter", activity: [], hunterDid: ["Matched to a customer account", "Dismissed"], credits: "0 credits",
  },
];

export const leaderAccounts: Acct[] = [
  {
    id: "brightpath", name: "Brightpath Logistics", tier: 1, stage: "Prospect", value: "~$240K new pipeline", rep: "Ana Ruiz",
    description: "Freight brokerage. Public, 3,800 employees.",
    signals: [{ kind: "Earnings call", strength: "Strong" }],
    line: "Ask Ana for the account plan", short: "CFO named a travel consolidation with a Q2 date",
    whyNow: "Brightpath's CFO named a travel consolidation with a Q2 decision date [1]. Ana has it in focus but no plan yet.",
    sources: ["Q3 FY26 earnings call · Dec 3"],
    lane: "you", who: "You", when: "Today", action: "Ask Ana for the plan", doneMsg: "Asked Ana in Slack",
    activity: [{ date: "Dec 5", text: "Ana opened the account" }], hunterDid: ["Flagged it to Ana", "Drafted Ana's first touch"], credits: "200 credits · $1.00",
  },
  {
    id: "keystone", name: "Keystone Retail Group", tier: 2, stage: "Prospect", value: "~$120K new pipeline", rep: "Dev Patel",
    description: "Specialty retail group. Private, 2,600 employees.",
    signals: [{ kind: "Job change", strength: "Strong" }],
    line: "Send Dev a nudge", short: "Strong signal, untouched for 2 days",
    whyNow: "A former champion joined Keystone 12 days ago [1]. It's been in Dev's focus list for 2 days with no action.",
    sources: ["Apollo + LinkedIn profile · Dec 9"],
    lane: "approve", who: "Hunter", when: "Now", action: "Send nudge", doneMsg: "Nudge sent to Dev in Slack",
    draft: { to: "Dev Patel", channel: "Slack", text: "Dev, Keystone has a Strong job change in your focus list. Want to grab 10 minutes to plan the first touch?" },
    activity: [{ date: "Dec 19", text: "Surfaced in Dev's brief" }], hunterDid: ["Drafted the nudge"], credits: "0 credits",
  },
];

export type Rating = "High" | "Medium" | "Low";
/** The signal model rates each account: High = act now, Medium = act soon, Low = watch. No number is shown to anyone. */
export const rateOf = (a: Acct): Rating => a.rating ?? (a.lane === "approve" || a.lane === "you" || a.lane === "done" ? "High" : "Low");
export const ratingOrder: Record<Rating, number> = { High: 0, Medium: 1, Low: 2 };

export const findAcct = (id: string) => [...aeAccounts, ...sdrAccounts, ...leaderAccounts].find((a) => a.id === id);
