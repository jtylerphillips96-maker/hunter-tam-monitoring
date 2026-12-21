# Hunter TAM Monitoring
*Take-home · Dec 2026 · Concept, mock data · [Prototype](https://hunter-tam-monitoring.vercel.app) · [Skill file](https://github.com/jtylerphillips96-maker/hunter-tam-monitoring/blob/main/2.%20Product/SKILL.md) · [Repo](https://github.com/jtylerphillips96-maker/hunter-tam-monitoring)*

**Hunter watches your whole TAM so every morning AEs know which accounts to work, why now, and what Hunter already did, paid for only when something changes.**

**Key insight:** books already say *who*. Nobody tells the AE *when*. Hunter pulls vendor data when asked; it doesn't watch. Naive watching (an agent action per account per day) costs ~$600K/month. **We listen instead: a quiet account costs ~$0.**

---

### 1 · Agent behavior ([`SKILL.md`](https://github.com/jtylerphillips96-maker/hunter-tam-monitoring/blob/main/2.%20Product/SKILL.md))
- **Where to focus:** tiers decide *where*, signals decide *when*. RevOps tiers the TAM (T1 top 5% → T4 bottom 50%). Only **Tier 1–2** reach the AE's "Focus today." Tier 3–4 go to the SDR queue. Ranked by strength → stacking → freshness, capped by the AE's calendar.
- **When to spend:** **verify** enrichment decides whether an account surfaces; **act** enrichment gets the people. Cheapest call first, charged only on a hit, in Flex Credits under RevOps caps.
- **When to act:** T1 = one Strong or two Mediums; T2 = one Strong or two signals. Speed to lead (same day on earnings and hiring), but new execs get time and a warm path. **Customer-facing always needs the user's approval; internal work runs on its own within budget.**
- **Conflicts:** the vendor wins on events, CRM activity wins on history, CRM fields are the backup. *Example:* the vendor says champion Priya joined Meridian on Nov 29, but the CRM logs Priya at a Dec 10 QBR. Hunter reads inside the activity: Priya declined the invite; an email bounced Dec 3. **Confirmed, $0 spent**, CRM fix suggested to the owner, warm intro drafted.
- **Evals:** north star = **incremental pipeline**; online = **positive task interaction rate** (≥60%); offline = a golden set from won/lost replays anchored on opp creation (≥80% precision). A release must hold every score.

### 2 · Vendor partnership: hiring surges with Apollo
- **The shift:** Apollo already ships Job Posting Enrich to Hunter, **pull-only** (a 200K sweep takes ~4 days). We make it push.
- **Trace:** `Admin subscribes → Apollo sends 90 days of history → pushes matched events → Apex webhook → Platform Event → Signal record → Hunter scores (2× 90-day baseline + size floor + JD need) → brief`
- **Who builds what:** **Salesforce** sets the standard (Signal schema, setup and watchlist contract, usage metering) and runs scoring and the brief. **Apollo** builds a managed package on AgentExchange plus a push service. **Signal records are a Gateway primitive:** Hunter, Slackbot or Marketing Cloud subscribe to the same events; one vendor integration, many consumers.
- **Data and timing:** Hunter sends watchlist IDs + function filters (tiers and themes stay in Hunter), with daily changes. Apollo sends ≤1 filtered batch per account per day.
- **Standardize:** CloudEvents via Standard Webhooks; multi-ID matching (domain, D-U-N-S, LinkedIn URL); **source, date and description on every event**; metering fields. Vendors compete on coverage, accuracy, freshness and price.
- **Pricing:** **per matched event** (passes the org's filters). Nothing for noise, empty results or duplicates. One subscription per org; **Salesforce doesn't resell data.**
- **Why Apollo joins:** distribution to every Hunter org with no sales cycle; recurring revenue instead of one-off pulls; Salesforce bills and pays out monthly, net of a disclosed platform fee (between AWS 3% and AppExchange 15–25%). It gives up the UI and some margin.
- **Risks:** if Apollo won't build push, TheirStack and PredictLeads sell per-event webhooks today, and the standard keeps vendors swappable. Job changes come from vendors' outputs, never scraping; every event carries its license scope.

### 3 · Adoption
- **Why switch:** (1) **CRM initial context:** setup reads your won deals, so there's no cold start; (2) **rep- and team-level learning** that stays in your org; (3) **vendors without contracts:** one brief, one Flex Credit bill instead of several point tools.
- **Low risk:** nothing to migrate; the staggered team rollout is the trial; spend is capped from day one.
- **#1 assumption:** if AEs get a short, explained, quota-framed brief, **they act on it and it creates incremental pipeline.**
- **The test:** 10+ mid-market AEs working a book in Salesforce, across markets. **Pass = ≥40% "very disappointed" if it were taken away.** Then a staggered rollout measures +20% incremental pipeline vs not-yet teams `[assumption]`.

*Out of scope for v1:* private-company news (next), sending without approval (never), account management, enterprise until mid-market proves it.
