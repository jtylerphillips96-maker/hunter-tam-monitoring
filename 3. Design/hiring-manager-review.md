# Hiring-manager review (role-play)

> **Role-play, not Rohan Punamia's views.** These are questions a VP of Product for Hunter would plausibly ask, written only from public context: the job description (`1. Research/job-description.md`), Salesforce's public Hunter material (`1. Research/hunter-today.md`, including Rohan Punamia's public quote that "Agents are only as effective as the data they can access") and this repo. Each question is answered from the one-pager and prototype; gaps lead to changes.

| # | Likely question | Answer today (where) | Gap → change |
|---|---|---|---|
| 1 | **"Data Gateway serves Sales Cloud, Marketing Cloud, Slackbot and other agents (JD). Is this a Hunter feature or a Gateway platform?"** | One-pager §2: Salesforce sets the standard (Signal schema, contracts, metering). | **Gap:** written as Hunter-only. → One-pager: "**Signal records are a Gateway primitive:** any agent (Hunter, Slackbot, Marketing Cloud) subscribes to the same events; one vendor integration, many consumers." |
| 2 | **"How do vendors get paid, and what's our cut?"** (JD: "payouts against flex credits") | One-pager §2: per matched event; Salesforce bills and pays out. | **Gap:** no fee or payout terms. → One-pager: "paid monthly in arrears, net of a disclosed platform fee benchmarked between AWS (3%) and AppExchange (15–25%)" (`monitoring-economics.md`). |
| 3 | **"What if Apollo won't build push?"** | Not in the one-pager (decision 97 has it). | → One-pager risk line: **fallback = TheirStack / PredictLeads, which sell per-event webhooks today**; the standard keeps vendors swappable. |
| 4 | **"Job-change data mostly comes from LinkedIn. How do we stay safe?"** | Not addressed. | → One-pager risk line + Signals page note: **Hunter consumes vendors' job-change outputs and never scrapes**; every event carries `license.scope`; EU contacts follow GDPR Art. 14 notice (`vendor-monitoring.md`). |
| 5 | **"Why would a seller open this instead of Slack alerts from Common Room?"** | Brief: moves first, receipts, path to quota. One-pager §3. | **Gap:** the prototype never shows Slack, where AEs live (decision 53). → Brief page: a **Slack digest preview** with the inline Send button. |
| 6 | **"How do you know Hunter is right before it reaches a rep?"** | One-pager §1 Evals; eval gate on themes; receipts; Confirmed/Unconfirmed. | Covered. |
| 7 | **"What ships first, and what does it prove?"** | product.md §13 milestones (M1 offline → M4 rollout). | Covered in the repo; the one-pager links to it. No change, to stay on one page. |

## Changes made
- **One-pager** (`2. Product/one-pager.md`): Gateway-primitive line (Q1), payout terms (Q2), a **Risks** line (Q3–Q4).
- **Prototype:** a Slack digest preview on the brief (Q5) and a data-sourcing note on the job-changes tab (Q4).
