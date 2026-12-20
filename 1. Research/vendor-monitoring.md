# Vendor monitoring capabilities for Hunter TAM monitoring

Research date: 2026-12-20. Scope: can third-party data vendors give Hunter (via the Data Vendor Gateway) *ongoing* monitoring of a 200,000-account TAM for (1) customer job changes, (2) earnings-call initiatives, (3) hiring surges?

Conventions: every claim carries a source URL. "3P" = third-party source (often a competitor's blog; may be biased or dated). "unconfirmed" = I could not verify it against the vendor's own docs. Quotes are kept under 15 words.

---

## TL;DR

- **Real push exists, but it is narrow and record-scoped.** ZoomInfo webhooks fire only `Update` events on Contact/Company records you enriched via API in the last 12 months ([Hookdeck 3P](https://hookdeck.com/webhooks/platforms/guide-to-zoominfo-webhooks-features-and-best-practices), [ZoomInfo](https://pipeline.zoominfo.com/marketing/enrich-customer-data)). Scoops, intent and news are *polled* via search endpoints ([ZoomInfo docs](https://docs.gtm.ai/docs/signals-insights)).
- **Hiring surges are the best-served signal.** TheirStack (saved-search webhooks, `job.new`/`job.closed`, 1 credit/event) and PredictLeads ("follow company" webhooks, ~0.1 credit/signal unfiltered; jobs re-checked about every 36h) already sell per-event push contracts ([Hookdeck on TheirStack](https://hookdeck.com/webhooks/platforms/guide-to-theirstack-webhooks-features-and-best-practices), [SyncGTM on PredictLeads, 3P](https://syncgtm.com/blog/predictleads-review)). Coresignal, LinkUp, Lightcast and Revelio sell daily/weekly bulk feeds.
- **Job changes are a contact-watchlist product, refreshed in batches (roughly weekly to monthly), not in real time.** UserGems, Clay, Unify and Apollo re-check a list of contacts on a cycle. Pricing is per contact checked (Clay: 1 action + 0.2 data credits per check, [Clay](https://university.clay.com/docs/job-change-signal-overview)) or through annual credit tiers (UserGems $40k–$150k/yr, [Salesmotion 3P](https://salesmotion.io/blog/usergems-pricing)). Coresignal sells Employee API webhooks for job-position changes ([Coresignal](https://coresignal.com/blog/job-position-change-alerts/)).
- **Earnings calls cover only a small slice of a 200k TAM.** The largest IR API cites 18,000+ companies ([Quartr](https://quartr.com/api)), which is at most about 9% of 200k accounts. The US had about 4,010 listed domestic companies in 2024 ([Trading Economics/World Bank](https://tradingeconomics.com/united-states/listed-domestic-companies-total-wb-data.html)). Private accounts need news/press-release substitutes (PredictLeads news events, ZoomInfo Scoops). ZoomInfo also already lists "Earnings call summaries" as a signal ([ZoomInfo docs](https://docs.gtm.ai/docs/signals-insights)).
- **LinkedIn is a hard wall.** The SNAP partner program is not accepting new applications ([LinkedIn](https://business.linkedin.com/sales-solutions/partners)). LinkedIn sued Proxycurl, which shut down on July 4, 2025 ([LinkedIn](https://news.linkedin.com/2025/LinkedInWinsLegalBattleToProtectMemberData), [StartupHub](https://www.startuphub.ai/news/the-1-linkedin-scraping-startup-proxycurl-shuts-down)). The 2022 hiQ consent judgment found that LinkedIn's scraping ban is enforceable in contract ([Proskauer](https://newmedialaw.proskauer.com/2022/12/08/hiq-and-linkedin-reach-proposed-settlement-in-landmark-scraping-case/)). Hunter should consume vendors' job-change outputs rather than build its own scraping.
- **Build vs. buy for Hunter.** Vendors can supply the watchlist and event stream: webhook or daily delta per account or contact. Hunter has to build:
  - (a) a canonical TAM/contact registry pushed to each vendor;
  - (b) one normalized signal schema with dedup across vendors;
  - (c) relevance scoring against the seller's offering (e.g., which earnings-call initiative matters);
  - (d) the write path into Salesforce and agent memory;
  - (e) budget governors, since per-event pricing on 200k accounts can run away.

---

## 1. What vendors already offer for monitoring

### 1a. Summary table

| Vendor | Mechanism | Unit monitored | Refresh / latency | Pricing model (public numbers) |
|---|---|---|---|---|
| **ZoomInfo** | **Webhook** (Monitoring API, `Update` only). Scoops, Intent and News via **polled** search/enrich APIs and MCP. Copilot "Insights by Type" API for target accounts. Bulk DaaS to Snowflake/S3 | Contacts/companies enriched via API in last 12 months ([Hookdeck 3P](https://hookdeck.com/webhooks/platforms/guide-to-zoominfo-webhooks-features-and-best-practices)) | Webhooks described as real time, no SLA ([ZoomInfo](https://pipeline.zoominfo.com/marketing/enrich-customer-data)). Account intent evaluated daily (AI Enterprise) or weekly (AI Advanced) ([ZoomInfo docs](https://docs.gtm.ai/docs/signals-insights)). DaaS schedule set by customer ([ZoomInfo blog](https://pipeline.zoominfo.com/operations/zoominfo-aws-integration-partner)) | Credits: 1 credit per record, charged once per 12 months ([ZoomInfo blog](https://pipeline.zoominfo.com/gtm/zoominfo-credits)). GTM AI API $0.45→$0.25/credit ([Crustdata 3P](https://crustdata.com/reviews/zoominfo)). Webhooks need Scaling or Monitoring API add-on ([ZoomInfo](https://pipeline.zoominfo.com/marketing/enrich-customer-data)). Median contract $31,875/yr ([ColdIQ citing Vendr, 3P](https://coldiq.com/blog/zoominfo-pricing)) |
| **Apollo** | **In-app job-change alerts** (admin toggle; contacts filter "changed jobs") ([Apollo KB](https://knowledge.apollo.io/hc/en-us/articles/5130064363661-Use-Job-Change-Alerts-to-Enrich-Contacts)). API is pull-only. Webhooks are used only for async phone/waterfall results ([Apollo docs](https://docs.apollo.io/docs/enrich-phone-and-email-using-data-waterfall)) | Saved contacts | Not published (unconfirmed) | Credits per enrichment. Rate limits: 200/min, 6,000/hr, 50,000/day on search endpoints for paid plans. 1,000/min on enrichment ([Apollo docs](https://docs.apollo.io/reference/rate-limits)) |
| **Demandbase** | **MCP tools** (12 tools incl. Account-Level Intent, Buying Group Insights). None are subscription or alert tools ([Demandbase docs](https://developer.demandbase.com/docs/demandbase-mcp-tools-overview)). Alerts exist in-platform. A `list_all_demandbase_subscription_alerts` tool appears only in a 3P wrapper ([Truto 3P, unconfirmed](https://truto.one/blog/connect-demandbase-to-claude-monitor-account-alerts-news-feeds/)) | Accounts (intent is account-only, [Demandbase](https://developer.demandbase.com/docs/demandbase-mcp-tool-details)) | Not published | MCP calls cost credits (5 default/100 max per call, [Demandbase](https://developer.demandbase.com/docs/demandbase-mcp-tools-overview)). Dollar prices not public |
| **UserGems** | **Watchlist + CRM write-back** (managed package). REST API to add/remove tracked contacts and target accounts ([apis.io 3P](https://apis.io/providers/usergems/)). No webhook found (unconfirmed) | Contacts (past buyers/users) + target accounts | Monthly per Salesloft listing. GitLab handbook mentions weekly or monthly lead creation ([search summary of GitLab handbook](https://handbook.gitlab.com/handbook/marketing/marketing-operations/usergems/), [Salesloft](https://marketplace.salesloft.com/partners/usergems)). G2 users report lags from days to weeks ([G2](https://www.g2.com/products/usergems/reviews)) | Annual credits: Core $40k (4M credits, 2–4k accounts), Advanced $75k, Elite $150k (10k+ accounts), Enterprise by quote ([Salesmotion 3P](https://salesmotion.io/blog/usergems-pricing)) |
| **Coresignal** | **API + webhooks** (Employee API job-position change webhooks, [Coresignal](https://coresignal.com/blog/job-position-change-alerts/)). **Flat-file datasets** | Employee records, company records, job postings | API database refreshed "in real time". Datasets daily/weekly/monthly ([Coresignal FAQ](https://docs.coresignal.com/introduction/faq)). Live jobs rechecked daily ([Coresignal](https://docs.coresignal.com/jobs-data/base-jobs-data)) | Self-serve $49–$5,000/mo (2.5k–10M credits). Job posting = 1 credit. Full employee or company record = 20 credits. Datasets from $1,000 ([Coresignal pricing](https://coresignal.com/pricing)) |
| **PredictLeads** | **Follow-company webhooks** (POST `companies/{domain}/follow`, [Deepline 3P](https://deepline.com/docs/providers/predictleads)). API, flat files (S3/GCS/SFTP delta exports on Enterprise), MCP ([PredictLeads docs](https://docs.predictleads.com/)) | Companies (domains) | Jobs about every 36h. News/tech from twice daily to biweekly by site activity ([SyncGTM 3P](https://syncgtm.com/blog/predictleads-review)) | Credits from $0.04 down to $0.0025. Track = 0.1 credit/signal unfiltered, 1 credit filtered. Enterprise includes "unlimited company tracking" at unpublished price ([SyncGTM 3P](https://syncgtm.com/blog/predictleads-review)) |
| **Harmonic** | **Saved-search subscriptions** with Slack and email alerts. API "net new results" endpoint is **polled**. No native webhook found ([Harmonic support](https://support.harmonic.ai/en/articles/5878370-slack-integration), [MCP wrapper 3P](https://glama.ai/mcp/servers/alludium/harmonic-mcp-server/tools/harmonic_get_saved_search_net_new_results)) | Saved searches (companies/people) | Not published | Not public |
| **HG Insights** | API + "Direct Feed" into warehouse/CRM. Bidirectional Salesforce connector ([HG](https://hginsights.com/product/rgi-fabric/), [ZoomInfo review 3P](https://pipeline.zoominfo.com/sales/hg-insights-review)). Intent endpoint per company ([HG API](https://data-docs.hginsights.com/openapi/company/company_intent)) | Companies | Not published (unconfirmed) | Not public |
| **Clay** | **Scheduled monitor on table rows** (job change signal). Inbound webhooks. HTTP API/webhook automation on higher tiers. CRM sync ([Clay](https://university.clay.com/docs/job-change-signal-overview), [Clay pricing](https://www.clay.com/pricing?cid=482)) | Contacts (rows keyed by LinkedIn URL) | User-chosen frequency ([Clay](https://university.clay.com/docs/job-change-signal-overview)) | 1 action + 0.2 data credits per *check*, whether or not a change is found ([Clay](https://university.clay.com/docs/job-change-signal-overview), [Clay community](https://community.clay.com/x/support/mey73xn3nvl1/understanding-job-change-signal-price-calculation)). Launch $185/mo, Growth $495/mo ([Salesmotion 3P](https://salesmotion.io/blog/clay-pricing)) |
| **Common Room** | Segments that refresh on job-change signals. CRM workflows. "Webhooks" row on pricing page ([Common Room](https://commonroom.io/solutions/job-change), [pricing](https://commonroom.io/pricing)) | People/accounts in workspace | Not published | Essential from $30k/yr ([Factors.ai 3P](https://www.factors.ai/blog/common-room-pricing)) |
| **Bombora** | **Scheduled weekly feed** (Company Surge). Salesforce app syncs weekly over the weekend ([Bombora PDF](https://customers.bombora.com/hubfs/CRC_Brand_Files%20and%20Videos/Integrations_SFDC/Bombora%20Salesforce%20Technical%20Architecture%20Integration-072022.pdf)) | Accounts × intent topics | Weekly. Daily as premium add-on ([ZoomInfo blog 3P, unconfirmed](https://pipeline.zoominfo.com/sales/bombora-pricing)) | About $25k–$150k+/yr, driven by topics, accounts and delivery ([ZoomInfo blog 3P](https://pipeline.zoominfo.com/sales/bombora-pricing), [Docket 3P](https://docket.io/resources/research/bombora-pricing)) |
| **LinkedIn Sales Navigator** | **In-app alerts** on saved leads (job/role change). CRM Sync (Advanced Plus only, enabled by rep). No public alert API ([LinkedIn](https://business.linkedin.com/sell/sales-navigator), [CRM Sync guide](https://content.linkedin.com/content/dam/help/sales-navigator/en-us/CRM_Sync_Salesforce_Technical_Guide_Final.pdf)) | Saved leads: 1,000/list, 10,000 total ([LinkedIn help](https://www.linkedin.com/help/linkedin/answer/49981)) | Not published | Seat-based. SNAP closed to new partners ([LinkedIn](https://business.linkedin.com/sales-solutions/partners), [Microsoft Learn](https://learn.microsoft.com/en-us/linkedin/sales/display-services/crm-sync)) |
| **TheirStack** (bonus) | **Saved-search webhooks**: `job.new`, `job.closed`, `company.new`, `tech.new`. Signed. Retried hourly for 48h ([Hookdeck 3P](https://hookdeck.com/webhooks/platforms/guide-to-theirstack-webhooks-features-and-best-practices)) | Saved searches over jobs/companies | Vendor says 73% of jobs found the same day they are posted ([TheirStack](https://theirstack.com/en/blog/best-job-posting-apis)) | 1 credit/job, 3 credits/company. Billed per event, not deduped across webhooks. Monitoring pauses when credits run out ([Hookdeck 3P](https://hookdeck.com/webhooks/platforms/guide-to-theirstack-webhooks-features-and-best-practices)) |
| **Lusha / Similarweb** (bonus) | Signal webhook *subscriptions* with create/list/update endpoints ([Lusha](https://docs.lusha.com/apis/openapi/webhooks/createsubscription), [Similarweb](https://developers.similarweb.com/docs/sales-signals-api-user-manual)) | Not examined | Not examined | Not examined |

### 1b. Notes per vendor

**ZoomInfo**
- The signals catalog already maps to all three Hunter signals:
  - "Former Customer Contact Joined Account" and "Employment Changes" (job changes);
  - "Earnings call summaries";
  - "Hiring Plans" and "Senior Job Postings" (hiring).

  Most Insights cover a rolling 30-day window ([ZoomInfo docs](https://docs.gtm.ai/docs/signals-insights)).
- These are reached through search/enrich APIs and MCP, not webhooks. "Intent topics" is a required parameter on every intent call ([ZoomInfo docs](https://docs.gtm.ai/docs/signals-insights)).
- Webhook payloads hold up to 25 profiles each. They are authenticated with a static header token, not a signature ([Hookdeck 3P](https://hookdeck.com/webhooks/platforms/guide-to-zoominfo-webhooks-features-and-best-practices)).
- One ZoomInfo doc says webhooks notify when "new GTM signals become available" but routes them via the Agents API. I could not find a Scoops or Intent webhook event type, so this is **unconfirmed** ([ZoomInfo docs index](https://docs.zoominfo.com/llms.txt)).
- Workflows (trigger → filter → push to CRM) was ZoomInfo's native no-code automation. ZoomInfo says this job now runs as "Agent Teams in GTM One" ([ZoomInfo](https://pipeline.zoominfo.com/sales/workflows-automation-intro)). I found no documented job-change trigger (unconfirmed).
- **Implication for Hunter.** Charging "once per record per 12 months" ([ZoomInfo](https://pipeline.zoominfo.com/gtm/zoominfo-credits)) plus webhooks on enriched records amounts to a *de facto monitoring contract*: enrich the 200k accounts and key contacts once, then receive updates for a year.

**Apollo**
- Apollo has an organization job postings endpoint ([Apollo docs](https://docs.apollo.io/reference/organization-jobs-postings.md)) and a news articles search under search limits ([Apollo docs](https://docs.apollo.io/reference/rate-limits)). Both are pull-only.
- At 50,000 search calls/day, a full sweep of 200k accounts takes about 4 days per signal type (my arithmetic from the [rate limit table](https://docs.apollo.io/reference/rate-limits)).

**UserGems**
- The vendor says its data comes from LinkedIn and public sources, with "human and algorithm verification". It claims 97% accuracy vs 50% for ZoomInfo in its own tests ([UserGems](https://www.usergems.com/data), vendor claim).
- A one-time $3,000 option buys retroactive job-change leads ([Salesmotion 3P](https://salesmotion.io/blog/usergems-pricing)).
- UserGems MCP starts at the Advanced tier ([Salesmotion 3P](https://salesmotion.io/blog/usergems-pricing)).
- Its signal list also includes earnings reports, 10-K filings and hiring changes ([Salesmotion 3P](https://salesmotion.io/blog/usergems-pricing)).
- Tier sizing tops out at "10,000+ accounts", so **200k accounts implies an Enterprise quote** (inference).

**Coresignal**
- Coresignal sells a multi-source jobs dataset with daily deliveries ([Coresignal blog](https://coresignal.com/blog/multi-source-jobs-data-daily-deliveries/)).
- Job fields include `application_active` and `deleted` ([Coresignal docs](https://docs.coresignal.com/jobs-data/base-jobs-data)).
- Approximate dataset sizes: 907M+ employee profiles, 482M+ job postings, 70M+ companies ([Coresignal pricing](https://coresignal.com/pricing)).

---

## 2. Data sources per signal

### 2a. Job changes (customer champion → prospect account)

**How vendors detect changes**

| Method | Who / evidence |
|---|---|
| LinkedIn-derived profile re-reads keyed on LinkedIn URL | Clay requires a LinkedIn URL per row ([Clay](https://university.clay.com/docs/job-change-signal-overview)). Amplemarket re-enriches from the LinkedIn URL and flags "no data at expected company" ([Amplemarket](https://www.amplemarket.com/skills/job-change-signal-tracker)). UserGems cites LinkedIn plus public sources ([UserGems](https://www.usergems.com/data)) |
| Periodic re-enrichment cycles | Unify checks tracked people every 30 days ([Unify docs](https://docs.unifygtm.com/reference/signals/champions)). Apollo searches for new emails, titles and companies ([Apollo KB](https://knowledge.apollo.io/hc/en-us/articles/5130064363661-Use-Job-Change-Alerts-to-Enrich-Contacts)) |
| Multi-source validation (3P signals + web crawling + email data) | Openprise ([Openprise](https://www.openprisetech.com/solutions/champion-movers)) |
| Multi-source employee profiles with change timestamps (`last_experience_change`) | Coresignal ([Coresignal](https://coresignal.com/lp/employee-data-api/)) |
| Email bounces | Widely assumed, but **I found no vendor documentation describing bounce-based detection (unconfirmed)** |

**Base rate and latency**
- UserGems reports that 2–4% of a company's users change jobs each month ([UserGems](https://www.usergems.com/blog/champion-tracking-setup-guide)).
- ZoomInfo calls job change a lagging indicator ([ZoomInfo](https://pipeline.zoominfo.com/sales/job-change-alerts)).
- Users report alerts arriving from a few days to a few weeks behind LinkedIn ([G2](https://www.g2.com/products/usergems/reviews)).

**Legal constraints**
- **LinkedIn**
  - The hiQ consent judgment (Dec 2022) included $500k and a permanent injunction. The court held that the user agreement's scraping ban is enforceable ([Proskauer](https://newmedialaw.proskauer.com/2022/12/08/hiq-and-linkedin-reach-proposed-settlement-in-landmark-scraping-case/), [NatLawReview](https://natlawreview.com/article/linkedin-s-data-scraping-battle-hiq-labs-ends-proposed-judgment)).
  - LinkedIn sued Proxycurl in Jan 2025; Proxycurl shut down July 4, 2025 ([LinkedIn](https://news.linkedin.com/2025/linkedin-takes-legal-action-to-defend-member-privacy), [StartupHub](https://www.startuphub.ai/news/the-1-linkedin-scraping-startup-proxycurl-shuts-down)).
  - A suit against ProAPIs was reportedly heading toward resolution ([Bloomberg Law](https://news.bloomberglaw.com/ip-law/linkedin-battles-online-scrapers-in-perpetual-struggle-over-data)).
  - Takeaway: any vendor whose job-change data is LinkedIn-derived carries supply risk. Hunter should require data-provenance warranties.
- **GDPR**
  - Poland's DPA fined Bisnode about €220k (PLN 943k) for not giving Article 14 notices to people whose data it compiled from public registers. A passive website notice was ruled insufficient, and the Supreme Administrative Court upheld the fine ([UODO](https://uodo.gov.pl/en/553/1572), [IAPP](https://iapp.org/news/a/polands-dpa-issues-first-gdpr-fine/)).
  - Legitimate interest requires a documented balancing test ([ICO](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/legitimate-interests/what-is-the-legitimate-interests-basis/), [EDPB](https://www.edpb.europa.eu/system/files/2026-11/edpb_guidelines_202401_legitimateinterest_v2_en.pdf)).
  - Takeaway: tracking EU individuals across employers makes both the vendor and Salesforce's customer controllers with notice duties. Hunter needs data-subject deletion propagation; UserGems exposes a Privacy API for exactly this ([apis.io](https://apis.io/providers/usergems/)).

### 2b. Earnings calls

| Source | Coverage | Latency | Delivery | Pricing |
|---|---|---|---|---|
| S&P Capital IQ Machine Readable Transcripts | Global public cos. (WRDS cites 9,400+ cos. for trend data, [WRDS](https://wrds-www.wharton.upenn.edu/pages/data-announcements/analyze-trends-9400-companies-using-sp-global-transcripts-data/)) | Event Driven Alerts feed sends XML "every five words spoken" ([S&P brochure](https://spglobal.com/marketintelligence/en/documents/textual-data-brochure.pdf)) | API, Snowflake, Xpressfeed, feed ([S&P Marketplace](https://marketplace.spglobal.com/en/datasets/machine-readable-transcripts-(45))) | Enterprise, not public |
| FactSet CallStreet | Not stated | Near-real-time API returns text in batches *during* the call ([FactSet](https://insight.factset.com/resources/at-a-glance-document-distributor-xml-company-events-transcript-datafeed), [SoftwareOne](https://platform.softwareone.com/product/documents-distributor-near-real-time-transcripts-api/PCP-9135-4051)) | API, XML datafeed | Enterprise, not public |
| AlphaSense | Transcripts in standard content bundle ([ZoomInfo review 3P](https://pipeline.zoominfo.com/sales/alphasense-review)) | Not found | Seats. Agent API has a separate platform fee plus credits ([AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-fcrh3e2janq5y)) | 3P estimate $10k+/user/yr ([CostBench 3P, unconfirmed](https://www.costbench.com/software/financial-data-terminals/alphasense/)) |
| Quartr API | 18,000+ companies, 65+ markets ([Quartr](https://quartr.com/api)) | "Near-zero latency" live transcription (vendor claim) | API (raw and parsed docs). Webhooks not mentioned | Custom / contact sales ([Quartr](https://quartr.com/pricing/api)) |
| Financial Modeling Prep | Not confirmed | Not stated | REST, bulk | Ultimate about $139–$149/mo incl. transcripts ([Multiples 3P](https://multiples.vc/compare/fmp-api-alternatives), [ROIC 3P](https://www.roic.ai/blog/financial-modeling-prep-alternative-roic-ai-vs-fmp)) (unconfirmed) |
| EarningsCall (earningscall.biz) | Not found | Not found | REST + Python SDK ([PyPI](https://pypi.org/p/earningscall)) | Tiered ("Enhanced" plans), prices not found |
| Benzinga | Not found | Transcript available as soon as audio is available (vendor claim, [Benzinga](https://www.benzinga.com/apis/cloud-product/conference-call-transcripts/)) | API | Not found |
| Seeking Alpha | Not researched (gap) | — | — | — |
| ZoomInfo "Earnings call summaries" signal | ZoomInfo universe | Not stated | Search API / MCP ([ZoomInfo docs](https://docs.gtm.ai/docs/signals-insights)) | Credits |

- **Typical latency.** Raw automated transcripts are usually ready within minutes; human-edited ones take 2–6 hours ([You.com, 3P](https://about.you.com/resources/earnings-call-transcript-api)).
- **Public share of a 200k TAM (estimate)**
  - The US had 4,010 listed domestic companies in 2024 ([World Bank via Trading Economics](https://tradingeconomics.com/united-states/listed-domestic-companies-total-wb-data.html)).
  - The US had 6,374,594 employer firms in 2022, 99.7% of them small (<500 employees) ([SBA](https://advocacy.sba.gov/wp-content/uploads/2025/06/United_States_2025-State-Profile.pdf)). That implies about 19k firms with 500+ employees (my arithmetic).
  - Even the broadest transcript universe (Quartr, 18k+ companies globally) is **≤9% of 200k accounts**, even if every covered company were in the TAM.
  - Takeaway: for a mid-market-heavy TAM, expect low single-digit percent of accounts to have earnings calls (estimate; depends on the customer's ICP).
- **Substitutes for private companies**
  - News, press releases and events: PredictLeads news events (46 event types, 20M+ sources, [SyncGTM 3P](https://syncgtm.com/blog/predictleads-review)).
  - ZoomInfo Scoops, News and "Pain Points" / "Projects" signals ([ZoomInfo docs](https://docs.gtm.ai/docs/signals-insights)).
  - Company blogs and investor-day decks: Quartr covers IR documents for public companies only.
  - Job descriptions themselves often reveal initiatives (inference).

### 2c. Hiring surges

| Source | Collection | Coverage | Dedup / repost handling | Refresh | Pricing |
|---|---|---|---|---|---|
| Coresignal | Multi-source scraping | 482M+ postings ([pricing](https://coresignal.com/pricing)) | `deleted` / `application_active` flags. Live postings rechecked daily ([docs](https://docs.coresignal.com/jobs-data/base-jobs-data)). Cross-source dedup not documented | API real-time. Files daily to quarterly ([FAQ](https://docs.coresignal.com/introduction/faq)) | 1 credit/posting. Datasets from $1k ([pricing](https://coresignal.com/pricing)) |
| PredictLeads | Company websites/ATS | 9.8M+ active listings from 3M+ cos. History to 2016 ([SyncGTM 3P](https://syncgtm.com/blog/predictleads-review)) | Not documented | About every 36h | Credits. Track webhooks 0.1–1 credit/signal |
| LinkUp | Employer career sites only | 67k–75k employers (figures vary) ([LinkUp](https://linkup.com/data), [LinkUp RAW](https://linkup.com/products/raw)) | Vendor claims no duplicates in a 3.5M-job daily index ([LinkUp KB](https://data.support.linkup.com/kb/article/30-why-is-linkup-data-higher-quality-than-other-job-data-providers/)) | Daily delivery (FTP, GCS, Snowflake, AWS, Azure). History to 2007 ([LinkUp RAW](https://linkup.com/products/raw), [FactSet](https://insight.factset.com/resources/at-a-glance-linkup-raw)) | Quote only ([SyncGTM 3P](https://syncgtm.com/blog/linkup-review)) |
| Revelio Labs (COSMOS) | Employer sites, boards, staffing firms | 5B+ postings (figures vary by page) ([Revelio](https://www.reveliolabs.com/tech/)) | Vendor says duplicates are removed in two passes; "dynamic deduplication model" ([Revelio](https://reveliolabs.com/job-postings-cosmos)) | Daily (COSMOS page) vs. weekly (datasets site), which conflict ([datasets](https://datasets.reveliolabs.com/)) | Not public |
| Lightcast | 65k+ sites incl. career sites, boards, aggregators ([Lightcast](https://docs.lightcast.io/lightcast-api/docs/general-labor-market-data-job-postings)) | Global | Normalized title+company+location match within 60 days. Removes up to 80% of collected postings ([Lightcast](https://docs.lightcast.io/data/docs/how-does-lightcast-handle-duplicate-postings)) | Daily incremental. Posting-to-publication lag ≤36h for daily sites ([Lightcast](https://kb.lightcast.io/en/articles/7154092-global-postings-data-overview)) | Not public |
| TheirStack | 327k–381k sources (figures vary) ([TheirStack](https://theirstack.com/en/blog/best-job-posting-apis)) | Global | Merges cross-source duplicates. Webhook events not deduped for billing ([Hookdeck 3P](https://hookdeck.com/webhooks/platforms/guide-to-theirstack-webhooks-features-and-best-practices)) | Webhooks per new/closed job | Free tier. From $49/mo for the API ([TheirStack](https://theirstack.com/en/blog/best-job-datasets)). 1 credit/job |
| Apollo | Org job postings endpoint | Apollo universe | — | — | Credits/rate limits ([Apollo](https://docs.apollo.io/reference/organization-jobs-postings.md)) |

- **Notes for the "surge" definition.**
  - No vendor found sells a ready-made "hiring acceleration in function X" event, except ZoomInfo's "Hiring Plans" and "Senior Job Postings" signals ([ZoomInfo docs](https://docs.gtm.ai/docs/signals-insights)) and Harmonic headcount saved searches.
  - Hunter would compute surges itself: baseline vs. trailing-window counts per account × job function, after dedup.
  - Reposts and duplicates matter a lot: Lightcast removes up to 80% of raw postings as duplicates.

---

## 3. Precedents for push-based signal delivery into CRMs and agents

| Precedent | What gets written | Where | How often |
|---|---|---|---|
| **UserGems → Salesforce** | Creates a new Lead/Contact or updates the existing one. Custom fields `UG - No Longer at Company (Date)`, `UG - Past Contact` (lookup to old record), `UG - Past Relationship Type` (e.g., Champion). Tasks, Slack and email alerts | Lead, Contact, Account. Unlisted managed package ([UserGems help](https://help.usergems.com/article/salesforce-fields-for-job-change-tracking), [UserGems help](https://help.usergems.com/connected-applications/salesforce)) | Weekly or monthly batches ([Salesloft](https://marketplace.salesloft.com/partners/usergems), GitLab handbook per search summary) |
| **6sense → Salesforce** | Account intent score (0–100), buying stage, segments, MQA and temperature history | Account custom fields via AppExchange package ([Apollo guide 3P](https://www.apollo.io/insights/6sense-salesforce-integration), [AppExchange PDF](https://appexchange.salesforce.com/image_host/f0d4ba80-69b5-4a42-8255-5415a4a1fa55.pdf)) | Sync scheduled in 6sense. Nightly 2 am batch for segment/account processing ([AppExchange PDF](https://appexchange.salesforce.com/image_host/f0d4ba80-69b5-4a42-8255-5415a4a1fa55.pdf)) |
| **Bombora → Salesforce** | Company Surge scores by topic | Salesforce app, 50 seats by default ([Bombora FAQ](https://customers.bombora.com/hubfs/CRC_Brand_Files%20and%20Videos/Integrations_SFDC/FAQs_NewCustomers_Salesforce%20V2%20App.pdf)) | Weekly, over the weekend ([Bombora](https://customers.bombora.com/hubfs/CRC_Brand_Files%20and%20Videos/Integrations_SFDC/Bombora%20Salesforce%20Technical%20Architecture%20Integration-072022.pdf)) |
| **ZoomInfo → Salesforce** | Enrichment field updates (webhook-driven or scheduled). Workflows/Agent Teams push contacts to CRM on triggers. Copilot Insights need a CRM connection | Lead/Contact/Account ([ZoomInfo](https://pipeline.zoominfo.com/sales/workflows-automation-intro), [ZoomInfo docs](https://docs.gtm.ai/docs/signals-insights)) | Real time (webhook) or scheduled. Integrations consume credits ([ZoomInfo](https://pipeline.zoominfo.com/gtm/zoominfo-credits)) |
| **Clay → CRM** | Row-level enrichment and job-change rows. Writes through the CRM integration or outbound HTTP. Enterprise: hourly source sync, continuous CRM enrichment ([Clay community](https://community.clay.com/x/support/six05wwzour2/inquiring-about-clay-and-salesforce-integration-fo)) | Any object via integration | User-scheduled |
| **LinkedIn Sales Navigator CRM Sync** | Matches CRM accounts and contacts to LinkedIn; profile associations | Salesforce/Dynamics. Advanced Plus only ([LinkedIn guide](https://content.linkedin.com/content/dam/help/sales-navigator/en-us/CRM_Sync_Salesforce_Technical_Guide_Final.pdf), [Microsoft Learn](https://learn.microsoft.com/en-gb/linkedin/sales/sync-services/profile-associations)) | Not published |

- **Pattern.** Incumbents write *state* (scores and fields on Account) or *records* (new Lead/Contact plus a Task), mostly in batches running nightly to monthly. None of them write a normalized, explainable "signal event" object for an agent to reason over (inference from the above).
- The record-creation-on-job-change approach is criticized for cluttering the CRM ([Common Room](https://commonroom.io/solutions/job-change)).

---

## 4. Takeaways for Hunter

**Who could plausibly offer a push/watchlist contract today**

| Signal | Strongest candidates | Contract shape they already sell |
|---|---|---|
| Job changes | UserGems (contact watchlist + API), Coresignal (employee webhooks), ZoomInfo (record-update webhooks + "Former Customer Contact Joined Account" insight), Clay (scheduled checks) | Per tracked contact or credits. Batches running weekly to monthly. Coresignal and ZoomInfo are closer to event-level |
| Earnings calls | S&P / FactSet (streaming feeds), Quartr (live API), ZoomInfo (summaries signal) | Enterprise data licenses, mostly flat annual fees. Per-account pricing makes little sense given the ≤9% public coverage |
| Hiring surges | TheirStack and PredictLeads (per-event webhooks), Coresignal / LinkUp / Lightcast / Revelio (daily feeds) | Per event (TheirStack 1 credit/job; PredictLeads 0.1–1 credit/signal) or annual dataset license |

**What vendors would charge for**
- Volume of monitored records (ZoomInfo's 12-month record license; UserGems tiers sized by TAM).
- Events delivered (TheirStack, PredictLeads).
- Checks performed (Clay).
- Platform or feed fees (S&P, LinkUp, AlphaSense Agent API).

For 200k accounts, expect enterprise quotes. No public tier covers that size: UserGems' published top tier is 10k+ accounts.

**Rough event-cost sanity check (illustrative, my arithmetic)**
- 200k accounts × even 5 new relevant jobs/account/month = 1M `job.new` events per month.
- At TheirStack's 1 credit/job, that is about 1M credits per month. Saved-search filters by function and geography would be essential.
- PredictLeads unfiltered tracking at 0.1 credit/signal is 10× cheaper per signal, but returns everything.

**What Hunter needs to build (vendor won't)**
1. **TAM and watchlist registry.** One source of truth for 200k accounts and the customer's past-champion contacts. Synced to each vendor's follow or track API, with diffing as the TAM changes.
2. **Ingestion layer in the Data Vendor Gateway.**
   - Webhook receivers: TheirStack signs its webhooks; ZoomInfo uses a static header token, so allow-listing and token rotation are needed.
   - Pollers for pull-only sources (ZoomInfo Scoops/Intent, Apollo, Harmonic net-new), within rate limits.
   - Bulk-file loaders for daily feeds.
3. **Normalized signal schema plus entity resolution.** Map vendor company and person IDs to Salesforce Account/Contact. Dedup across vendors and against reposts.
4. **Relevance scoring.** Does this earnings-call remark or hiring function map to the seller's product? This is LLM work on transcript and job-description text; vendors only deliver raw events.
5. **CRM/agent write path.** A signal object and timeline rather than new Lead records, to avoid the clutter problem. Throttling and digesting into seller-facing actions.
6. **Cost and compliance governors.** Per-tenant event budgets (TheirStack pauses at zero credits). Provenance warranties (LinkedIn risk). GDPR Art. 14 and deletion propagation.

**Vendor side (ask for in RFP)**
- Account and contact watchlist APIs at 200k scale.
- Webhook delivery with signatures, retries and delivery IDs. ZoomInfo documents none of these beyond a token.
- Event filters by function and geography.
- Daily delta files as a fallback.
- Published detection latency.
- Data-source attestations.

---

## Confidence & gaps

- **High confidence** (vendor docs):
  - ZoomInfo signal catalog and access modes;
  - Apollo rate limits and async webhooks;
  - Coresignal pricing;
  - Clay per-check cost;
  - Demandbase MCP tool list;
  - Lightcast dedup method;
  - LinkedIn SNAP closure;
  - Bisnode, hiQ and Proxycurl outcomes.
- **Medium** (3P but consistent across sources): ZoomInfo webhook constraints (Hookdeck plus a ZoomInfo blog agree), TheirStack webhook mechanics, PredictLeads credit pricing and 36h refresh, Bombora weekly cadence.
- **Low / unconfirmed**:
  - UserGems tier prices and cadence (competitor blog; sources conflict on weekly vs. monthly);
  - Common Room, Bombora and AlphaSense dollar figures;
  - FMP plan price;
  - whether ZoomInfo pushes Scoops or Intent via webhook;
  - Demandbase alert subscriptions via MCP;
  - Harmonic webhooks (none found);
  - email-bounce-based job-change detection (no documentation found).
- **Gaps not researched or not found**:
  - Seeking Alpha transcript API;
  - EarningsCall pricing and coverage;
  - Benzinga coverage;
  - HG Insights refresh cadence;
  - LinkUp, Revelio and Lightcast prices;
  - independent (non-vendor) accuracy benchmarks for job-change detection;
  - a measured post-call transcript latency for any named vendor;
  - an exact current US count of firms with 500+ employees (derived about 19k from SBA's 99.7% figure).
- **Inferences** (labelled in text): the public-company share of a TAM, event-cost arithmetic, and the "no incumbent writes agent-ready signal events" pattern.
