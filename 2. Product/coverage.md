# Coverage: every line of the take-home

Source: `1. Research/take-home.md`. One row per ID (34 rows).
Status: ⬜ not yet covered · 🟨 planned · ✅ done and checked against the live artifact

**Prototype:** https://hunter-tam-monitoring.vercel.app · **One-pager:** [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) · **Skill:** `2. Product/SKILL.md` + `evals/`

| ID | Requirement | Answered in | Status |
|---|---|---|---|
| C1 | Hunter is a personal assistant agent for sellers on a long-running harness | [AE flow](https://hunter-tam-monitoring.vercel.app/ae) (AE as the primary user); product.md §1 Personas; `personas.md` | ✅ |
| C2 | Out-of-the-box sales skills and UX primitives | `SKILL.md` (a new skill on the harness); [AE flow](https://hunter-tam-monitoring.vercel.app/ae) extends meeting prep ("since your last touch") and adds primitives: receipt line, approve, Hold on I know something, promote, Review with AI (v5: one Finder with Hunter-prepared vs your moves, bulk act with auto-approve) | ✅ |
| C3 | Auto-learns the sales motion from calls, emails, CRM | [RevOps build › What Hunter inferred](https://hunter-tam-monitoring.vercel.app/revops) (retro analysis, themes, champions, functions, sales cycle); `SKILL.md` §5 learning; [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) › Adoption (rep- and team-level learning) | ✅ |
| C4 | Built-in 3P vendor access, no contracts, pass-through enrichment invoiced to admin | [RevOps build › Value, then cost](https://hunter-tam-monitoring.vercel.app/revops); [Team & cost](https://hunter-tam-monitoring.vercel.app/leader) (Flex Credits vs ceiling); `SKILL.md` §3; [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) › Vendor partnership (one subscription per org, no Apollo account) | ✅ |
| A1 | 200K accounts watched; every morning sellers know which accounts, why now, what Hunter did | [Overview](https://hunter-tam-monitoring.vercel.app/) → [AE flow](https://hunter-tam-monitoring.vercel.app/ae): one Finder (which accounts), why now with sources, What Hunter did; [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) one-liner | ✅ |
| A2 | Turn one-off, pull-style enrichment into ongoing monitoring | [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) › Vendor partnership (Apollo pull → push); product.md §9; [Team & cost › Vendors](https://hunter-tam-monitoring.vercel.app/leader) | ✅ |
| A3 | Trust, recognize when an account deserves attention, act at the right time, cost efficiently | `SKILL.md` §1 Principles, §4 act gate + timing; receipts on every signal in the [brief](https://hunter-tam-monitoring.vercel.app/ae); [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) › Agent behavior | ✅ |
| A4 | Success = sellers use Hunter over other AI tools, close more revenue | [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) › Adoption (why switch, #1 assumption, test); product.md §10–12 (right to win, metrics: incremental pipeline) | ✅ |
| D1.1 | Setup: who sets it up | [RevOps](https://hunter-tam-monitoring.vercel.app/revops): Riley (RevOps) builds it from "What would you like to build today?"; the sales leader approves the signal set on [/leader](https://hunter-tam-monitoring.vercel.app/leader); reps tune their list | ✅ |
| D1.2 | Setup: what input Hunter needs | [RevOps build › Sources Hunter read](https://hunter-tam-monitoring.vercel.app/revops): CRM (200K accounts, 400 books, 12 won deals), calls, email + calendar, Apollo via the Data Gateway, earnings transcripts, Exa | ✅ |
| D1.3 | Setup: what Hunter infers from sales history | [RevOps build › What came before your wins + playbook panel](https://hunter-tam-monitoring.vercel.app/revops): signals before the 12 wins, themes, champions, functions, sales cycle, tiers | ✅ |
| D1.4 | Setup: what the user can control | [RevOps build › signal toggles, brief feedback, guardrails + spend ceiling](https://hunter-tam-monitoring.vercel.app/revops); rep controls in the [AE flow](https://hunter-tam-monitoring.vercel.app/ae) (views, customize, bulk auto-approve, Teach Hunter) | ✅ |
| D1.5 | Job changes: which customer relationships and role changes matter | [Job changes](https://hunter-tam-monitoring.vercel.app/revops): customer priority, relationship weights, role-change tests, destination rules, Priya example | ✅ |
| D1.6 | Earnings calls: how the user describes what to listen for | [Earnings calls › 1–2](https://hunter-tam-monitoring.vercel.app/revops): themes from won deals, ≥80% eval gate, speaker rule, strength tiers | ✅ |
| D1.7 | Earnings calls: a qualifying transcript passage | [Earnings calls](https://hunter-tam-monitoring.vercel.app/revops): Meridian CFO passage (qualifies) next to the CEO near miss | ✅ |
| D1.8 | Hiring surges: which roles count | [Hiring surges › 1, 3](https://hunter-tam-monitoring.vercel.app/revops): relevant functions + JD need lines | ✅ |
| D1.9 | Hiring surges: what makes the increase meaningful for that account | [Hiring surges › 2](https://hunter-tam-monitoring.vercel.app/revops): fresh, ≥2× own 90-day average, size floor, JD need + baseline chart | ✅ |
| D1.10 | Next morning: what the seller sees (two accounts) | [AE flow](https://hunter-tam-monitoring.vercel.app/ae): Meridian (Hunter prepared · Send intro ask) and Larkspur (Your moves · Promote or keep watching), plus the SDR view | ✅ |
| D1.11 | Next morning: what Hunter has done | [AE flow](https://hunter-tam-monitoring.vercel.app/ae) › account panel › What Hunter did (toggle, with credits) + How Hunter checked; the Done group lists what Hunter dismissed | ✅ |
| D1.12 | Next morning: why the two accounts get different treatment | [AE flow](https://hunter-tam-monitoring.vercel.app/ae) › Larkspur panel › "What would make it act-now" + the Meridian vs Larkspur comparison; Review with AI explains it | ✅ |
| D2.1 | Skill file to prioritize accounts | `SKILL.md` (whole file); linked from the one-pager | ✅ |
| D2.2 | How Hunter decides where to focus | `SKILL.md` §2 Where to focus; one-pager › Agent behavior | ✅ |
| D2.3 | When to spend money on enrichment | `SKILL.md` §3 When to spend; one-pager › Agent behavior | ✅ |
| D2.4 | When to tell the seller to act | `SKILL.md` §4 When to act; one-pager › Agent behavior | ✅ |
| D2.5 | Worked example: vendor report conflicts with CRM history | `SKILL.md` §6 (Priya, 10 steps); [AE › Meridian › What Hunter did › How Hunter checked](https://hunter-tam-monitoring.vercel.app/ae); `evals/cases.json` CF-01; one-pager › Conflicts | ✅ |
| D2.6 | Vendor partnership: monitor all 200K accounts for one signal | [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) › 2 (Apollo hiring push, per org); product.md §9 | ✅ |
| D2.7 | Trace it from setup to action | [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) › 2 Trace line; product.md §9 | ✅ |
| D2.8 | What Hunter and the vendor each build | [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) › 2 Who builds what; product.md §9 table | ✅ |
| D2.9 | What data they exchange, and when | [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) › 2 Data and timing; product.md §9 table | ✅ |
| D2.10 | What to standardize across vendors | [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) › 2 Standardize | ✅ |
| D2.11 | What the vendor charges for | [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) › 2 Pricing; [Team & cost](https://hunter-tam-monitoring.vercel.app/leader) | ✅ |
| D2.12 | Why the vendor offers it through Hunter | [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) › 2 Why Apollo joins | ✅ |
| D2.13 | Adoption: why a sales team moves this workflow to Hunter | [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) › 3 Why switch + Low risk; product.md §10 | ✅ |
| D2.14 | The most important assumption and how to test it with a customer | [One-pager](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) › 3 #1 assumption + The test; product.md §11 | ✅ |

## Gaps found in the coverage pass (now fixed)
- **D1.2:** the Setup screen didn't show *what Navan sells* as an input → added "What you sell" to Connect TAM.
- **Persona clarity:** screens mixed personas → one persona per page (Setup · RevOps, Signals · Manager, Brief · AE, Queue · SDR, Pipeline · CRO). See `3. Design/persona-review.md`.
- **Routes changed in v2:** the three signal screens are now tabs on `/signals`; the SDR view moved to `/sdr`.
- **v3 (four connected flows):** Setup and Signals now live in the RevOps build chat and its app preview (`/revops`; each signal opens its rules in a bottom sheet); the brief is `/ae`, the SDR queue `/sdr`, and the leader view `/leader`. D1.12 (why the accounts differ) is in the Larkspur sheet on `/ae`.
- **v5 (Tyler's feedback):** RevOps is a guided build chat with the daily brief as an artifact on the left; the setup lines (D1.1–D1.4) and signal rules (D1.5–D1.9, opened from "See rules + example") live there. AE, SDR and leader share one Finder (groups as tabs; list, table, board). D1.10–D1.12 are the Meridian and Larkspur rows and panels on `/ae`. Feedback checklist: `3. Design/v5-explorations.md`.
