# Hunter TAM Monitoring
*Take-home · Dec 2026 · Concept, mock data · [Prototype](https://hunter-tam-monitoring.vercel.app) · [Skill file](https://github.com/jtylerphillips96-maker/hunter-tam-monitoring/blob/main/2.%20Product/SKILL.md) · [Repo](https://github.com/jtylerphillips96-maker/hunter-tam-monitoring)*

**Hunter watches the whole TAM so every AE starts the day knowing which accounts to work, why now, and what Hunter already did. The org pays only when something changes.**

**Key insight:** books tell AEs *who*. Nothing tells them *when*. Watching the naive way, one agent action per account per day, costs **~$600K/month** (200K accounts × 30 days × $0.10 per Agentforce action). **So Hunter listens instead. Vendors push what changed, and a quiet account costs ~$0.**

---

### 1 · How Hunter decides ([`SKILL.md`](https://github.com/jtylerphillips96-maker/hunter-tam-monitoring/blob/main/2.%20Product/SKILL.md))
`Vendor pushes a change → rules screen it → Hunter verifies it → act or keep watching → morning brief`
- **Tiers decide where:** set when books are built, from each account's firmographic and behavioral data (T1 = top 5%). AEs get T1–2; SDRs get T3–4.
- **Signals decide when:** setup finds the signals that showed up in the 90 days before each opp opened across 6 months of wins, so longer sales cycles look further back.
- **When to act:** each signal gets a weight from how often it came before a win; weights add up to 100. An account scores the sum of its last 30 days of signals (full points for a need with a number, date or owner; half if implied). At **45+**, a T1–2 account goes to *Act today*; 15–44 gets a 14-day re-check. Reps never see the score; RevOps checks it against real wins.
- **What the AE sees:** a High / Medium / Low feed by impact; T1 moves tie to account strategy.
- **Who sends:** Hunter does the internal work; the rep approves anything customer-facing. After completing multiple tasks of the same type, Hunter asks if the rep wants to auto-approve.
- **Spend:** signals are billed to the whole org: **~$18K/month for 200K accounts** `[assumption]`.
- **Conflicts:** vendor wins on events, CRM activity on history, CRM fields last. *Example:* the vendor says Priya joined Meridian Nov 29; the CRM logs her at a Dec 10 QBR. She declined that QBR, and her email bounced Dec 3, so the vendor is right.

---

### 2 · Vendor partnership: hiring surges with Apollo
Today Hunter can pull Apollo's job postings when someone asks, but a sweep of 200K accounts takes about four days. **We flip it to push.**

**How it works.** RevOps subscribes once. Hunter sends the watchlist (domain, D-U-N-S, LinkedIn URL) and the functions that matter, like finance ops, updated daily. Apollo backfills 180 days, then sends at most one event per account per day: that day's new postings, bundled, only if they pass the org's filters. It lands via an Apex webhook as a Signal record; Hunter checks the account's 90-day baseline (2×, above a size floor), reads the JDs and scores it. **One clean update a day, not a stream of duplicates.**

**Who builds what.** Salesforce sets the standard: Signal schema, watchlist contract and metering on CloudEvents and Standard Webhooks, with source, date and description on every event. Apollo builds a managed package and the push service. **Signal records are a Gateway primitive, so Slackbot and Marketing Cloud reuse them.**

**How it's priced.** The org pays per matched event in Flex Credits, nothing for noise, empty results or duplicates. One subscription per org; Salesforce doesn't resell data. Apollo gets every Hunter org with no sales cycle and recurring revenue, net of a disclosed fee (between AWS's 3% and AppExchange's 15–25%). *Risk:* if Apollo won't push, TheirStack and PredictLeads sell per-event webhooks today.

---

### 3 · Adoption
- **Why switch:** **no cold start** (setup learns from your wins in CRM and integrations), **it learns** from each rep inside your org, and **one Flex Credit bill** instead of contracts with several point tools.
- **Low risk:** nothing to migrate, spend capped from day one, and the staggered rollout is the trial.
- **#1 hypothesis:** if AEs get a short, explained, quota-framed brief, then they act on it and close more deals. **Test:** 10+ mid-market AEs. **Pass = ≥40% "very disappointed."**
- **North star:** revenue won **+20% vs not-yet teams** `[assumption]` → **Online:** task view-to-completion **≥60%** → **Offline:** signal precision **≥80%** on won/lost replays before a signal goes live. **The logic:** acting on the right signals builds pipeline.

*Out of scope for v1:* private-company news (next), cold sends without approval (never), enterprise (later).
