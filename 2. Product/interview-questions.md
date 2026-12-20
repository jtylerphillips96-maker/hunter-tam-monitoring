# Interview Questions: approved list (all 20 approved, 2026-12-20)

Format: each question is generic. The *Recommended* lines underneath come from the take-home prompt, as a starting point to react to.

## Round 1: Framing → one-pager

**Q1. Personas** ✅
"Who are we building for? Describe each persona: their role, what they're responsible for, their constraints, and why today's tools fail them."
*Recommended (from the take-home):*
- **Seller / Account Executive:** Hunter's primary user, who gets the morning brief
- **Whoever sets up monitoring:** the take-home asks "who sets it up," which is likely RevOps or a sales admin
- **Sales leader:** wants more revenue closed

**Q2. Problems** ✅
"What problems are we solving? For each one: what happens, and what's the evidence?"
*Recommended (from the take-home):*
- Hunter's vendor integrations only do **one-off, pull-style enrichment**, not ongoing monitoring
- At **200,000 accounts**, no seller can watch them all, so they don't know **which accounts need attention or why now**
- Monitoring has to stay **cost efficient**: enriching everything all the time doesn't scale
- Sellers need to **trust** what's surfaced and know **what's already been done**

**Q3. Business impact** ✅
"What's the business impact if we solve these problems, or if we don't?"
*Recommended (from the take-home):*
- **The customer closes more revenue.** The take-home names this as the ultimate measure of success.
- **Sellers choose Hunter over other AI tools.** The take-home names this as the first measure of success.
- **Pass-through enrichment revenue for Salesforce.** Hunter invoices the customer's admin for vendor enrichment charges, so monitoring drives that consumption.
- **Cost-efficient at scale.** Watching 200,000 accounts has to cost less than the value it creates.

**Q4. Use cases** ✅
"What use cases are we targeting? For each one: who's involved, what triggers it, and what's the outcome?"
*Recommended (from the take-home):*
- **Setting up monitoring:** a sales team gets Hunter watching its whole TAM of 200,000 accounts
- **Customer job change:** someone who worked at an existing customer joins a prospect account
- **Earnings call:** an executive discusses an initiative the seller can help with
- **Hiring surge:** a target account speeds up hiring in a relevant function
- **The morning brief:** each morning the seller sees which accounts need attention, why now, and what Hunter has already done

## Round 2: Signals and setup → prototype

**Q5. Setup** ✅
"How does a user get started? Who sets it up, what do they provide, what does the product figure out on its own, and what stays in their control?"
*Recommended (from the take-home):*
- **Who sets it up:** the take-home asks this directly
- **What input Hunter needs:** for example the TAM itself (200,000 accounts)
- **What Hunter infers from sales history:** Hunter auto-learns the customer's sales motion from past call recordings, emails and CRM data
- **What the user controls:** the take-home asks this directly
- **Spend:** Hunter can enrich through ZoomInfo, Demandbase and Apollo without a pre-existing contract, and invoices the admin for those charges

**Q6–Q8 shared question:** "For this signal: what counts as a meaningful match, how does the user define it, and what does the product suggest from what it already knows?"

**Q6. Signal: Customer job changes** ✅
*Recommended (from the take-home):*
- **The trigger:** someone who worked at an existing customer joins a prospect account
- **The take-home asks:** how does the user identify the **customer relationships** and **role changes** that matter?
- **What Hunter can infer:** relationships from past call recordings, emails and CRM data
*Follow-ups:*
- **Which customers count?** For example active, churned, or only happy ones.
- **Which relationships count?** For example champion, economic buyer or end user, and how strong the relationship was.
- **Which role changes count?** For example seniority, function, and how long ago they moved.
- **Which destination accounts count?** For example only accounts in the TAM and a good fit.
- **Who gets it?** Does this signal mean something different to an SDR than to a closing AE?

**Q7. Signal: Earnings calls** ✅
*Recommended (from the take-home):*
- **The trigger:** an executive discusses an initiative the seller can help with
- **The take-home asks:** how does the user **describe what to listen for**?
- **Required:** show a **transcript passage that would qualify**
- **What Hunter can infer:** themes from the customer's won deals, for example what problems buyers raised on past calls
*Follow-ups:*
- **How does the user describe it?** For example plain language, keywords, or themes Hunter suggests.
- **Who has to say it?** For example the CEO or CFO only, or any executive, and in prepared remarks or in the Q&A.
- **How strong does it have to be?** A passing mention vs a funded initiative with a timeline or budget.
- **What shouldn't qualify?** A near-miss passage, to show the line between a match and noise.
- **Coverage:** most of a 200K TAM is likely private companies with no earnings calls. Does the signal stretch to similar sources, such as investor days or press releases, or stay public companies only?
- **Who gets it?** SDR vs closing AE.

