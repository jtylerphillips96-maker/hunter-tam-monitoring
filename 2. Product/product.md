# Hunter TAM Monitoring: Product Spec

*Concept · Dec 2026 · Decisions from the recorded session (`decisions.md` #1–106) · Prototype customer: Navan (concept, mock data, not a Hunter customer)*

---

## One-liner
**Hunter watches your whole TAM so every morning AEs know which accounts to work, why now, and what Hunter already did, paid for only when something changes.**

---

## 1 · Personas
We're targeting the **mid-market / enterprise full-cycle AE** first because this group:
- **Owns a book, not a list:** each AE works a slice of a 200K TAM that RevOps carved into books (#1, #19).
- **Breaks into named accounts by hand:** a human-led account strategy, not an auto-SDR volume play (#3).
- **Is paid on quota:** every signal has to ladder to the number (#50).

| Persona | Role in this product | What they get |
|---|---|---|
| **AE (primary)** | Works Tier 1–2 accounts; approves everything customer-facing | The morning brief: meetings, approvals, focus today, keep watching, path to quota |
| **SDR / BDR (secondary)** | Works the AE's hand-offs and Tier 3–4 signals (#7, #70) | An SDR brief: AE-led flags, people to reach, first-touch drafts |
| **RevOps (setup owner)** | Sets up the org, books, tiers, guardrails and budget (#17) | Setup, guardrails, cost and trust view |
| **Front-line manager** | Approves the team signal set; coaches | Team rollup: signals fired, acted on, ignored, pipeline (#41) |
| **CRO / VP Sales (buyer)** | Buys on incremental pipeline; RevOps recommends (#4) | Rollup by team + the pilot readout |

*One AE persona, framed by stage:* prospect = **"break in now"**, open opp = **"multi-thread / de-risk"** (#9). Account management is out of v1 (#8). Persona detail: [`personas.md`](personas.md) (Tyler's judgment).

---

## 2 · Problems
| # | Pain point | Personas | What Hunter does today |
|---|---|---|---|
| 1 | **Hunter pulls, it doesn't watch → no "when"** | AE, SDR | Vendor data pulled at run time; no watchlist, push or alerts (`hunter-today.md` §7) |
| 2 | **No "why" → no trust**, including scores | AE, SDR, RevOps | No signal provenance or freshness controls |
| 3 | **Work isn't shared across roles** | AE, SDR, manager | No shared AE ↔ SDR view of who's doing what |
| 4 | **More signals = more noise** | SDR, AE | Competitors sell unlimited alerts; noise is the product |
| 5 | **Can't run it as one system:** rollout + cost | RevOps, manager | No signal rules UI, no cost line |
| 6 | **No line from signal to revenue** | Leader, CRO, RevOps | No rollup of signals → pipeline |

**Key insight:** the job is **timing, not targeting**. Books already say *who*; nobody says *when* (#10, #59).

---

## 3 · Business impact
- **For the customer:** AEs close more revenue on accounts they'd otherwise have missed or reached late; fewer point tools (#13).
- **For the seller:** Hunter becomes the first screen every morning.
- **For Salesforce:** recurring, per-org Gateway consumption in Flex Credits, instead of one-off pulls (#13, #89).
- **Cost scales with change, not TAM size:** a quiet account costs ~$0. Naive (an agent action per account per day) ≈ $600K/month; this design targets **≤$11 per AE per month** `[assumption]` (#61–62).

---

## 4 · Use cases
| Use case | Who | Pain points |
|---|---|---|
| **Setup:** connect the TAM, see what Hunter inferred, set guardrails and budget | RevOps, manager | 1, 5 |
| **Job change:** a champion at a customer joins a prospect | AE (+ SDR sees AE-led) | 1, 2, 3 |
| **Earnings call:** an exec names an initiative we solve | AE + SDR | 1, 2 |
| **Hiring surge:** a target speeds up hiring in a relevant function | AE + SDR | 1, 2, 4 |
| **Morning brief:** today's moves, approvals, what Hunter did, path to quota | AE, SDR | 1–4 |
| **Team view:** light rollup by team | Manager, CRO | 5, 6 |

---

## 5 · Setup
- **Who sets it up:** **RevOps** sets the org, books, tiers, guardrails and budget; **managers** approve the team signal set; **AEs** tune their own brief (#17).
- **Input Hunter needs:** the 200K accounts, all assigned to books (#19); book tiers; the signals to watch; the vendor subscription (one per org, an admin credential at install, #88).
- **What Hunter infers from sales history (#18, #31):**
  - **Retro analysis:** which signals fired before past closed/won deals, shown as a heads-up and used to seed match definitions.
  - **Themes** for earnings calls, from won-deal conversations where buyers said *why* they bought.
  - **Champions and health** at existing customers, from usage, meetings, sentiment and recency (#23–25).
  - **Relevant functions** for hiring surges, from won deals (#39).
  - **Sales cycle:** time from first signal to opp creation, for the eval replay window (#82).
- **Value first, then cost:** the value preview from the retro analysis, then the monthly cost estimate, before monitoring turns on (#21).
- **What the user controls:**

| RevOps (guardrails, reps can't override) | AE (their brief) |
|---|---|
| Signals, thresholds, themes | Medium: Salesforce, Slack/Teams, email, mobile (#53) |
| Tiers: T1 top 5% · T2 5–25% · T3 25–50% · T4 bottom 50% (#56) | Delivery time (default 7:30 local `[assumption]`) |
| Approvals, alert ceiling, Flex Credit caps and org ceiling (#62, #65) | Feedback: dismiss, not now, wrong person, promote, "Hold on, I know something" (#22, #44) |
| Auto-update of low-risk CRM fields (off by default, #77) | "Dig deeper," priced before it runs, within an allowance (#55) |

---

## 6 · Signals: what counts as a meaningful match
**One strength model for every signal (#37):** **Strong** = named initiative + number/date/owner (or the signal-specific equivalent) · **Medium** = stated or implied priority · **Weak** = passing mention or count only, **never surfaced**.

### Customer job changes (#23–29)
- **Which customers:** active healthy → recently won → closed-lost with a strong champion. At-risk is flagged; churned is off by default.
- **Which relationships:** champion (highest) · power user / admin (high) · economic buyer (medium) · evaluator (low) · light touch (doesn't count). **Product usage** is the #1 strength input.
- **Which role changes:** the **function** buys from us and **time in role** is inside days 0–90 from the start date. Seniority gets low weight.
- **Destination:** in the TAM and in a book. Already a customer → no. Outside the TAM → a "TAM gap" count for RevOps.
- **Timing:** not on announcement day. The intro ask starts ~day 14, peak days 30–60 `[assumption]` (#71).
- **Action:** the AE owns it. Hunter names the colleague who knows the person and drafts the ask; the AE sends it in one click via Slack.
- **Example:** *Priya Raman, champion at Brightline Logistics (a Navan customer), started as VP Finance Ops at Meridian Freight on Nov 29.* → Strong.

### Earnings calls (#31–37)
- **What to listen for:** RevOps-set **themes** from won deals. Navan: *control T&E spend · consolidate travel & expense tools · bring teams together in person* (live), plus *automate the finance close* (74%, below the gate, not live yet).
- **Who counts:** anyone on the company's side (prepared remarks or Q&A). Analysts don't.
- **Eval gate:** a theme goes live only at **≥80% accuracy** on closed/won public customers' calls vs their sales-conversation reasons (#32).
- **Coverage:** public companies only (≤9% of a 200K TAM). Private-company news is next after v1 (#105).
- **Timing:** act the same day the transcript posts (#71).

> **Qualifies (Strong):** *Meridian Freight Systems (fictional), Q3 FY26 call, Q&A, CFO Dana Whitfield:* "We're spending roughly $40 million a year on T&E across 14 countries, and after two acquisitions we're running three booking tools and two expense systems. This quarter we kicked off a consolidation program. Our target is a 15% reduction in T&E by the end of FY27, and we expect to select a single partner in Q1."
> *Why:* named initiative + number + date + owner, on a Navan theme.

> **Doesn't qualify (Weak):** *CEO, prepared remarks:* "Travel costs normalized this quarter and came in line with plan. We remain disciplined on SG&A across the business."
> *Why:* a passing mention, with no initiative, owner or date.

### Hiring surges (#38–39, #91)
- **Which roles count:** functions from won deals. Navan: **field sales / CS, finance ops / AP / controller, people & workplace.** Function is the main factor; seniority is secondary.
- **What makes it meaningful for that account:**
  - **Fresh:** posted ≤30 days and still open; reposts collapse to the original date; seasonal roles are filtered out.
  - **Relative:** **≥2× the account's own 90-day average** in those functions.
  - **Size floor:** ≥3 under 1K employees, ≥5 under 10K, ≥10 above `[assumption]`.
  - **Need evidence:** the model reads the JDs. ✅ "Own the global T&E policy and lead selection of a new travel and expense platform" · ✅ "50–70% travel across EMEA" · ❌ "Experience with Excel; strong communicator."
- **Strong** = tests pass + a JD names the need · **Medium** = tests pass + JDs imply it.
- **Timing:** act as soon as the thresholds pass (#71).
- **Who gets it:** the AE gets the strategy (JD evidence + angle); the SDR gets the hiring manager and new hires (#40).

---

## 7 · The morning brief
**Order (#43, #51):** ① **Today's meetings** (what changed since your last touch) → ② **Approve** (only explicit actions waiting today) → ③ **Focus today** (Tier 1–2 accounts that passed the act gate) → ④ **Keep watching** → ⑤ **Path to quota**. The header shows the counts and the time cost.

**Account A: acted on (Meridian Freight, Tier 1, prospect)**
- **What fired:** earnings call (Strong) + job change (Strong) + hiring surge (Strong), each with a receipt line.
- **Why that's enough:** need, person and timing are all confirmed.
- **What Hunter did:** verified the job change (resolving a CRM conflict, §9), spent **$1.20** on contacts, found the warm path (CSM Alex Kim), drafted the intro ask, is holding the CFO until Priya's intro lands, told the SDR it's AE-led, and updated the account plan.
- **What's left for the AE:** one click to send the Slack intro ask.

**Account B: kept watching (Larkspur Logistics, Tier 2, private)**
- **What fired:** one **Medium** hiring surge: 7 field sales roles at 2.3× normal; JDs say "50% travel" but name no need.
- **Why it isn't enough:** implied need only. There's no person and no stated initiative, and it's private, so there's no earnings call to confirm it.
- **What Hunter did:** a cheap verify run (pulled the full JDs), **$0** act spend, logged it on the account plan, set a 14-day re-check.
- **What would push it over:** a JD that names the need · a Navan champion joins · the surge holds at the re-check · news confirms it.

**Why the two get different treatment:** confirmed need + person + timing on a Tier 1 account vs an implied need on a single Medium signal. Same TAM, same night, same rules (#52, #68).

**Where it lives:** the full brief is in the **Hunter home in Salesforce**; a digest goes to Slack/Teams, email and mobile, with inline approvals. **One brief, many surfaces:** anything done in one place clears everywhere (#53).

**AE vs SDR:** the SDR version shows AE hand-offs and Tier 3–4 tasks, AE-led "don't touch" flags, and "don't touch today" on accounts the AE is meeting (#16, #73).

---

## 8 · Agent behavior (summary; full rules in [`SKILL.md`](SKILL.md))
- **Focus:** tiers decide *where*, signals decide *when*. Only Tier 1–2 reach Focus today; Tier 3–4 go to the SDR queue and a weekly "rising accounts" list (#68, #70).
- **Spend:** **verify** enrichment decides whether an account surfaces; **act** enrichment gets the people. Metered in Flex Credits with RevOps caps (#63–65).
- **Act:** customer-facing needs the user's approval, always. Internal work runs on its own within budget (#66–67).
- **Timing:** speed to lead, unless the person is being flooded (#71).
- **Conflicts:** vendor wins on events, CRM activity on history, CRM fields are the backup (#74).

---

## 9 · Vendor partnership trace: hiring surges via Apollo
**The shift:** Apollo already ships **Job Posting Enrich** to Hunter, but it's **pull-only** (a 200K sweep takes ~4 days at its rate limits, `vendor-monitoring.md`). We make it push.

`Admin subscribes → Apollo sends 90 days of history → Apollo pushes matched events → Apex webhook → Platform Event → Signal record → Hunter scores → verify → act gate → brief`

| | Salesforce (Hunter) builds the **standard** | Apollo builds **on it** |
|---|---|---|
| **Build** | Signal Platform Event schema + Signal object; setup and watchlist contract; usage reporting + Flex Credit metering; scoring, brief, learning | Managed package on AgentExchange (Apex webhook, schema mapping, agent actions); **push service** for the org's watchlist; 90-day backfill |
| **Data** | Sends: watchlist IDs (domain, D-U-N-S, LinkedIn URL), function filters, daily watchlist changes. Tiers and themes stay in Hunter. | Sends: matched events only, batched ≤1 per account per day; each with source, date, description, evidence |
| **When** | At install, then daily changes plus a weekly reconciliation | 90-day history at start, then same-day pushes |

- **One subscription per org:** Salesforce doesn't resell data, so it flows vendor → org, never through a central feed (#88).
- **Standardized:** CloudEvents envelope via Standard Webhooks, described in AsyncAPI; multi-ID matching; a fixed signal vocabulary; **source, date and description on every event**; metering fields; dedupe and expiry; license scope (#94).
- **Vendors compete on:** coverage, accuracy, freshness, unique signals, price.
- **The vendor charges per matched event** (passes the org's filters). Nothing for noise, empty results or duplicates. Contact enrichment is per hit (#95).
- **Why Apollo joins:** distribution to every Hunter org with no sales cycle; recurring revenue instead of one-off pulls; low cost to serve; Salesforce bills and pays out; defense against webhook-native rivals (#97).

---

## 10 · Right to win and why now
**Right to win (#99):**
1. **CRM initial context:** Hunter starts from the customer's own CRM, activity and won deals.
2. **Rep- and team-level learning:** it learns each rep's and team's motion.
3. **Vendor integrations without contracts:** many vendors, one standard, one Flex Credit bill.

**Why teams switch (#100):** no cold start · it gets better with use, and the learning stays in the org · one brief instead of several point tools. **Low risk:** nothing to migrate; the rollout is the trial; spend is capped from day one.

**Why now (#101):** competitors already push (Common Room, Warmly, Clay); agents can now do the overnight work, not just alert; consolidation pressure on point tools `[assumption]`.

**Who decides:** the CRO buys; RevOps runs it; AE usage earns the rollout.

---

## 11 · Hypotheses
| Tag | If… | Then… | Success metric |
|---|---|---|---|
| **[Product] #1** | AEs get a short, explained, quota-framed brief | they act on it and it creates incremental pipeline | ≥40% "very disappointed"; ≥60% positive task interaction; +20% pipeline |
| [Data] | signals show up before opp creation in won deals | monitoring has something to find | Retro replay recall ≥60% |
| [Product] | Hunter uses CRM context and learning | it beats vendor-only precision | ≥80% precision per signal |
| [Cost] | we listen instead of watch | cost stays low at 200K accounts | ≤$11 per AE per month |
| [Partner] | Apollo gets distribution and recurring revenue | it builds push on our standard | Apollo push live at M3 |

**The #1 assumption and its test (#102–103):** 10+ mid-market AEs working a book of business in Salesforce today, across various markets. **Pass = 40% or more say they'd be "very disappointed" if it were taken away.**

---

## 12 · Metrics (#104)
| Objective | Metric | Current → Target | Rationale |
|---|---|---|---|
| **North star** | Incremental pipeline per AE, Tier 1–2 | 0 → **+20%** vs not-yet teams | The CRO's buying reason `[assumption]` |
| Adoption | "Very disappointed" | — → **≥40%** | Product-market-fit survey bar |
| **Input** | Positive task interaction rate | — → **≥60%** | Sellers doing the work = trust |
| Quality | Signal precision (golden set) | — → **≥80%** | Same as the earnings theme gate (#32) |
| **Safeguard** | Monitoring cost per AE per month | ~$600K naive → **≤$11** | ≤2% of the Max seat `[assumption]` |
| Business | Pushing Gateway vendors; per-org Flex Credits | 1 pull-only → **3 pushing** | Recurring consumption |

**The logic:** sellers act (input) → pipeline grows (north star) → cost stays under the bar (safeguard).

---

## 13 · Scope and milestones (#105)
**In v1:** three signals · mid-market AEs (+ SDRs) · setup with the retro analysis · the brief (Salesforce + Slack) · act vs keep watching · account plan updates and learning.

*Out of scope:* private-company news (next after v1) · sending without approval (never) · account management · enterprise until mid-market proves it · more vendors and intent signals.

| Milestone | Exit condition |
|---|---|
| **M1 · Offline** (replay, golden set, bake-off) | Signals precede opps; precision ≥80%; cost ≤ bar |
| **M2 · Pilot** (10+ MM AEs, one design partner) | ≥40% very disappointed; ≥60% interaction |
| **M3 · Standard + Apollo push** (+2 vendors) | Vendors build on it; cost holds at 200K |
| **M4 · Staggered rollout → broad availability** | +20% incremental pipeline vs not-yet teams |

---

## 14 · What extends Hunter today vs what's new
| Extends (exists today, `hunter-today.md`) | New |
|---|---|
| Goal-based planning → **path to quota** | TAM tiers and the act gate |
| Meeting prep (pilot) → **"since your last touch"** | Vendor **push** subscriptions + the signal standard |
| Memory on records → **account plan updates** | Job-change and earnings-call signals |
| Approval rules + Agent Script → **customer-facing approval** | Signal rules UI with receipts |
| Nightly learning + editable learnings → **feedback loop** | Retro analysis at setup + golden-set evals |
| Data Vendor Gateway + Apollo actions → **verify / act enrichment** | Cost and trust view; per-org Flex Credit caps |

---

**Prototype:** [hunter-tam-monitoring.vercel.app](https://hunter-tam-monitoring.vercel.app) · **Skill file:** [`SKILL.md`](SKILL.md) · **Evals:** [`evals/`](evals/) · **Decisions:** [`decisions.md`](decisions.md)
