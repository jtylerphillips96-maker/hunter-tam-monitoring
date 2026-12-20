# Hunter: Monitoring Economics, Standards, and Signal Evidence

Research date: 2026-12-20. Prices are list prices as published on the cited pages on that date. "Unconfirmed" = seen only in a search snippet, a secondary source, or not verifiable on a primary page. Sections marked **SYNTHESIS** are our reasoning, not sourced fact.

---

## TL;DR

- **Screening 200K accounts daily with a small LLM is cheap (~$0.7K-$1.5K/month); with a frontier LLM it is ~$28K-$113K/month.** Batch halves either. The real cost driver is *gathering fresh web/vendor evidence per account*, not the reasoning call (see 1.1-1.2).
- **Parallel's Monitor API is purpose-built for this:** persistent natural-language monitors on an hourly/daily/weekly cadence, webhook push, $3-$25 per 1K executions. 200K daily `lite` monitors ≈ $18K/month at list ([docs.parallel.ai pricing](https://docs.parallel.ai/getting-started/pricing)).
- **Agentforce per-action metering must not be used for the screening loop.** A Standard Action is 20 Flex Credits at $0.005/credit = $0.10; one action per account per day = ~$600K/month. Data 360 pipeline/query meters are orders of magnitude cheaper ([Flex Credits Rate Card 12.15.2026](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/assets/pdf/agentforce/Flex-Credits-Rate-Card-12.15.2026.pdf)).
- **Salesforce already prices an outcome unit:** "Leads Worked" = 400 Flex Credits (= $2.00 at list). That is a strong precedent for pricing Hunter per *account surfaced/worked*, not per token (same rate card).
- **Marketplace take rates cluster at 3% (AWS) to 15-25% (AppExchange);** Clay charges only when enrichment returns data. A Data Vendor Gateway should meter per successful enrichment and pay vendors monthly net of a disclosed fee.
- **Signal evidence is mostly vendor-reported and noisy.** Champion job-change lifts (e.g., UserGems "114% more likely to win") are vendor claims; intent data has widely reported false-positive problems; Gartner reports sellers overwhelmed by tech are less likely to hit quota. Hunter's value hinges on precision and few, ranked alerts.

---

## 1. Cost of monitoring 200K accounts

### 1.1 LLM API list prices (USD per 1M tokens, fetched 2026-12-20)