**Q8. Signal: Hiring surges** ✅
*Recommended (from the take-home):*
- **The trigger:** a target account speeds up hiring in a relevant function
- **The take-home asks:** **which roles count**, and **what makes the increase meaningful for that account**?
- **What Hunter can infer:** which functions and roles bought from you in past won deals
*Follow-ups:*
- **Which roles count?** Functions, seniority, and specific titles or skills. For example, a data-engineering surge vs any engineering hiring.
- **What's "meaningful" for that account?** Compared with its own past hiring, its size, or similar companies. For example, 10 openings is a surge at 200 employees and noise at 50,000.
- **Over what window?** For example a 30-day spike vs a 90-day trend.
- **What should be filtered out?** For example reposted listings, backfills or seasonal hiring.
- **Who gets it?** SDR vs closing AE.

**Q9. The morning brief** ✅
"Walk me through the user's experience when the product delivers. What do they see, what has the product already done, and what do they do next?"
*Recommended (from the take-home):*
- **The moment:** every morning, the seller knows which accounts need attention, why now, and what Hunter has already done
- **Required:** **two accounts from the same TAM**: one Hunter **acts on** and one it **keeps watching**
- **Show:** what the seller sees, what Hunter has done, and **why the two accounts get different treatment**
*Follow-ups:*
- **Account A (acted on):** which signals fired, why that's enough to act, what Hunter did (for example enriched contacts, drafted outreach, booked something), and what still needs the seller.
- **Account B (kept watching):** what fired, why it isn't enough yet, and what would push it over the line.
- **Where does the seller see it?** For example a Hunter home screen, Slack, email or inside Salesforce.
- **What's shown for "why now"?** The evidence and sources, so the seller trusts it.
- **What can the seller do?** For example approve, edit, dismiss, or "not now," and does Hunter learn from that?
- **Spend:** does the seller see what was spent on enrichment, or is that only the admin's concern?
- **Who gets it?** Does the brief look different for an SDR than for a closing AE?

## Round 3: Agent behavior → SKILL.md + evals

**Q10. Focus, spend, act** ✅
"How should the agent decide what to do on its own? Where does it focus, when does it spend money, and when does it hand off to the user?"
*Recommended (from the take-home):*
- **The take-home asks:** how Hunter decides **where to focus**, **when to spend money on enrichment**, and **when to tell the seller to act**
- **Required:** write this as **the skill file you'd give Hunter** to prioritize accounts
- **The constraint:** monitor the entire TAM **cost efficiently**, and act **at the right time**
*Follow-ups:*
- **Focus:** how are 200K accounts ranked? For example fit, signal strength, stacked signals, recency, or the seller's capacity.
- **Spend:** what has to be true before Hunter pays for enrichment? Is there a budget cap per account, per day or per team?
- **Cost architecture:** cheap screening across everything, then paid depth only where it counts? For example **Parallel plus a decision model** vs an LLM call on every account.
- **Act vs keep watching:** what's the threshold, and what can Hunter do on its own vs what needs the seller's approval?
- **Timing:** when is it too early to act on a signal, and when is it too late?
- **Learning:** how does seller feedback (dismissed, acted on, deal won) change the next decision?
- **Who gets it?** Do the rules differ for an SDR vs a closing AE?

**Q11. Conflicting data** ✅
"When two sources disagree, what should the agent believe and what should it do? Walk me through one example."
*Recommended (from the take-home):*
- **Required:** apply the skill file's instructions to **one example where a vendor report conflicts with CRM history**
*Follow-ups:*
- **The example:** what's the conflict? For example a vendor says the champion moved to a prospect, but the CRM shows them active on an open opportunity last week. Or a vendor reports a hiring surge, but the CRM says the account churned over budget cuts.
- **Which source wins, and why?** Recency, source reliability, first-party vs third-party data, or how much evidence each has.
- **What does Hunter do?** For example verify with a second vendor (and is that worth paying for?), hold, flag it to the seller, or act anyway.
- **Fixing the record:** does Hunter update the CRM, suggest an update, or leave it alone?
- **What does the seller see?** How is the uncertainty shown so they still trust Hunter?

