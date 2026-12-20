# Company Context: Salesforce Hunter

Sources: `1. Research/take-home.md`, `job-description.md`, `context-notes.md`, `hunter-today.md` (background research). Update as we learn more.

## Company
- **Salesforce:** "the #1 AI CRM." Agent brand is **Agentforce**.
- **Design system:** Salesforce Lightning Design System (**SLDS**). The prototype uses the code package `@salesforce-ux/design-system`.

## Product: Hunter
- Hunter is Salesforce's **personal assistant agent for sellers**, built on a **long-running agent harness optimized for revenue** (comparable to Claude Cowork or ChatGPT Work).
- The JD frames it as an AI agent for all GTM work: sales, prospecting, account management, renewals, upsells. A **new team** is building it.
- Public page: https://www.salesforce.com/sales/ai-sales-agent/outbound/. Full detail with sources is in `hunter-today.md`.
- **"Hunter by Sales Cloud"** is the public name. It's a sales harness inside **Agentforce Coworker**, and the first agent on Salesforce's **long-horizon runtime** (memory, durable execution). Announced Sep 11, 2026.
- **Status:** **pilot**, with broad availability planned for **Q1 2027** (Salesforce blog, Dec 7). It's reportedly bundled in Sales Cloud Max Edition. The only named customer with results is Perk (vendor-reported).
- **Surfaces:** Coworker first, then Slack, Teams and Claude.
- **Data:** the **Salesforce Data Vendor Gateway** shows 12 vendor logos (ZoomInfo, Demandbase, Apollo, D&B, UserGems, HG Insights, Coresignal and others), with no separate vendor contracts. Apollo, ZoomInfo and Demandbase are the flagship partners.
- **Signals today are pulled when Hunter runs, not pushed:** intent (ZoomInfo, Demandbase), news (funding, leadership changes), job postings (Apollo), plus CRM and call history. The rhythm is a nightly learning loop, a daily pipeline snapshot and a weekly prospect list.
- **Not documented anywhere (white space):** contact-level job-change tracking, earnings-call monitoring, vendor push or webhook ingestion, configurable TAM watchlists or alerts, and a standard cross-vendor signal schema.
- **Customer voice:** almost no independent reviews yet. Concerns raised are proof and reliability, CRM data quality, opaque pricing, and the "Agentforce tax" on cost and setup.
- **Three differentiators (from the take-home):**
  1. Out-of-the-box **sales skills and UX primitives** (prospecting, account research, meeting prep)
  2. **Auto-learns the customer's sales motion** from call recordings, emails and CRM data
  3. **Built-in 3rd-party data vendor access** (ZoomInfo, Demandbase, Apollo) with **no pre-existing contracts**. Hunter invoices the customer's admin for **pass-through enrichment charges**.
- **Rule:** extend what Hunter already ships. Never re-propose an existing feature (check `hunter-today.md`).

## Data Gateway (the role's scope)
- A marketplace of 3rd-party data vendors used through Hunter and Salesforce. A **foundational platform** for Sales Cloud, Marketing Cloud, Slackbot and other agents.
- It owns partner architecture and standards, onboarding **20+ vendors**, and **monthly USD vendor payouts against customer flex-credit consumption**.

## Customers and personas
- **Personas the JD names:** RevOps, Seller, Marketer
- **Personas and segments to design for (from Tyler):** **SDR**, **full-cycle AE**, **AE** (closing), **RevOps**, **Sales manager**, **CRO**
- **Seller split (critical):**
  - **Closing AEs:** deal execution: multi-threading, POCs, handling questions, follow-ups
  - **SDRs and full-cycle AEs:** build pipeline to the **first meeting**
  - What Hunter auto-learns, and from which sources, **differs by persona**. That context is **hard to get**, and Salesforce data alone isn't enough.
- **Segment:** a 200K-account TAM skews **mid-market / enterprise** (Tyler thinking out loud, not decided)

## Business model
- **Flex credits:** customers consume credits. Vendor enrichment is a **pass-through** charge invoiced to the admin, and vendors are paid monthly against consumption.