| Provider / model | Class | Input | Cached input (read) | Output | Batch input / output | Source |
|---|---|---|---|---|---|---|
| Anthropic Claude Haiku 5.5 (≤100K prompt) | small | $0.10 | $0.01 | $0.50 | $0.05 / $0.25 | [platform.claude.com pricing](https://platform.claude.com/docs/en/about-claude/pricing) |
| Anthropic Claude Sonnet 5.5 | mid | $2 | $0.10 | $10 | $1 / $5 | same |
| Anthropic Claude Opus 5.5 | frontier | $4 | $0.20 | $20 | $2 / $10 | same |
| Anthropic Claude Fable 5.2 | top frontier | $8 | $0.20 | $40 | $4 / $20 | same |
| OpenAI gpt-6-luna (mini) | small | $0.10 | $0.01 | $0.50 | $0.05 / $0.25 | [developers.openai.com pricing](https://developers.openai.com/api/docs/pricing) |
| OpenAI gpt-5.4-nano | small | $0.20 | $0.02 | $1.25 | $0.10 / $0.625 | same |
| OpenAI gpt-6.2-sol | mid | $2 | $0.10 | $10 | $1 / $5 | same |
| OpenAI gpt-6.3-astra | frontier | $8 | $0.40 | $40 | $4 / $20 | same |
| Google gemini-2.5-flash-lite | small | $0.10 | $0.01 | $0.40 | $0.05 / $0.20 | [Gemini API pricing](https://aistudio.google.com/docs/pricing) |
| Google gemini-3.1-flash-lite | small | $0.25 | $0.025 | $1.50 | $0.125 / $0.75 | same |
| Google gemini-3.1-pro-preview (≤200K) | frontier | $2 | $0.20 | $12 | $1 / $6 | same |

Pricing mechanics worth noting:
- Anthropic Batch API is a 50% discount on input and output; caching and batch discounts stack. Cache writes cost 1.25x (5-min) or 2x (1-hour) base input; cache reads 0.025x-0.1x by model ([source](https://platform.claude.com/docs/en/about-claude/pricing)).
- Anthropic web search tool: $10 per 1,000 searches plus tokens; web fetch has no surcharge beyond tokens ([source](https://platform.claude.com/docs/en/about-claude/pricing)).
- Claude 4.7+ models use a tokenizer producing ~30% more tokens for the same text ([source](https://platform.claude.com/docs/en/about-claude/pricing)) - affects cross-vendor comparisons.
- Google charges an hourly *storage* fee for context caches (e.g., $1.00/1M tokens/hour for gemini-2.5-flash-lite), and gemini-3.6/3.8-flash prices double on 2027-01-01 ([source](https://aistudio.google.com/docs/pricing)).
- OpenAI prices above are the "short context" (≤272K input) tier; Batch is ~50% of standard ([source](https://developers.openai.com/api/docs/pricing)).

### 1.2 Back-of-envelope: daily screening pass over 200K accounts (**SYNTHESIS**)

**Assumptions (explicit, adjustable):**
- 200,000 accounts × 30 days = **6.0M calls/month**.
- Per call: 2,000-token shared system prompt/rubric (cacheable), 1,500 tokens of account-specific delta context (new signals since yesterday, firmographic summary), 150 output tokens (score + reason code).
- Monthly volumes: uncached input 9,000 MTok; cached input 12,000 MTok; output 900 MTok.
- Cache writes ignored (one write per 5 min amortized over thousands of calls). Batch rows assume cache hits also get 50% off (Anthropic states discounts stack; cache hit rates inside batch are not guaranteed - **unconfirmed** for real workloads).
- Excludes the cost of *obtaining* the 1,500 tokens of fresh evidence (see 1.3).

Formula: `9,000 × input + 12,000 × cached + 900 × output` ($/month).

| Model | Standard $/month | Batch $/month | $/account/month (std) |
|---|---|---|---|
| Claude Haiku 5.5 | 900 + 120 + 450 = **$1,470** | **$735** | $0.0074 |
| gpt-6-luna | **$1,470** | **$735** | $0.0074 |
| gemini-2.5-flash-lite | 900 + 120 + 360 = **$1,380** | ~**$750** (batch cache price unchanged at $0.01) | $0.0069 |
| Claude Sonnet 5.5 | 18,000 + 1,200 + 9,000 = **$28,200** | **$14,100** | $0.14 |
| gemini-3.1-pro-preview | 18,000 + 2,400 + 10,800 = **$31,200** | **$16,800** | $0.16 |
| Claude Opus 5.5 | 36,000 + 2,400 + 18,000 = **$56,400** | **$28,200** | $0.28 |
| Claude Fable 5.2 | 72,000 + 2,400 + 36,000 = **$110,400** | **$55,200** | $0.55 |
| gpt-6.3-astra | 72,000 + 4,800 + 36,000 = **$112,800** | **$56,400** | $0.56 |

Takeaway: frontier-vs-small is ~40-75x; batch is 2x. A **funnel** dominates both levers: if a deterministic filter passes only ~10% of accounts/day (those with a new event) to the small model, and the small model escalates ~1% (2K accounts/day) to Opus 5.5 with a rich 20K-in / 1K-out context, monthly LLM cost is roughly $150 (small, 600K calls) + $6,000 (frontier: 1,200 MTok × $4 + 60 MTok × $20) ≈ **$6K/month**, vs $56K for frontier-on-everything. (SYNTHESIS; pass-through rates are assumptions.)

### 1.3 Parallel (Parallel Web Systems, parallel.ai)

**Products and list prices** ([docs.parallel.ai/getting-started/pricing](https://docs.parallel.ai/getting-started/pricing)):

| API | Unit | Price tiers | Latency |
|---|---|---|---|
| Task API (structured web research, per run, any number of output fields) | per 1K runs | lite $5, base $10, core $25, core2x $50, pro $100, ultra $300 … ultra8x $2,400 | lite 10-60s; base 15-100s; core 60s-5min; pro 2-10min; ultra 5-25min |
| Search API | per 1K requests (10 results) | turbo/fast $1; basic/advanced $5; +$1/1K extra results | n/a |
| Extract API | per 1K URLs | fast $1; advanced $5 | n/a |
| FindAll API (entity discovery) | fixed per run + per match | preview $0.10/$0; base $0.25/$0.03; core $2/$0.15; pro $10/$1 | n/a |
| **Monitor API** | per 1K executions | lite $3; base $10; core $25 | not stated |

Failed Task runs are not billed ([same page](https://docs.parallel.ai/getting-started/pricing)).

**Monitor API - does it support ongoing entity monitoring?** Yes, via natural-language queries rather than a dedicated entity object:
- Monitors run once at creation, then on a `frequency` such as `"1h"`, `"1d"`, `"1w"`; daily is suggested for most news/signals ([quickstart](https://docs.parallel.ai/monitor-api/monitor-quickstart)).
- Push delivery via webhook (`monitor.event.detected`) with an `event_group_id`; each event carries a `basis` with citations, reasoning, and confidence ([quickstart](https://docs.parallel.ai/monitor-api/monitor-quickstart)).
- Two run types: *event stream* (discrete new events with date, type, URLs) and *snapshot* (re-runs a Task and returns all fields when any change) ([blog](https://parallel.ai/blog/monitor-api)).
- Blog says Monitor is "generally available today" and Lite/Base are "roughly a tenth of the cost" of comparable Task quality ([blog](https://parallel.ai/blog/monitor-api)). GA date not stated on page; secondary source dates the post 2026-05-07 (**unconfirmed**, [search snippet](https://parallel.ai/blog/monitor-api)).
- Max monitors per account / Monitor rate limits: not stated; a secondary source lists Monitor rate limit as "TBD" (**unconfirmed**, [deepwiki](https://deepwiki.com/parallel-web/parallel-llms-txt/14-pricing-and-plans)).

**200K accounts, daily (SYNTHESIS, list price):**
| Approach | Calc | $/month |
|---|---|---|
| Monitor `lite`, 1 monitor/account, daily | 6M × $3/1K | **$18,000** |
| Monitor `base` | 6M × $10/1K | $60,000 |
| Task `lite` per account per day | 6M × $5/1K | $30,000 |
| Task `core` per account per day | 6M × $25/1K | $150,000 |
| Search API `fast`, 1 query/account/day | 6M × $1/1K | $6,000 (+ LLM to read results) |
| Claude web search tool, 1 search/account/day | 6M × $10/1K | $60,000 (+ tokens) |
| Monitor `lite` weekly for long tail (160K) + daily for top 40K | (0.69M + 1.2M) × $3/1K | **~$5,700** |

**"Web research API + small decision model" vs "LLM call per account":** An LLM call per account cannot by itself detect new events; it needs fresh evidence (search/fetch tokens) in context, which is where cost and latency balloon. A monitor/search layer that emits only *changes* lets the decision model run only on accounts with events (~10% assumed), so the small-model bill in 1.2 shrinks further and the frontier model is reserved for escalations. Risk: one-monitor-per-account at 200K scale is unproven against undisclosed Monitor limits (**unconfirmed**).

### 1.4 Salesforce Flex Credits and Agentforce pricing

- **List price:** $500 per 100K Flex Credits = **$0.005/credit** ([Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)).
- **Rate card multipliers** (production / sandbox) ([Rate Card 12.15.2026](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/assets/pdf/agentforce/Flex-Credits-Rate-Card-12.15.2026.pdf)):

| Usage type | Credits | ≈ $ at list |
|---|---|---|
| Agentforce Standard / Custom Action | 20 / 16 | $0.10 |
| Voice Action | 30 / 24 | $0.15 |
| Prompts (Salesforce-enabled LLMs): Basic / Standard / Advanced | 2 / 4 / 16 | $0.01 / $0.02 / $0.08 |
| BYO LLM Starter Prompts | 2 | $0.01 |
| **Customer Engagement - Leads Worked** | 400 / 320 | **$2.00** |
| Help Agent / IT-HR Employee Agent Resolutions | 400 | $2.00 |
| Platform 3rd-party agent: Standard / Advanced Agent Action | 2* / 20* | $0.01 / $0.10 |
| Data 360 Streaming Pipeline (per 1M rows, base tier→tier 4) | 3,500 → 700 | $17.50 → $3.50 |
| Data 360 Real-Time Pipeline (per 1M events/API/actions) | 250,000 → 50,000 | $1,250 → $250 |
| Data 360 Queries (per 1M rows) | 3 → 0.6 | $0.015 → $0.003 |
| Data 360 Unification (per 1M rows) | 75,000 → 15,000 | $375 → $75 |
| Data 360 Intelligent Processing (per MB) | 600 → 120 | $3.00 → $0.60 |
| Personalization Decisioning (per 1K decisions) | 100 | $0.50 |

\* "not in effect until 30 days' after written notice" (rate card). Data 360 tiers reset monthly: base up to 300K credits, tier 2 300K-1.5M, tier 3 1.5M-12.5M, tier 4 beyond.

- **Agentforce context:** Agentforce add-ons for Sales/Service $150/user/month; Industries $175; Max Edition from $550/user/month incl. 2.75M Flex Credits/org/year; Agentforce User License $5/user/month (requires Flex Credits); per-conversation option $2 ([Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)).
- Salesforce's own SDR example: answering a question and booking a meeting ≈ 3-6 actions, $0.30-$0.60 (**unconfirmed**, via [search snippet of Flex Credits blog](https://www.salesforce.com/blog/flex-credits/)).
- What "Leads Worked" counts as (which agent, what qualifies as "worked") was not found (**unconfirmed**).

**Implications (SYNTHESIS):** 6M Standard Actions/month = 120M credits ≈ **$600K/month** - infeasible as a screening unit. By contrast, ingesting 6M signal rows/month through the Data 360 Streaming Pipeline ≈ 21K credits ≈ **$105/month**, and Real-Time Pipeline at 6M events ≈ $7.5K at base tier. Hunter should screen in a data/batch tier and spend Agentforce actions only on accounts surfaced to sellers.

---

## 2. Standards and marketplace precedents

### 2.1 Salesforce primitives Hunter could build on

| Primitive | What it does | Limits / caveats | Source |
|---|---|---|---|
| **Platform Events** (high-volume default) | Pub/sub event bus; publish via Apex, Pub/Sub API, flows; subscribe via triggers, flows, CometD/Pub/Sub API | Default delivery to external subscribers is a rolling 24h cap, e.g. 50K (Performance/Unlimited), 25K (Enterprise); add-on adds 100K/day; standard-volume custom events retire Summer '27 (**unconfirmed** - docs returned 403, figures from search snippets) | [Default allocations](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-default.html), [add-on](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-entitlement.html) |
| **Change Data Capture** | Streams create/update/delete/undelete changes of selected Salesforce records | Separate entity-selection and delivery allocations; exact current values not retrieved (**unconfirmed**) | [CDC allocations](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_allocations.htm) |
| **Data 360 (Data Cloud) Ingestion API / data streams** | Streaming (near-real-time micro-batches, "fire-and-forget") and bulk CSV ingestion into data streams | Streaming payload ≤200 KB/request; bulk files ≤150 MB; eventual consistency (allow ≥30s before querying); 429 throttling with back-off (**figures from search snippets**) | [Ingestion API get-started](https://developer.salesforce.com/docs/data/data-cloud-ref/guide/c360a-api-get-started.html), [streaming](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_streaming_ingestion.htm) |
| **Agentforce event triggers** | Agents invoked from platform-event-triggered flows or Apex via the AI Agent action | Flow timeouts apply; community reports of permission issues when record-triggered flows run as System user (anecdotal) | [Integrate agents with Platform Events](https://developer.salesforce.com/blogs/2025/07/integrate-agents-with-platform-events), [Invoke agents with Apex and Flow](https://developer.salesforce.com/blogs/2025/04/invoke-agentforce-agents-with-apex-and-flow), [Trailblazer thread](https://trailhead.salesforce.com/de/trailblazer-community/feed/0D5KX00000jATps0AG) |
| **MCP** | Salesforce-hosted MCP servers GA (Apr 2026) for Enterprise+ orgs, incl. Data 360 SQL; Agentforce is a native MCP client; registry governs discoverable servers; external MCP tools via MuleSoft with OAuth 2.0 | No event-trigger semantics found in MCP materials (**gap**) | [Hosted MCP GA blog](https://developer.salesforce.com/blogs/2026/04/salesforce-hosted-mcp-servers-are-now-generally-available), [Agentforce MCP](https://www.salesforce.com/agentforce/mcp-support/), [MuleSoft MCP blog](https://developer.salesforce.com/blogs/2026/08/extending-agentforce-with-external-mcp-tools-via-mulesoft) |

**SYNTHESIS:** Platform Event delivery caps (tens of thousands/day) are too small to carry raw signal volume for 200K accounts × multiple vendors; raw signals belong in Data 360 streams, with Platform Events reserved for the small set of "act now" decisions that trigger Agentforce.

### 2.2 Event / schema / identity standards

- **CloudEvents (v1.0.x):** required `id`, `source`, `specversion`, `type`; optional `datacontenttype`, `dataschema`, `subject`, `time`. Producers must make `source`+`id` unique; consumers may treat identical pairs as duplicates ([spec](https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md)).
- **AsyncAPI 3.0** (Dec 2023): machine-readable description of event-driven APIs across Kafka, AMQP, MQTT, WebSocket, etc.; hosted by Linux Foundation since 2021; sister of OpenAPI ([LF press release](https://www.linuxfoundation.org/press/press-release/linux-foundation-will-host-asyncapi-to-support-growth-and-collaboration-for-industrys-fastest-growing-api-spec), [spec repo](https://github.com/asyncapi/spec)). 3.0 details from secondary sources (**unconfirmed**).
- **Standard Webhooks:** headers `webhook-id` (stable across retries = idempotency key), `webhook-timestamp`, `webhook-signature` (v1 = HMAC-SHA256 over `msg_id.timestamp.payload`; v2a = Ed25519); reject stale timestamps; retry with exponential backoff + jitter over ~24h+; payload `type`/`timestamp`/`data` ([spec](https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md)). Steering committee includes people from Zapier, Twilio, Svix, Kong, etc. ([site](https://www.standardwebhooks.com/)).
- **Entity resolution identifiers:**
  - D-U-N-S: nine-digit, per business *location*, never reassigned; proprietary to Dun & Bradstreet ([D&B](https://www.dnb.com/en-us/smb/duns/what-is-a-duns-number.html), [Wikipedia](https://www.wikipedia.org/wiki/D.U.N.S.)).
  - LEI: 20-character code, ISO 17442, one per legal entity, free public data via GLEIF, includes ownership links ([GLEIF](https://www.gleif.org/en/about-lei/introducing-the-legal-entity-identifier-lei)). Coverage of private SMBs is likely thin (**unconfirmed**).
  - Web domain and LinkedIn company/person URLs: de facto keys used across GTM tools; no formal standard found; both change (rebrands, M&A, vanity URLs) (**unconfirmed / synthesis**).

### 2.3 Data marketplace payout and pricing models

| Marketplace | Pricing models offered to providers | Take rate | Payout mechanics | Source |
|---|---|---|---|---|
| **AWS Data Exchange / Marketplace** | Subscription, usage, private offers | ADX public 3%; SaaS 3%; private offers 3% (<$1M TCV), 2% ($1-10M), 1.5% (≥$10M), renewals 1.5%; CPPO +0.5% | Fee on pre-tax TCV; monthly disbursement after customer pays | [Listing fees](https://docs.aws.amazon.com/marketplace/latest/userguide/listing-fees.html), [ADX provider financials](https://docs.aws.amazon.com/data-exchange/latest/userguide/provider-financials.html) |
| **Snowflake Marketplace** | Usage-based (e.g., per query) and subscription; trials | Transaction fee deducted from payout; % shown only in-product (**unconfirmed**) | Snowflake invoices in USD for provider; payout 30 days after full payment via Stripe Express; provider is seller of record | [Provider transactions doc](https://docs.snowflake.com/en/collaboration/provider-transactions-invoicing-collections), [blog](https://www.snowflake.com/en/blog/marketplace-monetization-turn-data-apps-revenue-stream) |
| **Databricks Marketplace** | Listing schema has free/paid and pricing model (one-time, subscription) | Not public (**unconfirmed**) | Governed by Data Partner Program Agreement | [Provider policies](https://docs.databricks.com/en/marketplace/provider-policies.html), [listing API](https://docs.databricks.com/api/workspace/providerlistings/update) |
| **Clay** | Two meters: Data Credits (marketplace data, from $0.05) and Actions (platform work, <$0.01); BYO API key = 1 Action, no data credit | Implicit margin on data credits (**unconfirmed**) | No charge if an enrichment returns no result; AI token usage passed through "with no markup" | [Clay pricing](https://www.clay.com/pricing) |
| **Salesforce AppExchange** | ISV-set pricing | 15% net revenue (ISVforce), 25% (OEM) per FY22 overview; 2017 cut from 25% to 15% | Checkout historically 15% (+ card fees) | [2017 press release](https://www.salesforce.com/news/press-releases/2017/05/02/salesforce-launches-new-appexchange-partner-program-empowering-millions-of-developers-and-isvs-to-blaze-new-trails-in-the-389-billion-salesforce-economy/), [FY22 overview](https://appexchangeguides.relayto.com/e/fy22-appexchange-partner-program-overview-r7enb7gkg1yrx), [Trailhead](https://trailhead.salesforce.com/content/learn/modules/appexchange-pricing-strategy-for-partners/know-your-contractual-model) - current terms **unconfirmed** |

Analogous metering precedent: Anthropic on AWS/Azure converts token usage to "Claude Consumption Units" at $0.01/CCU, metered hourly to the marketplace, invoiced monthly in arrears ([source](https://platform.claude.com/docs/en/about-claude/pricing)) - the same pattern a Flex-Credit-to-vendor-payout bridge needs.

---

## 3. Evidence that these signals work (and alert fatigue)

### 3.1 Job-change / champion tracking (all **vendor-reported**)
- UserGems: opportunities with a past user/buyer ("Gem") are 114% more likely to win, 54% larger, close 12% faster; based on 5,000+ opportunities, methodology undisclosed ([UserGems](https://www.usergems.com/blog/how-much-are-previous-champions-worth)).
- UserGems: new executives "2.5X more likely to buy in their first 3 months" ([UserGems new hires](https://www.usergems.com/product/new-hires-signal)); 2-4% of a company's users change jobs monthly (**unconfirmed**, search snippet of [UserGems](https://www.usergems.com/blog/tracking-buyer-job-changes)).
- Champify: past customers "convert 6-22x higher than all other outbound signals"; no baseline or method ([Champify](https://www.champify.io/)). A 49% champion win rate attributed to a "Champify Impact Report 2025" is second-hand (**unconfirmed**, [komo.ai](https://komo.ai/glossary/champion-tracking)).
- Prospeo: 12% activity-to-opportunity for former champions vs <2% cold; 39% vs ~19% win rate (**unconfirmed**, no methodology; [Prospeo](https://prospeo.io/s/job-change-signals)).
- FL0's 2026 benchmark report found no independent analyst study of job-change conversion (**secondary**, [FL0](https://fl0.com/blog/job-change-signals-b2b-benchmark-report-2026)).

### 3.2 Hiring and other trigger events
- Vendor blogs claim 10-18% reply rates on hiring-surge outreach without sample sizes (**unconfirmed**, e.g., [sendengage](https://sendengage.ai/blog/signal-based-outbound-hiring-funding-intent-data)).
- Counter-evidence: Salesmotion's own outbound saw zero human replies from 459 hiring-triggered leads and 0.8% from 630 new-in-role leads; notes most tools count auto-replies as replies (small n, vendor data; [Salesmotion](https://salesmotion.io/blog/cold-outreach-best-practices)).
- No rigorous public study of earnings-call-mention triggers found (**gap**).

### 3.3 Intent data accuracy, false positives, alert fatigue, adoption
- DemandScience survey (750 marketing leaders): only 26% of intent signals became qualified opps; 87% called signals unreliable/inflated; separate analysis claimed 98.9% false positives (**unconfirmed**, secondary [summary](https://ivristech.com/demandscience-b2b-intent-false-positives/)).
- Forrester's 2025 intent Wave reportedly found half of users cite too many false positives (**unconfirmed**, secondary [Letterdrop](https://letterdrop.com/blog/intent-data-accuracy)); no published accuracy standard for account-level intent exists per the same source.
- Gartner (survey of 1,026 B2B sellers, Jan-Mar 2024): 50% overwhelmed by the amount of technology; overwhelmed sellers 45% less likely to attain quota; sellers who partner with AI 3.7x more likely to meet quota ([Gartner press release](https://www.gartner.com/en/newsroom/press-releases/2024-09-16-gartner-sales-survey-reveals-sellers-who-partner-with-ai-re-three-point-seven-times-more-likely-to-meet-quota) - page returned 403; figures from search snippet, **unconfirmed** verbatim). A Dec 2024 Gartner release reportedly cites 70% overwhelmed ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2024-12-18-gartner-survey-reveals-only-eleven-percent-of-sales-organizations-are-able-to-drive-commercial-success-while-executing-a-transformation), **unconfirmed**).
- Gartner 2023: 77% of sellers struggle to complete tasks efficiently (title of [press release](https://www.gartner.com/en/newsroom/press-releases/2023-11-02-gartner-survey-finds-77-percent-of-sellers-struggle-to-complete-their-assigned-tasks-efficiently)).
- Alert volume anecdote: 10-20 trigger alerts/day/rep growing to 80+ by month four (vendor anecdote, **unconfirmed**, [Autobound](https://www.autobound.ai/blog/11-missed-trigger-sale-opportunities)). No sales-specific "% of alerts ignored" survey found (**gap**).

### 3.4 Speed to lead / signal
- HBR "The Short Life of Online Sales Leads" (Oldroyd, McElheran, Elkington, 2011; audit of 2,241 US firms): responding within an hour made firms ~7x more likely to qualify the lead than waiting longer; 23% never responded (bibliographic record: [BYU ScholarsArchive](https://scholarsarchive.byu.edu/facpub/9711); figures via secondary sources, **unconfirmed** verbatim, e.g. [HubSpot](https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead)). Note: this is *inbound* leads, not outbound triggers.
- For outbound signals the relevant windows are longer: UserGems' "first 3 months" for new execs ([UserGems](https://www.usergems.com/product/new-hires-signal)); practitioner "48-hour" job-change playbooks exist but are opinion ([dev.to](https://dev.to/zackrag/the-48-hour-job-change-playbook-how-to-turn-buyer-alerts-into-booked-meetings-3hgj), **unconfirmed**).

---

## 4. Takeaways for Hunter (**SYNTHESIS - not sourced fact**)

### 4.1 Recommended cost architecture (tiers)

| Tier | Coverage | Mechanism | Est. $/month @200K (list) |
|---|---|---|---|
| T0 Ingest | All accounts, all vendor feeds | Vendor webhooks/files → Data 360 streams; dedupe on `source`+`id`; deterministic rules (ICP, ownership, recency) | ~$100-$8K in Data 360 credits depending on streaming vs real-time pipeline |
| T1 Watch | Top ~20% daily, rest weekly | Parallel Monitor `lite` (or equivalent) for public-web signals vendors don't cover (earnings mentions, exec news) | ~$6K-$18K |
| T2 Screen | Accounts with ≥1 new event (~10%/day) | Small model (Haiku 5.5 / gpt-6-luna / flash-lite), Batch API, cached rubric → score + reason code | ~$100-$300 |
| T3 Reason | ~1% escalated | Frontier model with full account history; decides "act / watch / enrich" | ~$6K |
| T4 Enrich | Only when T3 says expected value > price | Paid vendor call via Data Vendor Gateway (contacts, verified emails), charged only on hit | Variable, budget-capped per account |
| T5 Act | Seller-facing alerts | Platform Event → Agentforce action / task; capped N alerts/rep/day | $0.10/action; ~$2 if priced like "Leads Worked" |

Design rules: spend scales with *changed* accounts, not TAM size; per-account and per-tenant enrichment budgets; alerts ranked and capped to avoid the fatigue documented in 3.3; every alert carries evidence links (like Parallel's `basis`).

### 4.2 Strawman pricing unit
- **Customer-facing:** price per *Account Monitored per month* (small, e.g., covers T0-T3) + per *Account Surfaced* (an alert a seller accepted/actioned), modeled on the existing "Leads Worked" usage type (400 credits). Enrichment passes through as Flex Credits per *successful* record, Clay-style.
- **Vendor-facing (Gateway):** meter each successful enrichment/signal delivery in Flex Credits; pay vendors monthly in arrears net of a disclosed platform fee, benchmarked between AWS (3%) and AppExchange (15%); no payout on empty results; consumption reported hourly, as CCUs are to cloud marketplaces.

### 4.3 Standard fields for a cross-vendor signal event
Envelope = CloudEvents 1.0, delivered via Standard Webhooks, described in AsyncAPI.

| Field | Purpose |
|---|---|
| `id`, `source`, `specversion`, `type` (e.g., `com.salesforce.hunter.signal.job_change`), `time` | CloudEvents required/optional core; `source`+`id` for dedupe |
| `subject` | Hunter account key |
| `entity.ids` | `{duns, lei, domain, linkedin_company_url, crm_account_id}` - multiple keys, none assumed sufficient |
| `entity.person` | For people signals: name, title, `linkedin_url`, prior/new company ids |
| `signal.category` / `signal.subtype` | Controlled vocabulary (job_change, hiring_surge, earnings_mention, funding, intent_surge, tech_install) |
| `signal.occurred_at` vs `observed_at` | Event time vs detection time (freshness / speed-to-signal SLAs) |
| `signal.confidence` (0-1) + `confidence_method` | Vendor-calibrated; enables precision tracking |
| `evidence[]` | URLs, excerpts (<15 words), document refs - auditability |
| `vendor.id`, `vendor.product`, `vendor.listing_id` | Attribution for payouts |
| `metering.billable`, `metering.unit`, `metering.credits` | Ties delivery to Flex Credit consumption |
| `dedupe_key`, `supersedes_id` | Cross-vendor duplicate collapsing and corrections |
| `ttl` / `expires_at` | Signals decay; prevents stale alerts |
| `license.scope` | Permitted use / retention per vendor contract |
| `dataschema` | Versioned payload schema URI |

---

## Confidence & gaps

- **High confidence:** LLM list prices (official pages, 2026-12-20); Parallel prices and Monitor capabilities (official docs); Flex Credit rate card multipliers (PDF parsed directly); AWS listing fees; CloudEvents, Standard Webhooks, LEI facts.
- **Medium:** Platform Events, CDC, Data 360 ingestion limits (Salesforce docs returned 403; figures from search snippets); AppExchange rev share (sources 2017-FY22); Agentforce trigger patterns (blogs, not reference docs).
- **Low / unconfirmed:** All signal-effectiveness numbers (vendor-reported or second-hand); intent false-positive rates; Gartner figures (snippets only); HBR speed-to-lead multipliers (secondary).
- **Gaps:** Snowflake and Databricks take rates (not public); Parallel Monitor scale limits for 200K monitors; meaning of Salesforce "Leads Worked"; any rigorous study of earnings-call or hiring-surge triggers; sales-specific alert-ignore rates; enterprise discounts (all math is list price; real Salesforce and LLM pricing is negotiated).
- **Model caveat:** Token-cost math assumes 3,650 input / 150 output tokens per screen and ~10%/1% funnel pass-through - all assumptions to validate with a pilot.
