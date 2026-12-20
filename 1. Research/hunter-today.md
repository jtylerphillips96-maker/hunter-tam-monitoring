# Hunter today: Salesforce's outbound AI sales agent

*Research date: 2026-12-20. Every claim has a source link. "Unconfirmed" means I could not find a primary source. Vendor and competitor content is marked where it may be biased.*

---

## TL;DR

1. **"Hunter" is the public product name.** Salesforce markets "Hunter by Sales Cloud" as a long-running AI sales agent. It starts with outbound prospecting and continues through proposals and forecasting. It is "a sales-specific harness built into Agentforce Coworker" ([SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/)). It was announced on Sep 11, 2026 as one of seven named "job-ready" agents and is the first agent on Salesforce's new long-horizon runtime ([SF newsroom](https://www.salesforce.com/news/?p=95263)).
2. **It is still in pilot, not GA.** At Dreamforce the plan was "GA November '26" ([SF newsroom](https://www.salesforce.com/news/?p=95263)). The latest Salesforce post (Dec 7, 2026) says "pilot now, with broad availability planned for Q1 2027" ([SF blog](https://www.salesforce.com/blog/hunter-sales-agent/)). There is no standalone price. SalesforceBen reports it is bundled in Sales Cloud **Max Edition ($550/user/mo)** ([SalesforceBen](https://www.salesforceben.com/top-sales-cloud-announcements-at-dreamforce-26/)). The only named results-bearing customer is **Perk** (60% of NA pipeline, vendor-reported) ([SF blog](https://www.salesforce.com/blog/hunter-sales-agent/)).
3. **Data comes through a new "Salesforce Data Vendor Gateway".** It is a vendor marketplace: customers pull third-party data "without... separate integrations or vendor contracts" ([SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/)). There are 12 vendor logos, including ZoomInfo, Demandbase, Apollo, D&B, UserGems, HG Insights and Coresignal. Apollo, ZoomInfo and Demandbase are "flagship" partners. A Salesforce job post says vendor payouts are tied to customer **Flex Credit consumption** and targets 20+ vendors ([job post](https://www.dreamworkhq.com/job/b57f7856-8147-43df-bd64-40ff0c88d58d)).
4. **Signals are pulled when Hunter runs, not pushed to it.** Documented signals are intent (ZoomInfo, Demandbase), news (funding, leadership changes) and job postings (Apollo), plus CRM and conversation history. Hunter runs a nightly learning loop and produces a weekly prospect list and a daily pipeline snapshot ([SF blog](https://www.salesforce.com/blog/hunter-sales-agent/)). I found **no documentation** of contact-level job-change tracking, earnings-call monitoring, webhook or push ingestion from vendors, or configurable TAM watchlists and alerts.
5. **There is almost no independent customer voice yet.** I found no Reddit threads, G2 reviews of Hunter itself, or practitioner LinkedIn posts. Third-party commentary, much of it from competing vendors, is cautious. It worries about proof and reliability, CRM data quality, opaque pricing, and GDPR. Broader Agentforce complaints on G2 are about cost (the "Agentforce tax") and setup complexity.

---

## 1. What Hunter is and how Salesforce positions it

**Name and identity**
- "Hunter" is the public, marketed name. Salesforce uses "Meet Hunter, Your New Sales Agent" and "Hunter by Sales Cloud" ([SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/)). Customers can rename it ("give it their own name") ([SF newsroom](https://www.salesforce.com/news/?p=95263)).
- Salesforce describes it as "a long-running AI sales agent" that "turns revenue goals into coordinated action". The page says "Hunter starts with outbound and works towards outcomes" ([SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/)).
- **Architecture:** Hunter is a sales harness inside **Agentforce Coworker**. Coworker is GA, a $50/user/mo product per [Revexa](https://revexa.io/en/blog/salesforce-agentforce-hunter), described as an "autonomous AI teammate" ([SF Dreamforce blog](https://www.salesforce.com/blog/dreamforce-2026-announcements/)). Hunter is the **first agent on the long-horizon runtime**, which provides memory, durable execution and dynamic steering ([SF newsroom](https://www.salesforce.com/news/?p=95263)).
- **Surfaces:** Slack, Teams and Claude, with the same guardrails ([SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/)). The webinar page says it launches in Coworker first, with "Slack, Teams, Claude and other surfaces" following ([SF webinar](https://www.salesforce.com/events/webinars/meet-hunter-sales-agent/)).
- **Internal scope is broader than outbound.** A Salesforce PM job post describes Hunter as "an AI agent for all go-to-market work": prospecting, account management, renewals and upsell, built by a "new team" ([job post](https://www.dreamworkhq.com/job/b57f7856-8147-43df-bd64-40ff0c88d58d)).

**How it differs from Salesforce's other sales agents**

| Agent | Role per Salesforce / third parties | Source |
|---|---|---|
| **Hunter** | Outbound, long-running. Goes from research to outreach and continues past the first meeting to proposals and forecasting | [SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/) |
| **Agentforce SDR Agent** | Works leads already in the CRM: outreach, answering questions, booking meetings. "More customizable" | [Techila](https://techilaservices.com/insights/agentforce-for-sales-piper-hunter-sdr-agents), [Trailhead](https://trailhead.salesforce.com/content/learn/modules/agentforce-sales-agents-quick-look/discover-agentforce-sales-agents) |
| **Piper** | Inbound agent (from the Qualified acquisition, Apr 2026). Handles chat, voice and video, qualifies, books meetings. GA | [SF Dreamforce blog](https://www.salesforce.com/blog/dreamforce-2026-announcements/), [PPC Land](https://ppc.land/salesforces-hunter-agent-gets-demandbase-intent-data-with-no-extra-contract/) |
| **Prospecting Agent** | Older Sales Cloud agent. Daily ranked prospect lists from intent, fit and job-movement signals, delivered to Slack. ZoomInfo and Demandbase in screenshots. The Hunter pages do not say how the two relate | [SF Prospecting Agent](https://www.salesforce.com/sales/prospecting/agent/) |
| **Engagement Agent** | Hunter hands qualified contacts to it for automated outreach or a cadence (per one SF blog) | [SF blog Sep 14](https://www.salesforce.com/blog/?p=151800) |
| **Sales Coach** | Not prospect-facing. Plays the customer in role-plays and gives deal feedback | [Techila](https://techilaservices.com/insights/agentforce-for-sales-piper-hunter-sdr-agents) |
| **Momentum** (acquired Feb 2026) | Conversation capture into structured CRM data, plus deal alerts and daily briefs in Slack and Teams. GA Oct 2026. Hunter learns from it | [SalesforceBen](https://www.salesforceben.com/top-sales-cloud-announcements-at-dreamforce-26/), [SF blog](https://www.salesforce.com/blog/hunter-sales-agent/) |

- Salesforce says Hunter "can perform many tasks associated with an AI SDR or BDR" but carries context across the whole cycle "not just generate meetings" ([SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/)).
- **The framing is inconsistent.** One Salesforce SMB blog calls Hunter a "prospecting agent inside Sales Cloud" covering only the top of the funnel, ending in handoff ([SF blog Sep 14](https://www.salesforce.com/blog/?p=151800)). The main product page positions it as full-cycle.
- Revexa notes that a separate "Prospecting Agent Hunter" was reportedly announced GA on 3 June 2026 and advises buyers to confirm which "Hunter" they are offered ([Revexa](https://revexa.io/en/blog/salesforce-agentforce-hunter)). **Unconfirmed:** I could not find that June announcement.

---

## 2. Launch status, pricing, customers

**Timeline**
| Date | Event | Source |
|---|---|---|
| Sep 11, 2026 | Announced in "Salesforce Expands Agentforce With a New Portfolio of AI Agents..." Status: "Pilot now; GA November '26" | [SF newsroom](https://www.salesforce.com/news/?p=95263) |
| Sep 15–17, 2026 | Dreamforce. Apollo named flagship data partner (Sep 15) | [Apollo](https://www.apollo.io/newsroom/announcements/apollo-named-flagship-data-partner-for-hunter-salesforces-new-outbound-sales-agent) |
| Oct 15, 2026 | ZoomInfo and Demandbase named flagship data partners | [TechIntelPro](https://techintelpro.com/news/ai/agentic-ai/zoominfo-named-flagship-data-partner-for-salesforce-hunter), [FinancialContent/BusinessWire](https://www.financialcontent.com/article/bizwire-2026-10-15-demandbase-named-flagship-data-partner-for-hunter-salesforces-new-outbound-sales-agent) |
| Nov 2026 | Planned GA. **Not confirmed.** No GA announcement found as of Nov 12 and Nov 19–28 | [Techila](https://techilaservices.com/insights/agentforce-for-sales-piper-hunter-sdr-agents), [Revexa](https://revexa.io/en/blog/salesforce-agentforce-hunter) |
| Dec 7, 2026 | Salesforce: "in pilot now, with broad availability planned for Q1 2027" | [SF blog](https://www.salesforce.com/blog/hunter-sales-agent/) |

- **Status conflict:** the Sales Cloud release page says Hunter "is available GA starting this fall in Coworker" ([SF FR release page](https://www.salesforce.com/fr/sales/latest-release/), via [Revexa](https://revexa.io/en/blog/salesforce-agentforce-hunter)). The Dec 7 blog by the Sales Cloud GM is the newest primary source, so I treat **pilot, broad availability Q1 2027** as current.
- The same release page says existing Agentforce for Sales customers need "no migration or data re-platforming" ([SF FR release page](https://www.salesforce.com/fr/sales/latest-release/)).

**Pricing and packaging**
- **No standalone Hunter price** has been published ([Salesforge](https://www.salesforge.ai/blog/hunter-by-sales-cloud-review), [Substack](https://theaimarketingcollective.substack.com/p/four-ai-lab-ceos-agreed-to-slow-down), [SF Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)).
- **Max Edition bundle:** SalesforceBen says Hunter is "included in Max Edition", at $550/user/mo, which also bundles Momentum, Coworker and more ([SalesforceBen](https://www.salesforceben.com/top-sales-cloud-announcements-at-dreamforce-26/)). Max includes Agentforce for Sales, Coworker and 2.75M Flex Credits per org per year ([Revexa](https://revexa.io/en/blog/salesforce-agentforce-hunter), [SF Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)).
- **Flex Credits:** $500 per 100k credits. A standard Agentforce action costs 20 credits (about $0.10) ([SF Agentforce pricing](https://www.salesforce.com/agentforce/pricing/), [rate card 12.15.2026](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/assets/pdf/agentforce/Flex-Credits-Rate-Card-12.15.2026.pdf)). I read the Dec 15, 2026 rate card: it has **no Hunter, long-horizon or Data Vendor Gateway line item** ([rate card](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/assets/pdf/agentforce/Flex-Credits-Rate-Card-12.15.2026.pdf)).
- **Data cost model (inferred):** the Data Gateway PM role builds "monthly vendor payouts... tied to customer flex-credit consumption" ([job post](https://www.dreamworkhq.com/job/b57f7856-8147-43df-bd64-40ff0c88d58d)). This suggests third-party data inside Hunter will be metered in Flex Credits. **Unconfirmed publicly.** PPC Land notes that "no additional contracts" does not mean "no additional cost" ([PPC Land](https://ppc.land/salesforces-hunter-agent-gets-demandbase-intent-data-with-no-extra-contract/)).
- Agentforce add-on for Sales: $125/user/mo per [Revexa](https://revexa.io/en/blog/salesforce-agentforce-hunter) and [iTechGuides](https://www.itechguides.com/products/hunter-by-salesforce/). Salesforce's pricing page lists Sales/Service/FS add-ons at $150/user/mo ([SF Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)). The figures conflict, and neither is specific to Hunter.

**Customers**
- **Perk** (travel and spend): 3x call volume, 2x email reply rate, and 60% of NA pipeline generated with Hunter. It booked meetings within 1 week of a 2-week implementation ([SF blog](https://www.salesforce.com/blog/hunter-sales-agent/)). These figures are vendor-reported with no methodology ([Substack](https://theaimarketingcollective.substack.com/p/four-ai-lab-ceos-agreed-to-slow-down), [itsalesaas](https://itsalesaas.com/blog/salesforce-hunter-outbound-agent-europe-2026)).
- **Raylu:** 2x pipeline coverage. Cited in an SMB "digital teammate" blog ([SF blog Sep 14](https://www.salesforce.com/blog/?p=151800)).
- No other named pilot customers found.

---

## 3. Feature inventory

Status key:
- **Pilot**: described as working today in the pilot, citing Salesforce or a customer.
- **Announced**: Salesforce has described it, but not as available.
- **Unclear**: claimed only by third parties, or the description is vague.

No feature is GA, because Hunter itself is not GA.

| Capability | What's documented | Status | Source |
|---|---|---|---|
| Goal-based planning | Turns an objective (territory pipeline, a stalled deal) into a plan. Runs for weeks or months and adjusts | Pilot | [SF newsroom](https://www.salesforce.com/news/?p=95263), [SF blog](https://www.salesforce.com/blog/hunter-sales-agent/) |
| Prospecting / list building | Builds target lists. Ranks by "fit, buying signals, and past seller success" | Pilot | [SF blog](https://www.salesforce.com/blog/hunter-sales-agent/) |
| Account and contact research | Researches accounts and buyers using CRM, conversations, enablement content and third-party data | Pilot | [SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/) |
| Enrichment (third-party) | Via Data Vendor Gateway: ZoomInfo, Demandbase, Apollo, D&B, Moody's, Exa, G2, SalesIntel, UserGems, Coresignal, Harmonic, HG Insights (logos) | Announced; only Apollo, ZoomInfo and Demandbase have detailed partner announcements | [SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/) |
| Apollo actions | 7 actions: Company Search, Company Enrich, Person Search, Person Enrich, Person Enrich + Mobile, News Enrich, Job Posting Enrich. 240M contacts, no Apollo subscription needed | Announced | [Apollo](https://www.apollo.io/newsroom/announcements/apollo-named-flagship-data-partner-for-hunter-salesforces-new-outbound-sales-agent) |
| ZoomInfo data | Company and contact records, intent, news and Scoops via the GTM Context Graph / GTM.AI | Announced | [ZoomInfo](https://pipeline.zoominfo.com/sales/salesforce-hunter-zoominfo-use-cases), [TechIntelPro](https://techintelpro.com/news/ai/agentic-ai/zoominfo-named-flagship-data-partner-for-salesforce-hunter) |
| Demandbase data | Engagement, person, account, buying-group and intent data via an MCP server | Announced | [PPC Land](https://ppc.land/salesforces-hunter-agent-gets-demandbase-intent-data-with-no-extra-contract/) |
| Bring your own vendor contract | Existing Apollo and ZoomInfo customers can connect their own accounts | Announced | [Apollo](https://www.apollo.io/newsroom/announcements/apollo-named-flagship-data-partner-for-hunter-salesforces-new-outbound-sales-agent), [SF blog](https://www.salesforce.com/blog/hunter-sales-agent/) |
| Account / contact prioritization | Daily prioritized list of accounts, leads and contacts by intent and fit. A "weekly prospect list" waits for review | Pilot | [SF blog Sep 14](https://www.salesforce.com/blog/?p=151800), [SF blog](https://www.salesforce.com/blog/hunter-sales-agent/) |
| Email drafting | Drafts personalized outreach from proven messaging | Pilot | [SF blog](https://www.salesforce.com/blog/hunter-sales-agent/) |
| Sending outreach | Can send, with optional rep approval. Needs a connected mailbox | Pilot (approval is configurable) | [SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/), [Revexa](https://revexa.io/en/blog/salesforce-agentforce-hunter) |
| Sequences / cadences | "Picks a cadence". At launch, builds cadences for reps to review. Multi-step across calls and emails | Pilot | [SF blog](https://www.salesforce.com/blog/hunter-sales-agent/), [SF FR release page](https://www.salesforce.com/fr/sales/latest-release/), [SalesforceBen](https://www.salesforceben.com/top-sales-cloud-announcements-at-dreamforce-26/) |
| Reply and objection handling, booking meetings | Handles replies and objections autonomously and books meetings | Unclear (SMB blog only) | [SF blog Sep 14](https://www.salesforce.com/blog/?p=151800) |
| Meeting prep and follow-up | Briefs reps before meetings, follows up after, helps multithread | Pilot | [SF blog](https://www.salesforce.com/blog/hunter-sales-agent/) |
| Opportunity management | Creates and updates opportunities, keeps CRM current | Pilot | [SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/) |
| Proposals | Prepares proposals | Announced | [SF blog](https://www.salesforce.com/blog/hunter-sales-agent/) |
| Pipeline review and forecasting support | Supports pipeline reviews and forecasts. Daily pipeline snapshot | Announced | [SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/), [SF blog](https://www.salesforce.com/blog/hunter-sales-agent/) |
| Learning from calls, emails and CRM ("autolearning") | Studies won and lost deals (calls, emails, notes). Editable "learnings". **Nightly learning loop**. Uses Momentum or other call recorders | Pilot | [SF blog](https://www.salesforce.com/blog/hunter-sales-agent/) |
| Memory | Context stored on account, contact and opportunity records, not chat | Pilot | [SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/), [Bitscale](https://bitscale.ai/blogs/salesforce-hunter-data-readiness) |
| Guardrails | Permissions, approval rules, Agent Script for deterministic rules | Pilot | [SF newsroom](https://www.salesforce.com/news/?p=95263) |
| Headless surfaces | Slack, Teams, Claude | Announced (Coworker first, others "follow") | [SF webinar](https://www.salesforce.com/events/webinars/meet-hunter-sales-agent/) |
| Data marketplace ("Data Gateway") | Marketplace of 20+ vendors, also intended for Marketing Cloud, Slackbot and other agents | Announced / in build | [job post](https://www.dreamworkhq.com/job/b57f7856-8147-43df-bd64-40ff0c88d58d) |

---

## 4. Signals, intent, triggers, and data-provider integration

| Signal type | What's documented | Source |
|---|---|---|
| **Intent** | Yes. ZoomInfo intent ranks accounts, Demandbase provides intent and buying groups. Salesforce says "buying signals, intent data, and firmographics" | [ZoomInfo](https://pipeline.zoominfo.com/sales/salesforce-hunter-zoominfo-use-cases), [PPC Land](https://ppc.land/salesforces-hunter-agent-gets-demandbase-intent-data-with-no-extra-contract/), [SF blog](https://www.salesforce.com/blog/hunter-sales-agent/) |
| **News / funding / leadership change** | Yes, at company level. Apollo News Enrich; ZoomInfo news and Scoops "flagged" | [Apollo](https://www.apollo.io/newsroom/announcements/apollo-named-flagship-data-partner-for-hunter-salesforces-new-outbound-sales-agent), [ZoomInfo](https://pipeline.zoominfo.com/sales/salesforce-hunter-zoominfo-use-cases) |
| **Hiring / job postings** | Yes. Apollo Job Posting Enrich ("timing and growth signal") | [Apollo](https://www.apollo.io/newsroom/announcements/apollo-named-flagship-data-partner-for-hunter-salesforces-new-outbound-sales-agent) |
| **Contact job changes (champion tracking)** | **Not documented in Hunter.** UserGems appears only as a logo. ZoomInfo covers it only as "leadership changes". Bitscale says Hunter does not itself flag departed contacts | [SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/), [ZoomInfo](https://pipeline.zoominfo.com/sales/salesforce-hunter-zoominfo-use-cases), [Bitscale](https://bitscale.ai/blogs/salesforce-hunter-data-readiness) |
| **Earnings calls / financial filings** | **Not documented.** Moody's and D&B logos suggest financial data, but no earnings-call feature is described. (ZoomInfo's own platform markets earnings signals) | [SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/), [ZoomInfo pricing via search](https://pipeline.zoominfo.com/sales/how-much-does-zoominfo-cost) |
| **First-party engagement** | Engagement signals from Data 360 and Slack. Conversation signals via Momentum | [Revexa](https://revexa.io/en/blog/salesforce-agentforce-hunter), [SF blog](https://www.salesforce.com/blog/hunter-sales-agent/) |
| **Website de-anonymization** | Not documented for Hunter. Demandbase "engagement" may partly cover it (unclear) | [PPC Land](https://ppc.land/salesforces-hunter-agent-gets-demandbase-intent-data-with-no-extra-contract/) |

**Integration pattern (pull, not push)**
- Partners connect via **MCP / API** and are queried when Hunter runs. Demandbase runs an MCP server that Agentforce queries in natural language. PPC Land reads "real-time" as meaning run-time queries, not a data copy ([PPC Land](https://ppc.land/salesforces-hunter-agent-gets-demandbase-intent-data-with-no-extra-contract/)). ZoomInfo connects via GTM.AI and MCP ([ZoomInfo prospecting-agent page](https://pipeline.zoominfo.com/sales/salesforce-agentforce-prospecting-agent-zoominfo)). Apollo has a dedicated integration separate from its AgentExchange listing ([Apollo](https://www.apollo.io/newsroom/announcements/apollo-named-flagship-data-partner-for-hunter-salesforces-new-outbound-sales-agent)).
- **No push, webhook or event-subscription mechanism** from vendors into Hunter is documented in the Apollo, ZoomInfo, Demandbase or Salesforce material I read ([Apollo](https://www.apollo.io/newsroom/announcements/apollo-named-flagship-data-partner-for-hunter-salesforces-new-outbound-sales-agent), [ZoomInfo](https://pipeline.zoominfo.com/sales/salesforce-hunter-zoominfo-use-cases), [ZoomInfo prospecting-agent page](https://pipeline.zoominfo.com/sales/salesforce-agentforce-prospecting-agent-zoominfo)).
- **Cadence:** the documented timing is a nightly learning loop, a daily pipeline snapshot, a weekly prospect list, and a morning prioritized list ([SF blog](https://www.salesforce.com/blog/hunter-sales-agent/), [SF blog Sep 14](https://www.salesforce.com/blog/?p=151800)). Signal refresh frequency is not published ([Bitscale](https://bitscale.ai/blogs/salesforce-hunter-data-readiness), [Sirocco](https://www.siroccogroup.com/outbound-data-now-ships-with-the-agent/)).
- **Alerts:** none described for Hunter's TAM or prospecting ([SF blog](https://www.salesforce.com/blog/hunter-sales-agent/), [SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/)). Deal-risk alerts exist in **Momentum** (Slack and Teams), not in Hunter's prospecting ([SalesforceBen](https://www.salesforceben.com/top-sales-cloud-announcements-at-dreamforce-26/)).

---

## 5. Customer and market voice

**Coverage caveat:** I found **no Reddit threads** (r/salesforce, r/sales), **no G2 or TrustRadius reviews of Hunter**, **no YouTube demos beyond the Salesforce webinar**, and **no practitioner LinkedIn posts** surfaced by search. Searches returned only Salesforce pages and vendor blogs ([Salesforge](https://www.salesforge.ai/blog/hunter-by-sales-cloud-review) says there are "no meaningful independent user reviews yet"). Most of the commentary below comes from **competing or adjacent vendors** and should be weighted accordingly.

**Praise / positive framing**
- Fewer data contracts: "Hunter collapses that relay into one place." ([Sirocco Group](https://www.siroccogroup.com/outbound-data-now-ships-with-the-agent/), a Salesforce partner)
- The packaging is the story: buying it is "Hunter versus a headcount req." ([AI Marketing Collective](https://theaimarketingcollective.substack.com/p/four-ai-lab-ceos-agreed-to-slow-down))
- Salesforce's own framing: "Agents are only as effective as the data they can access" (Rohan Punamia, SF VP PM, in [Apollo release](https://www.apollo.io/newsroom/announcements/apollo-named-flagship-data-partner-for-hunter-salesforces-new-outbound-sales-agent))
- Covers more of the cycle than outbound-only tools and keeps deal context ([Salesforge](https://www.salesforge.ai/blog/hunter-by-sales-cloud-review), a competitor)

**Skepticism / complaints / blockers**
- Proof: "The real test is whether Hunter can do this work reliably enough" ([Salesforge](https://www.salesforge.ai/blog/hunter-by-sales-cloud-review), a competitor)
- Preview vs reality: "not everything Salesforce showed on stage is generally available yet." ([SalesforceBen](https://www.salesforceben.com/top-sales-cloud-announcements-at-dreamforce-26/))
- Data readiness: "That may hold for the software, but not for your data." ([itsalesaas](https://itsalesaas.com/blog/salesforce-hunter-outbound-agent-europe-2026), a services vendor)
- Lock-in: "teams seeking a sales assistant independent of Salesforce may find its focus too narrow." ([iTechGuides](https://www.itechguides.com/products/hunter-by-salesforce/), 7.4/10)
- Signal freshness: an agent should know "what changed at an account this morning, not just what happened last quarter." ([Sirocco](https://www.siroccogroup.com/outbound-data-now-ships-with-the-agent/))
- Without intent, outbound agents risk "cold-calling at machine speed." ([PPC Land](https://ppc.land/salesforces-hunter-agent-gets-demandbase-intent-data-with-no-extra-contract/))
- Cost on adjacent Agentforce products (G2): smaller teams complain about the "Agentforce tax" ([G2 Agentforce Sales reviews, via search](https://www.g2.com/products/salesforce-crm/reviews)). Reviewers also cite setup complexity and Data Cloud dependency ([G2 Agentforce reviews](https://g2.com/products/salesforce-agentforce/reviews?page=3)).
- Other blockers raised: undisclosed pricing ([Substack](https://theaimarketingcollective.substack.com/p/four-ai-lab-ceos-agreed-to-slow-down)); GDPR, EU AI Act Art. 50, and no published regions, languages or data residency ([itsalesaas](https://itsalesaas.com/blog/salesforce-hunter-outbound-agent-europe-2026)); consent and retention for person-level vendor data unaddressed ([PPC Land](https://ppc.land/salesforces-hunter-agent-gets-demandbase-intent-data-with-no-extra-contract/)); Einstein Trust Layer masking disabled for agents ([Bitscale](https://bitscale.ai/blogs/salesforce-hunter-data-readiness)); Agentforce adoption at about 12% of customers ([SalesforceBen](https://www.salesforceben.com/biggest-dreamforce-26-announcements-everything-in-a-nutshell/)).

**Comparisons to named tools**
- **Apollo, ZoomInfo, Demandbase:** these are partners, not direct comparisons. Commentary frames the Gateway as overlapping with standalone enrichment (Clay, Apollo, ZoomInfo) ([Substack](https://theaimarketingcollective.substack.com/p/four-ai-lab-ceos-agreed-to-slow-down)). Commentary also notes standalone subscriptions are still needed outside Sales Cloud ([Hacking Demand](https://hackingdemand.com/blog/salesforce-hunter-data-partners)).
- **Clay, Common Room, 6sense, UserGems, Gong, Outreach, Clari, ZoomInfo Copilot:** I found **no published head-to-head comparisons** with Hunter. Bitscale positions waterfall enrichment and decay flagging as a complement ([Bitscale](https://bitscale.ai/blogs/salesforce-hunter-data-readiness)).

---

## 6. Competitor landscape: TAM and signal monitoring

| Vendor | Approach | Pricing model | Source |
|---|---|---|---|
| **UserGems** | Contact-level tracking (job changes; web and contact intent on higher tiers) feeding AI agents (Research, Writing, Build List, Scoring) and campaigns. Also a Hunter Gateway vendor | Annual credit tiers: Core $40k (4M credits), Advanced $75k, Elite $150k. Retro job-change leads +$3k | [UserGems pricing](https://www.usergems.com/pricing) |
| **Common Room** | Signal aggregation (job changes, website activity and de-anon, social and community, Bombora intent, product signals) with unlimited alerts, workflows and Slack alerts, plus RoomieAI agents | Essential $2,500/mo annual; Advanced and Enterprise custom; credits for research and Prospector | [Common Room pricing](https://www.commonroom.io/pricing/) |
| **Clay** | Spreadsheet-style enrichment orchestration over 150+ data partners. Signals: job change, promotions, new hires, news, social, topic intent, custom; web de-anon and **webhook-triggered** workflows on Growth+ | Actions + data credits: Launch ~$167–185/mo, Growth ~$446–495/mo, Enterprise custom | [Clay pricing](https://www.clay.com/pricing) |
| **6sense** | Account intent and predictive buying stages. Job-change, web-visit and keyword signals, alerts, AI email agents, Intelligent Workflows, MCP server | Custom quote. Seat, credit and record volume bands. Data packs sold separately | [6sense pricing](https://6sense.com/pricing/) |
| **ZoomInfo (Copilot / GTM Workspace / GTM.AI)** | Intent spikes, website visitors, Scoops, C-suite changes, **earnings**. Copilot alerts. GTM.AI headless layer (also how it feeds Hunter) | Moving to "GTM One": unlimited users, pay-once records, data + workflow credits. Copilot stays on existing contracts. No public list price | [ZoomInfo credits](https://pipeline.zoominfo.com/gtm/zoominfo-credits), [ZoomInfo pricing explainer](https://pipeline.zoominfo.com/sales/how-much-does-zoominfo-cost) |
| **Apollo** | All-in-one database + sequencing. "Intelligence" agents running in the background. Also a Hunter flagship data partner | Seat tiers (Free/Basic/Professional/Custom) + pooled credits that expire each cycle. Dollar prices not shown on fetched page | [Apollo pricing](https://www.apollo.io/pricing) |
| **Unify** | Signal-based outbound: job changes and hiring (Base+), website intent and product signals, signal-triggered automations ("Plays", Agents) | Free; Base $20/seat/mo; Pro $60/seat/mo; Business custom; credits per seat | [Unify pricing](https://www.unifygtm.com/pricing) |
| **Warmly** | Website de-anonymization + 3rd-party signals (Bombora, job changes and champion tracking, new hires, funding, tech changes); TAM Agent and Autopilot agent; real-time Slack alerts and webhooks | $10k / $20k / $30k per yr tiers; GTM Signals add-on $10k/yr | [Warmly pricing](https://www.warmly.ai/pricing) |
| **Outreach** | Sequencing + Revenue/Research/Deal agents. Research Agent refreshes account research daily, weekly or monthly. SalesIntel signals | Seats + consumption AI credits. Third-party estimate $100–160/user/mo | [Outreach Feb 2026 release](https://outreach.io/resources/blog/february-2026-product-release), [Outreach pricing](https://outreach.ai/pricing), [SyncGTM](https://syncgtm.com/blog/outreach-ai-review-2026) |
| **Gong (Engage)** | Conversation-intelligence-first. Gong Engage for outreach. ZoomInfo (a competitor) says it lacks a contact DB and in-market detection | Enterprise subscription, Engage bundled. Estimate is five to six figures per year | [Cirrus Insight](https://www.cirrusinsight.com/blog/gong-vs-outreach), [Artisan](https://www.artisan.co/blog/gong-engage-pricing-and-reviews), [ZoomInfo](https://pipeline.zoominfo.com/sales/gong-vs-outreach) |
| **Clari** | Not researched in this pass (forecasting and revenue platform). No source collected | — | — |

**Pattern:** standalone signal vendors sell **continuous monitoring with alerts and webhooks** (Clay, Common Room, Warmly, 6sense) and often **contact-level job-change tracking** (UserGems, Unify, Warmly, Clay). Hunter's documented model is instead **agent-pulls-data-at-run-time** on a daily or weekly rhythm, inside Salesforce governance.

---

## 7. Gaps and white space

These are things Hunter does **not appear** to have, based on what is documented. "Not documented" is not proof of absence.

1. **No persistent TAM watchlist or signal monitor.** Nothing describes Hunter continuously watching a defined account universe and raising events. Its rhythm is nightly, daily and weekly batch work ([SF blog](https://www.salesforce.com/blog/hunter-sales-agent/)). Competitors sell exactly this ([Common Room](https://www.commonroom.io/pricing/), [Warmly](https://www.warmly.ai/pricing)).
2. **No push, webhook or event ingestion from data vendors.** Vendor data is pulled via MCP or API when Hunter runs ([PPC Land](https://ppc.land/salesforces-hunter-agent-gets-demandbase-intent-data-with-no-extra-contract/)). Clay, Common Room and Warmly support webhooks ([Clay](https://www.clay.com/pricing), [Common Room](https://www.commonroom.io/pricing/), [Warmly](https://www.warmly.ai/pricing)).
3. **No contact-level job-change or champion tracking.** UserGems is only a logo, and leadership-change news is company-level ([SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/), [Apollo](https://www.apollo.io/newsroom/announcements/apollo-named-flagship-data-partner-for-hunter-salesforces-new-outbound-sales-agent), [Bitscale](https://bitscale.ai/blogs/salesforce-hunter-data-readiness)).
4. **No earnings-call, 10-K or public-company trigger monitoring** is described ([SF outbound page](https://www.salesforce.com/sales/ai-sales-agent/outbound/), [ZoomInfo](https://pipeline.zoominfo.com/sales/salesforce-hunter-zoominfo-use-cases)).
5. **No user-configurable signal rules or "plays".** Reps set goals, but there is no documented UI for defining which triggers matter, thresholds, or routing (contrast with [Unify](https://www.unifygtm.com/pricing) and [6sense](https://6sense.com/pricing/)).
6. **No rep-facing TAM alerts.** Alerts exist in Momentum for deal risk, not for prospect or TAM changes ([SalesforceBen](https://www.salesforceben.com/top-sales-cloud-announcements-at-dreamforce-26/)).
7. **No signal provenance, freshness or accuracy controls.** Refresh cadence, deduplication across vendors, false-positive feedback, and data retention are unpublished ([Sirocco](https://www.siroccogroup.com/outbound-data-now-ships-with-the-agent/), [PPC Land](https://ppc.land/salesforces-hunter-agent-gets-demandbase-intent-data-with-no-extra-contract/)).
8. **No first-party website de-anonymization** is documented for Hunter (contrast with [Warmly](https://www.warmly.ai/pricing) and [Clay Growth](https://www.clay.com/pricing)).
9. **No cost transparency for signal consumption.** Data is likely metered in Flex Credits, but there is no rate-card line, so monitoring cost at TAM scale is unknowable ([job post](https://www.dreamworkhq.com/job/b57f7856-8147-43df-bd64-40ff0c88d58d), [rate card](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/assets/pdf/agentforce/Flex-Credits-Rate-Card-12.15.2026.pdf)).
10. **Possible white space.** Salesforce owns the Gateway, so it could normalize cross-vendor signals into a single event stream: subscribe once to job changes, hiring, intent spikes, funding and earnings across vendors, de-duplicate, score against the ICP, and wake Hunter's long-horizon plans. The job post's "foundational platform" language hints at a shared data layer ([job post](https://www.dreamworkhq.com/job/b57f7856-8147-43df-bd64-40ff0c88d58d)), but **no such capability has been announced.**

---

## Confidence & gaps

**High confidence (primary Salesforce or partner sources)**
- Hunter's name, positioning, Coworker harness, long-horizon runtime, pilot status, Perk metrics (as vendor claims), Data Vendor Gateway concept and vendor logos, and the Apollo seven-action list.

**Medium confidence**
- **Max Edition inclusion:** single source ([SalesforceBen](https://www.salesforceben.com/top-sales-cloud-announcements-at-dreamforce-26/)).
- **Pull-not-push integration model:** inferred from MCP descriptions and the absence of any webhook mention.
- **Flex-credit metering of vendor data:** inferred from a job post.

**Could not verify**
- Whether **GA happened in November 2026**. The newest SF source (Dec 7) says Q1 2027; the release page says "GA this fall." Treat as **pilot**.
- **Hunter pricing** or its Flex Credit consumption per action.
- The relationship between Hunter and the older **Prospecting Agent** / SDR Agent, including whether Prospecting Agent is being folded into Hunter. Also the reported "Prospecting Agent Hunter GA June 3, 2026" ([Revexa](https://revexa.io/en/blog/salesforce-agentforce-hunter)).
- What **UserGems, Coresignal, Harmonic, HG Insights, Moody's, D&B, Exa, G2, SalesIntel** each actually provide through the Gateway. They are logos only, with no partner releases found.
- Whether Hunter supports any **alerting, watchlists or event subscriptions**.
- **Help docs / release notes:** no help.salesforce.com page for Hunter was found. The Winter '27 notes were not located.
- **Customer voice:** no Reddit, G2/TrustRadius Hunter reviews, YouTube third-party demos, or LinkedIn practitioner posts were found. All sentiment above is from analysts, press, or competing vendors.
- The Dreamforce keynote video and the Hunter webinar content were not watched.
- **Clari:** not researched. **Apollo** dollar prices not captured.
