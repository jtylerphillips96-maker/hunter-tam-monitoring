# Hunter TAM Monitoring
*Take-home · Dec 2026 · Concept, mock data · [Prototype](https://hunter-tam-monitoring.vercel.app) · [Skill file](https://github.com/jtylerphillips96-maker/hunter-tam-monitoring/blob/main/2.%20Product/SKILL.md) · [Repo](https://github.com/jtylerphillips96-maker/hunter-tam-monitoring)*

**Hunter watches the whole TAM so every AE starts the day knowing which accounts to work, why now, and what Hunter already did. The org pays only when something changes.**

**Key insight:** books tell AEs *who*. Nothing tells them *when*. Watching the naive way, one agent action per account per day, costs **~$600K/month** (200K accounts × 30 days × $0.10 per Agentforce action). **So Hunter listens instead. Vendors push what changed, and a quiet account costs ~$0.**

---

### 1 · How Hunter decides ([`SKILL.md`](https://github.com/jtylerphillips96-maker/hunter-tam-monitoring/blob/main/2.%20Product/SKILL.md))
`Vendor pushes a change → rules screen it → Hunter verifies it → act or keep watching → morning brief`
- **Tiers decide where:** RevOps tiers the TAM (T1 = top 5%). AEs get T1–2; SDRs get T3–4.
- **Signals decide when:** setup checks each signal against the org's last 6 months of wins and ranks it by how often it showed up ≤90 days before close. Signals that pass the 80% eval bar go live; the next ones run in **Preview**.
- **When to act:** **Strong** names an initiative plus a number, date or owner; **Medium** states a priority; **Weak** never surfaces. One Strong, or two Mediums within 30 days, puts a T1–2 account in *Act today*. A single Medium goes to *Keep watching* for a 14-day re-check.
- **What the AE sees:** a High / Medium / Low feed by impact; T1 moves tie to account strategy.
- **Who sends:** Hunter does the internal work; the rep approves anything customer-facing. Reps can ask RevOps to auto-send follow-ups to existing contacts. New contacts always need it.
- **Spend:** signals are set and billed for the whole org, **~$29.5K/month for 200K accounts** `[assumption]`. A new contact's email comes out of each AE's monthly budget (15K credits, ~$75).
- **Conflicts:** vendor wins on events, CRM activity on history, CRM fields last. *Example:* the vendor says Priya joined Meridian Nov 29; the CRM logs her at a Dec 10 QBR she declined, and her email bounced Dec 3. **Confirmed for $0.**

---

### 2 · Vendor partnership: hiring surges with Apollo
**Apollo's Job Posting Enrich is pull-only today: a 200K sweep takes ~4 days. We make it push.**
`Admin subscribes → Apollo sends 90 days of history → pushes matched events → Apex webhook → Platform Event → Signal record → Hunter scores it (2× baseline + size floor + JD need) → brief`
- **Who builds what:** Salesforce owns the standard (Signal schema, watchlist contract, metering), scoring and the brief. Apollo builds a managed package and a push service. **Signal records are a Gateway primitive**, so Slackbot and Marketing Cloud reuse them.
- **Data and timing:** Hunter sends watchlist IDs, function filters and daily changes. Apollo sends ≤1 filtered batch per account per day.
- **Standards:** CloudEvents over Standard Webhooks; domain, D-U-N-S and LinkedIn matching; **source, date and description on every event**.
- **Pricing:** **per matched event** (it passed the org's filters). Nothing for noise, empty results or duplicates. One subscription per org. **Salesforce doesn't resell data.**
- **Why Apollo says yes:** every Hunter org, no sales cycle, recurring revenue, net of a disclosed fee (between AWS's 3% and AppExchange's 15–25%). *Risk:* if Apollo won't push, TheirStack and PredictLeads sell per-event webhooks today.

---

### 3 · Adoption
- **Why switch:** **no cold start** (setup learns from your wins), **it learns** from each rep inside your org, and **one Flex Credit bill** instead of several point tools.
- **Low risk:** nothing to migrate, spend capped from day one, and the staggered rollout is the trial.
- **#1 hypothesis:** if AEs get a short, explained, quota-framed brief, then they act on it and build incremental pipeline. **Test:** 10+ mid-market AEs. **Pass = ≥40% "very disappointed."**
- **North star:** pipeline **+20% vs not-yet teams** `[assumption]` → **Input:** positive task interaction **≥60%** → **Safeguard:** signal precision **≥80%**. **The logic:** acting on the right signals builds pipeline.

*Out of scope for v1:* private-company news (next), cold sends without approval (never), enterprise (later).
