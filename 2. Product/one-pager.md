# Hunter TAM Monitoring
*Take-home · Dec 2026 · Concept, mock data · [Prototype](https://hunter-tam-monitoring.vercel.app) · [Skill file](https://github.com/jtylerphillips96-maker/hunter-tam-monitoring/blob/main/2.%20Product/SKILL.md) · [Repo](https://github.com/jtylerphillips96-maker/hunter-tam-monitoring)*

**Hunter watches the whole TAM so every AE starts the day knowing which accounts to work, why now, and what Hunter already did. The org pays only when something changes.**

**Key insight:** books tell AEs *who*. Nothing tells them *when*. Watching the naive way, one agent action per account per day, costs **~$600K/month** (200K accounts × 30 days × $0.10 per Agentforce action). **So Hunter listens instead. Vendors push what changed, and an account with no changes costs ~$0.**

---

### 1 · How Hunter decides ([`SKILL.md`](https://github.com/jtylerphillips96-maker/hunter-tam-monitoring/blob/main/2.%20Product/SKILL.md))
`Vendor pushes a change → rules screen it → Hunter verifies it → act or keep watching → morning brief`

**Where to look.** Tiers are set when books are built, from each account's firmographic and behavioral data (T1 = top 5%). AEs get T1–2; SDRs get T3–4.

**When to act.** For each closed-won account, Hunter looks at the 90 days before the sales cycle started, using a representative sample if there are many wins. Salesforce pays for this one-time history pull in Flex Credits, as a free preview. Hunter finds which signals, and which combinations, best predict a win, and rates every account **High (act now), Medium (act soon) or Low (watch)**. There's no score, just the rating. We track precision and recall on the wins and favor recall: **missing a real High costs a deal.** A retro on every new win retrains the model monthly.

**What the AE sees.** A feed ranked High / Medium / Low, then by impact on their number, with T1 moves tied to the account strategy. Hunter does the internal work; the rep approves anything customer-facing. After a rep completes several tasks of the same type, Hunter asks if they want to auto-approve it.

**When sources disagree.** The vendor wins on events, CRM activity on history, and CRM fields come last. Say the vendor reports that Priya joined Meridian on Nov 29, but the CRM logs her at a Dec 10 QBR. She declined that QBR and her email bounced Dec 3, **so the vendor is right.**

---

### 2 · Vendor partnership: hiring surges with Apollo
Today Hunter can pull Apollo's job postings when someone asks, but a sweep of 200K accounts takes days. **We flip it to push.**

**How it works.** RevOps subscribes once. Hunter sends the watchlist (domain, LinkedIn URL) and the functions that matter, like finance ops, updated daily. Apollo sends the history for setup, then at most one event per account per day: that day's new postings, bundled, only if they pass the org's filters. It lands via an Apex webhook as a Signal record. The model rates the surge High, Medium or Low against the hiring that came before past wins, and reads the JDs for the need. **One clean update a day, not a stream of duplicates.**

**Who builds what.** Salesforce sets the standard: Signal schema, watchlist contract and metering on CloudEvents and Standard Webhooks, with source, date and description on every event. Apollo builds a managed package and the push service. **Signal records are a Gateway primitive, so other Salesforce products can leverage it.**

**How it's priced.** The org pays per matched event in Flex Credits, nothing for noise, empty results or duplicates. One subscription per org; Salesforce doesn't resell data. Apollo gets every Hunter org with no sales cycle and recurring revenue, net of a disclosed fee. **Apollo does it because they don’t want to lose out on distribution.**

---

### 3 · Adoption
**Why switch?** There's no cold start: setup learns from your wins in CRM and integrations. It learns from each rep inside your org. And it's one Flex Credit bill instead of contracts with several point tools. Nothing to migrate, cost-efficient by design, and we offer a free trial to start with a team at the company. **Low risk to start.**

**The bet.** If AEs get a short, explained, quota-framed brief, then they act on it and close more deals. We test it with 10+ mid-market AEs. **It passes if ≥40% would be "very disappointed" without it.**

**How we measure it.** The north star is revenue won, +20% vs not-yet teams. Usage: hunter task view-to-completion rate ≥60%. Quality: signal recall ≥80% on closed/won opportunities for an account.

*Out of scope for v1:* expansion/upsell signals for account managers,