**Q12. Evals** ✅
"How do we know the agent is making the right calls? What would we test it against, and what does good look like?"
*Recommended (from Tyler's notes and the take-home):*
- **Agent behavior = skill file + evals**
- **Choosing an implementation:** an eval set decides which signal implementation performs best, for example **Parallel plus a decision model** vs an LLM call on every account
- **The take-home's bar:** sellers **trust** Hunter to recognize when an account deserves attention and to act at the right time, cost efficiently
*Follow-ups:*
- **The eval set:** where do the labeled examples come from? For example past won and lost deals replayed against historical signals, accounts sellers labeled, or synthetic cases.
- **What gets scored?** Signal match quality (precision and recall per signal), the act-vs-watch call, the spend decision, and how conflicts are handled (the Q11 case).
- **What does good look like?** For example the precision needed before sellers trust it, and an acceptable cost per actioned signal.
- **Comparing implementations:** what does each approach cost and how accurate is it, per signal?
- **In the prototype or write-up:** do we show a few sample eval cases, or describe the method?

**Q13. Design principles** ✅
"What are the design principles, the non-negotiable rules behind every decision?"
*Recommended (from the take-home):*
- **Trust:** sales teams should be able to **trust** Hunter to monitor their entire TAM
- **Timing:** recognize when an account deserves attention, and act **at the right time**
- **Cost:** all of it **cost efficiently**
- **Transparency:** the seller always knows **why now** and **what Hunter has already done**
*Follow-ups:*
- **Seller control:** where's the line between Hunter acting on its own and asking first?
- **Explainability:** does every surfaced account have to show its evidence and sources?
- **Signal vs noise:** is it better to miss a signal than to flood the seller with alerts?
- **Build vs repeat:** how does this extend what Hunter already ships, rather than duplicating it?

## Round 4: Vendor partnership → one-pager

**Q14. Signal trace: setup to action** ✅
"Pick one capability and trace it end to end at full scale. What does each party build, and what data moves between them, and when?"
*Recommended (from the take-home and Tyler's notes):*
- **The take-home asks:** pick **one signal** from the prototype, and say how you'd monitor **all 200,000 accounts** for it
- **Trace it from setup to action:** what do **Hunter and the vendor each build**? What **data do they exchange, and when**?
- **Starting point:** today's vendor integrations are **one-off, pull-style enrichment**
- **The shift:** from Hunter pulling vendor data on demand to an ongoing monitoring model (for example, subscribing to signals with events pushed by vendors)
*Follow-ups:*
- **Which signal, and why?** For example job changes, which vendors already track at scale, or hiring surges, where job-posting data is plentiful.
- **Setup:** what does Hunter send the vendor? For example a watchlist of 200K accounts, the people to track, and the match criteria.
- **Detection:** who decides what counts as a match: the vendor (it filters, then pushes only matches) or Hunter (the vendor pushes everything, and Hunter filters)?
- **Delivery:** push or webhook, batched or real time, and how often?
- **Action:** what happens once the event reaches Hunter? For example scoring, an enrichment decision, then the morning brief.
- **Keeping the watchlist current:** how do account and contact changes in the CRM get back to the vendor?

**Q15. Standards and economics** ✅
"What should be the same across every partner, how does each side make money, and why would a partner choose to be part of this?"
*Recommended (from the take-home):*
- **The take-home asks:** what would you **standardize across vendors**?
- **What would the vendor charge for?**
- **Why would they want to offer it through Hunter?**
- **Starting point:** Hunter enriches with no pre-existing contract and **invoices the customer's admin for pass-through enrichment charges**
*Follow-ups:*
- **Standardize:** for example a common signal event schema, how entities are matched (account and person IDs), confidence scores, delivery (webhooks), SLAs, and cost metadata on every event.
- **What stays vendor-specific:** where should vendors compete? For example coverage, accuracy, freshness, or unique signals.
- **Pricing unit:** per account watched, per match delivered, per enrichment, or a tier. Which one lines up the vendor's incentives with the seller getting fewer, better alerts?
- **Cost to the customer:** how does spend stay predictable at 200K accounts? For example caps, budgets, or an estimate up front.
- **Why vendors join:** for example distribution to Salesforce's customer base, no sales cycle or contract, and usage-based revenue.
- **What the vendor gives up:** for example owning the customer relationship and the UI. Why is that worth it?
- **Cost architecture:** where do cheaper paths like **Parallel plus a decision model** fit next to the paid vendor data?

## Round 5: Adoption and delivery → one-pager

**Q16. Right to win and why now** ✅
"Why would a team switch to this from what they use today? What's our unique advantage, who are the alternatives, and why now?"
*Recommended (from the take-home):*
- **The take-home asks:** why would a sales team **move this workflow from another GTM tech tool to Hunter**?
- **The success bar:** it **compels sellers to use Hunter over other AI tools**
- **Hunter's stated differences:** sales skills out of the box, it **auto-learns the sales motion** from calls, emails and CRM data, and it has **built-in vendor access with no contracts**
*Follow-ups:*
- **Alternatives today:** for example UserGems (job changes), 6sense or Demandbase (intent), Apollo or ZoomInfo alerts, Clay tables, Common Room, or general AI tools. What is each missing? (The background research adds a competitor list.)
- **The real switching reason:** one place instead of five tools, context from your own CRM and calls, actions already taken, or cost?
- **Switching cost:** what does the team give up or have to migrate, and what makes it low risk to try?
- **Why now:** for example the move from pull to push monitoring, agent maturity, or tool consolidation pressure.
- **Who decides:** does the seller pull Hunter in, or does RevOps or leadership consolidate onto it?

**Q17. Hypotheses and the #1 assumption** ✅
"What are we betting is true? Which assumption matters most, and how would we test it with a customer?"
*Recommended (from the take-home):*
- **The take-home asks:** what's **the most important assumption** you'd test with a customer, **and how**?
- **What's at stake:** success means sellers choose Hunter over other AI tools and close more revenue
*Follow-ups:*
- **Candidate hypotheses:** for example:
  - sellers act on a short, explained daily brief more than on raw alerts
  - context Hunter auto-learns makes signals more accurate than vendor-only tools
  - cheap screening plus paid depth holds accuracy at an acceptable cost
  - vendors will push events in a standard format
- **Picking #1:** which one, if wrong, breaks the whole thing?
- **The test:** who's the design partner, what's the setup (for example a shadow pilot against their current tool, or A/B across seller teams), how long does it run, and what result proves or disproves it?
- **Persona or segment:** test with SDRs or closing AEs first? Mid-market or enterprise?

**Q18. Metrics** ✅
"How do we measure success? What metrics, moving from what to what?"
*Recommended (from the take-home):*
- **Ultimate outcome:** sellers **close more revenue**
- **Adoption:** sellers **use Hunter over other AI tools**
- **Efficiency:** monitoring the TAM **cost efficiently**
- **Trust:** sales teams **trust** Hunter's calls
*Follow-ups:*
- **Leading indicators:** for example the brief open rate, the act rate on surfaced accounts, and how many of Hunter's drafts are approved without edits.
- **Pipeline:** meetings booked and pipeline created from signals, compared with the team's current tool or a control group.
- **Cost:** cost per actioned signal, and enrichment spend against pipeline created.
- **Quality:** signal precision from the evals in Q12, and how often sellers dismiss what's surfaced.
- **Business side:** flex-credit consumption, and the number of active vendors and signals.

**Q19. Scope and milestones** ✅
"What's in the first version, what's explicitly out, and how do we deliver it? What are the milestones, and what does each one prove?"
*Recommended (from the take-home and Tyler's notes):*
- **Scope boundary:** turn one-off, pull-style enrichment into **ongoing TAM monitoring**: the three signals, the morning brief, and act vs keep watching
- **Where it sits:** how this builds on today's pull-style, one-off enrichment (`hunter-today.md`)
*Follow-ups:*
- **In the MVP:** which signals launch first, which persona first (SDR or closing AE), and which segment (mid-market or enterprise)?
- **Explicitly out:** for example extra signal types, sending outreach automatically without approval, or more vendors past the first few. Say why each is out.
- **Milestones:** for example:
  1. evals and the cost architecture proven offline
  2. a design-partner pilot with one vendor and one signal
  3. the standard schema, with more vendors onboarded
  4. general availability
- **What each one proves:** the question each milestone answers before the next one starts.

**Q20. One-liner** ✅
"Now that we've designed it, what's the one-line summary of what we're proposing?"
*Recommended (from the take-home):*
- It has to cover the customer's ask: Hunter **watches the whole TAM** and every morning tells sellers **which accounts need attention, why now, and what Hunter already did**, **cost efficiently**
- It's asked last on purpose, so the one-liner comes out of the decisions instead of driving them
*Follow-ups:*
- **Test:** could a sales leader repeat it after reading it once?
- **Lead line:** does it become the opening line of the Google Doc one-pager?
