# Role reviews: designer, engineer, researcher (role-play)

> Three agents role-played a Hunter product designer, engineer and UX researcher at Salesforce, reviewing the v2 prototype and repo. **These are role-plays built only on this project's public context, not real Salesforce views.** Plus a restyle to match Hunter's public UI (salesforce.com/sales/ai-sales-agent/outbound).

## Applied
| From | Finding | Change |
|---|---|---|
| Designer | Unlabelled "Strong · Strong · Strong" badges | Badges name the signal ("Job change · Strong") |
| Designer | Four equal-weight action buttons | One visible action ("Hold on, I know something"); the rest in a **More** menu, incl. Dig deeper |
| Designer | Three bands of chrome before the first move | Persona bar is one caption; the greeting *is* the header |
| Designer | Signals: cards before the point | "In short" summary leads each tab; tabs wired to panels |
| Designer | Static On/Off badges look like controls | Disabled SLDS toggles, "Set by RevOps" |
| Designer | Accessibility | Keyboard Path, tab/panel ARIA, modal label, labelled textarea, banner `role=status`, icons + assistive text instead of emoji |
| Engineer | Credit math didn't add up | Team page shows a cost stack per line (events, verify, act) with formulas; $/AE and $/account surfaced computed from it; setup estimate rescaled |
| Engineer | Retro window too short for its claims | Replay limited to opps created Oct 29–Dec 18 (12 wins); notes "ask for 90 days + one sales cycle" |
| Engineer | Mock data broke rules | Halcyon postings within 30 days; day counts fixed (day 22, day 12); finance-close theme marked below the 80% gate; Team headline shows +16% **vs +20% target** |
| Engineer | Corvid before ~day 14 | `SKILL.md`: a booked meeting may use the signal before day 14 (not outreach) |
| Engineer | Data residency and privacy | Setup: **Data sent to Apollo** panel (fields, region, retention, deletion, DPA) |
| Researcher | Receipts can't be opened | "view" opens the source; Confirmed/Unconfirmed defined on hover |
| Researcher | Can't edit the draft; actions feel done behind the AE's back | **Edit** on every draft; "Done for you" with **Undo** |
| Researcher | Quota framing barely shown | Each account shows **Toward quota**; brief opens with "You're 46% to quota" |
| Hunter look | Match the public UI | Navy greeting with blue figures, "Ask Hunter" prompt box, "Your path to quota" task cards with chips, rounded cards on a soft teal gradient, a **Your winning playbook** knowledge card in setup |

## Needs Tyler's decision (not applied)
1. **Engineer:** backfill through Bulk API into Signal records, with Platform Events only for live deltas, upserted on the event ID; bulk-file watchlist sync. *Changes decision 89's flow.*
2. **Researcher:** let AEs override tiers or pull a Tier 3–4 account into focus. *Changes decisions 20 and 68.*
3. **Researcher:** hide credits from AEs. *Changes decision 55.*
4. **Researcher:** strengthen the #1 test: 20+ AEs (5+ outside the pilot), a 2-week brief on their real accounts, then the survey, plus "already knew" rate and per-card acted/dismissed. *Changes decision 103.*
