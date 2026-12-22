# v5 explorations: three versions per section, and the pick

Lens: a designer with a high bar for craft, working on B2B SaaS. Reps live in this view every morning, so it should be calm, dense enough to decide from, and never make them hunt. Each pick ties back to a pain point from `product.md` and the personas. These are my recommendations; Tyler decides (see `2. Product/decisions.md` 119–133).

## RevOps

### 1. Landing
| Version | Idea | Verdict |
|---|---|---|
| A | A blank chat with a greeting | Empty-canvas anxiety. RevOps doesn't know what Hunter can build. |
| B | A dashboard of existing apps with a "New" button | Assumes they've built things before. It's day one. |
| **C ✓** | **"What would you like to build today?"** with one composer and four preset cards: Build TAM monitoring · Update daily brief for sellers · Conduct quarterly planning · Build a report for leadership | Familiar from Claude and ChatGPT, and the presets teach scope. Only TAM monitoring is wired in the demo. |

### 2. Guided signal setup
| Version | Idea | Verdict |
|---|---|---|
| A | A form wizard with steps 1–5 | Feels like admin setup, and it was the v2 complaint. |
| B | Free chat only | Too open. RevOps can't tell what's left. |
| **C ✓** | **Chat with one decision per turn.** Hunter shows what it read and connected, proposes signals ranked by how often they came before wins, then asks one question at a time: confirm signals → add to dashboards? → feedback → publish → guardrails. | Guided like a wizard, but it reads like a conversation. Each turn ends in one clear button. |

### 3. Which integrations decide the signals
| Version | Idea | Verdict |
|---|---|---|
| A | Logos in a row | Pretty, but it doesn't say why each one matters. |
| B | A settings table of connections | Too much, and buried. |
| **C ✓** | **A "Sources Hunter read" card inside the first answer.** Each source shows a status dot and what it contributed (CRM: 12 won deals · Calls: 1.4k · Email + calendar: 10.8k · Apollo via the Data Gateway: job changes, postings, contacts · Earnings transcripts · Exa: verification). Then the findings (4 of 12 wins had a champion move first…). | Shows evidence before Hunter asks for a decision. |

### 4. Confirm signals and write them to the org
| Version | Idea | Verdict |
|---|---|---|
| A | A toast that says "Saved" | No trust. Where did it go? |
| B | A redirect to a Setup page | Breaks the flow. |
| **C ✓** | **Signal cards with toggles and "See rules", then a receipt** of what Hunter created in Salesforce: 3 signal definitions, the Apollo hiring-push subscription (one per org), the earnings-calendar watch, and the champion list. | RevOps sees the change land in their system without leaving the chat. |

### 5. Daily brief as an artifact
| Version | Idea | Verdict |
|---|---|---|
| A | A modal preview | Covers the chat, so feedback means closing and reopening it. |
| B | Inline in the chat | Scrolls away. |
| **C ✓** | **The artifact pane opens on the left, the chat moves right** (as Tyler asked), with a version tag (v1 → v2) and an AE/SDR switch. Feedback chips change the artifact live, then **Publish**. | Same mental model as a Claude artifact. You can see what you're shaping. |

### 6. Permissions and guardrails
| Version | Idea | Verdict |
|---|---|---|
| A | A separate settings tab | Hidden, and it was the old "Manage" tab. |
| B | A prose policy | Not enforceable at a glance. |
| **C ✓** | **The last turn turns plain language into toggles + a spend ceiling + "Data sent to Apollo"**, then Save. Customer-facing approval is locked on. | Guardrails come last, before the first brief runs at 7:30. |

**Layout:** the page is full screen below the top bar. The Manage tab and the top buttons are gone.

## AE (the same system for SDR and the sales leader)

### 7. One Finder view
| Version | Idea | Verdict |
|---|---|---|
| A | A task queue and top accounts as two lists (v4) | Same accounts twice. Tyler: "Task queue and top accounts are the same thing." |
| B | One mixed list sorted by time | Agent and human work blur together, which is the confusion customers name. |
| **C ✓** | **One list, grouped by who acts:** *Hunter prepared: needs your approval* → *Your moves* → *Coming next* → *Done*. Every row is an account with one CTA. | Separate, but one consistent flow, top to bottom. Customers say switching between agent and human tasks is confusing; the grouping makes it obvious. |

### 8. What a row shows
| Version | Idea | Verdict |
|---|---|---|
| A | Account name only | Can't decide without opening it. |
| B | The full card inline | A wall of text again. |
| **C ✓** | **Who (H or You) · account + next step · one-line why now · signal chips · value · time · one CTA.** | Enough to act from the list, and Tyler asked that the Finder carry enough to ask. |

### 9. Detail container
| Version | Idea | Verdict |
|---|---|---|
| A | A modal | Loses the list. |
| B | A full-width bottom sheet up to the top quartile | Great on a phone or laptop, but it covers the list on desktop. |
| **C ✓ (default)** | **A Notion-style side peek** on the right. The list stays visible, so you can triage row after row. | **My pick for desktop.** Both are built: a Side/Sheet switch in the panel header lets you compare. |