## Vendor monitoring landscape (public research: `1. Research/vendor-monitoring.md`)
- **Push exists but is narrow.** ZoomInfo webhooks only cover updates to records you already enriched via API (add-on required). Scoops, intent and news are pulled. ZoomInfo's signal catalog already names all three take-home signals.
- **Hiring surges are the best-served signal.** TheirStack and PredictLeads sell per-event webhooks on saved searches or followed companies. Coresignal, LinkUp, Lightcast and Revelio sell daily or weekly feeds. Dedup matters: Lightcast removes up to 80% of postings as duplicates.
- **Job changes are contact watchlists re-checked in batches** (weekly to monthly), not real time: UserGems, Clay, Unify, Coresignal webhooks. The source is mostly LinkedIn-derived.
- **Earnings calls cover a small slice of a TAM.** The largest IR API covers about 18k companies (≤9% of 200K accounts). Private companies need substitutes: press releases, news, investor events.
- **LinkedIn is a hard wall** (partner program closed, scraping litigation). **GDPR Art. 14** notice obligations apply to compiled person data.
- **Hunter would build:** a TAM and champion registry synced to vendors, webhook receivers and pollers in the Gateway, a common signal schema, entity resolution and dedup, LLM relevance scoring, the write path as signal events (not new Leads), and cost, provenance and GDPR guards.

## Monitoring economics (public research: `1. Research/monitoring-economics.md`)
- **The model call is cheap; fresh evidence is the cost.** A small model screening 200K accounts daily is about $1.5K/mo (about $735 with batch). A funnel (rules → small → frontier) is about $6K/mo. A frontier model on everything is $56–113K/mo. All at list prices `[assumption: token counts]`.
- **Parallel Monitor API:** scheduled watches that push events to webhooks with citations and confidence, at $3–25 per 1K runs. Daily on 200K accounts is about $18K/mo, or about $5.7K tiered (daily for the top 40K, weekly for the rest).
- **Flex Credits:** $0.005 per credit. An Agentforce action is 20 credits ($0.10), so one action per account per day is about $600K/mo. **Screening must run below the agent layer.** "Leads Worked" (400 credits, $2) is a precedent for per-account pricing.
- **Marketplace take rates:** AWS Data Exchange 3% (down to 1.5%), AppExchange 15–25%. Clay doesn't charge for empty enrichments.
- **Standards:** a CloudEvents envelope, Standard Webhooks (HMAC, idempotency key, retries), AsyncAPI. Entity IDs: D-U-N-S, LEI, domain, LinkedIn URL. Plus confidence, evidence links, vendor attribution and billing fields.
- **Evidence that signals work is weak and mostly vendor-reported** (champion "win more" claims, intent false positives). Gartner: overwhelmed sellers are 45% less likely to hit quota (unconfirmed snippet).

## Cost and implementation notes
- 200K accounts with an LLM call each may not be expensive, but monitoring has to stay cost efficient.
- A cheaper path to explore: **Parallel** (web research API) plus a **decision model**.
- An **eval set** decides which signal implementation performs best.

## Terminology
- **TAM:** total addressable market, here the customer's 200K-account target list
- **Signal:** an external event that suggests an account deserves attention (job change, earnings mention, hiring surge)
- **Pull vs push:** pull = Hunter asks a vendor on demand (today); push = the vendor streams matching events to Hunter (the monitoring model this take-home explores)
- **Pass-through enrichment:** vendor data costs billed through Salesforce to the customer
- **SLDS:** Salesforce Lightning Design System

## Competitors (full table in `hunter-today.md` section 6)
- Job changes: UserGems. Intent: 6sense, Demandbase. Alerts: Apollo, ZoomInfo. Signal tables: Clay. Community signals: Common Room. Also Unify, Warmly, Outreach, Gong, and general AI tools (ChatGPT, Claude). Standalone signal vendors already sell **continuous monitoring with alerts or webhooks**, and Hunter documents neither.