### 10. Detail content (order)
| Version | Idea | Verdict |
|---|---|---|
| A | Signals list first (v4) | Hard to parse. Tyler said so. |
| B | Tabs (Overview / Activity / Hunter) | Hides the activity history, which is critical. |
| **C ✓** | **Company description → Website + LinkedIn → Why now as prose with numbered sources → Manager note (and AE note for SDRs) → Next step with the draft → Activity history → What Hunter did (toggle) → Teach Hunter (toggle).** Footer: primary action + Review with AI, plus a tertiary *Hand off to Maya*. | Reads top to bottom like a briefing. The AE-led block is gone. |

### 11. Memory
| Version | Idea | Verdict |
|---|---|---|
| A | A "Hunter remembers" widget (v4) | Too direct. Tyler said so. |
| B | A memory settings page | Nobody visits it. |
| **C ✓** | **Show memory as a side effect of use.** After an approve, edit, hand-off or dismiss, a quiet toast line reads "✦ Hunter will remember: you prefer a warm intro on Tier 1". Review with AI opens with what it learned from you, and Teach Hunter sits under a toggle. | Shows that Hunter learns on the rep's behalf, without asking the rep to manage memory. |

### 12. Bulk act
| Version | Idea | Verdict |
|---|---|---|
| A | No bulk | Slow for 6+ items. |
| B | Bulk with no follow-up | A missed chance to save work tomorrow. |
| **C ✓** | **Checkboxes, plus select-all per group and overall. A floating bar says "Act on N".** Confirming asks: "Approve these, and auto-approve next time?" with specific permissions. Anything customer-facing shows as locked by RevOps. | Turns a bulk click into a standing permission, inside RevOps' guardrails. |

### 13. Views
| Version | Idea | Verdict |
|---|---|---|
| A | List only | Leaders and power users want a status view. |
| B | Kanban only | Hides the why now. |
| **C ✓** | **List · Table · Board switch.** The board has four columns: Needs approval · Your moves · Coming next · Done. The table is sortable-looking and shows owner and status. | Answers "what's done, what needs approval, what's next" at a glance. |

### 14. Header controls
| Version | Idea | Verdict |
|---|---|---|
| A | Buttons inside the widgets | Scattered. |
| B | A settings menu | Hidden. |
| **C ✓** | **Top right of the page: Connect Slack · Customize.** The greeting sits on the left. | Where people look for page-level controls. |

### 15. Volume
SDRs get 9+ accounts a day: Jordan's hand-offs first, then Tier 3–4 by strength (Tyler: more than 3 a day). AEs get 7 accounts today, plus 2 that Hunter dismissed in Done.

## Feedback checklist
| # | Feedback | Where it's answered |
|---|---|---|
| R1 | Land on "What would you like to build today?" | `/revops` landing |
| R2 | Presets: TAM monitoring · daily brief · quarterly planning · leadership report | Landing preset cards |
| R3 | Select set up signals for my TAM | "Build TAM monitoring" starts the flow ("Set up signals for my TAM") |
| R4 | Guided flow for signal-based outbound | One decision per turn, steps 1–7 |
| R5 | Show the integrations that decide which signals matter | "Sources Hunter read" card |
| R6 | Confirm signals → updates their system | Confirm → "Created in Salesforce" receipt |
| R7 | Agent asks to add it to seller dashboards | Turn 3 question + Yes / Not yet |
| R8 | Daily brief artifact on the left, like Claude | Artifact pane, v1 → v2 |
| R9 | Feedback, then publish | Feedback chips or free text → Publish to West MM |
| R10 | Permissions and guardrails | Last turn: toggles + spend ceiling + data to Apollo |
| R11 | Drop Manage and the top buttons; full screen below the top bar | `.page-full`, no segment toggle |
| A1 | One Finder view, Hunter vs your actions kept separate in one flow | Groups: Hunter prepared · Your moves · Coming next · Done |
| A2 | Memory shown through use, not a widget | Memory toasts, Review with AI opener, Teach under a toggle |
| A3 | Tasks Hunter completed + activity history per account | "What Hunter did" toggle + Activity section |
| A4 | Bottom sheet (top quartile) vs Notion side panel | Both built; Side is the default; switch in the panel header |
| A5 | Company description · website · LinkedIn · why-now prose with sources · action · Hunter did (toggle) · Teach (toggle) · CTAs Review with AI + action · no AE-led block | Detail panel, in that order |
| A6 | One CTA per row; enough info to act | Row anatomy |
| A7 | Select all and act → offer auto-approve permissions | Bulk bar → auto-approve dialog |
| A8 | Task queue and top accounts are the same | Merged into one Finder |
| A9 | Table and kanban views | List · Table · Board |
| A10 | Connect Slack + Customize at the top right | Page header, right |
| A11 | Tertiary CTA to hand off to the SDR | "Hand off to Maya" link in the panel footer |
| A12 | Sales manager notes | Manager note on the account. Leaders write them on `/leader`, and they show up for the AE. |
| S1 | SDR gets the same treatment | `/sdr` uses the same Finder and panel |
| S2 | More than 3 accounts a day | 9+ SDR accounts (7 actionable + 2 held), plus hand-offs |
| S3 | AE notes on SDR accounts | "Note from Jordan" on every hand-off, plus Selden pre-seeded |
| L1 | Same for the sales leader (read the third "AE" as Leader) | `/leader` uses the same Finder, panel, views and bulk |
