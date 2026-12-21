# Structure: flows, components, data (v3)

## Routes
| # | Route | Flow | Answers |
|---|---|---|---|
| 0 | `/` | Overview of the four flows, with "Start: build the app" | A1 |
| 1 | `/revops` | **RevOps builds the app** (Build chat + live preview; Manage tab) | D1.1–D1.9, C3, C4, A2 |
| 2 | `/ae` | **AE gets the brief** (summary → tasks → top accounts, bottom sheets) | D1.10–D1.12, A1, A3 |
| 3 | `/sdr` | **SDR works the hand-offs** | D1.10 (SDR version), A1 |
| 4 | `/leader` | **Leader sees the pipeline** | A4, D2.14 (metrics view) |

**Where each D1 line lives:**
- **D1.1–D1.4 (setup):** the RevOps chat and preview cards: who sets it up, what you sell, the playbook (what Hunter inferred), the permission toggles and cost.
- **D1.5–D1.9 (signals):** the signal cards in the preview, each opening its rules in a sheet. The Meridian CFO passage and the near miss are in the Earnings sheet.
- **D1.10–D1.12 (next morning):** the AE flow. Meridian is acted on; Larkspur is kept watching, with "Why Meridian gets action and Larkspur waits."

## Components (`src/components/`)
| Component | Role |
|---|---|
| `AppShell` | Top bar, the four-step flow stepper, the concept footer + Reset demo, `StoryProvider` |
| `ui.tsx` | `BottomSheet`, `Block`, `Row`, `NextFlow`, `Toast` |
| `slds.tsx` | SLDS wrappers: `Icon`, `Badge`, `StrengthBadge` (labelled), `TierBadge`, `ReceiptLine`, `Card`, `Pill`, `ProgressBar` |
| `signals/JobChanges`, `Earnings`, `Hiring` | Signal rules and examples, shown in the RevOps sheets |

## State (`src/state/story.tsx`)
`StoryState` holds:
- `buildStep`, `published`
- `aeDone`, `handoffs`, `promoted`, `sdrDone`
- `signalsApproved`
- `memories` (account, kind, text)
- `guardrails` (the five toggles)

Updates are functional so chained actions don't overwrite each other, and the state is saved to `localStorage` (`hunter-tam-story-v4`).

## Data (`src/data/`)
| File | Holds |
|---|---|
| `types.ts` | The shared types |
| `org.ts` | Navan: tiers, retro analysis, inferred themes, guardrails, caps, estimate |
| `signals.ts` | The three signal definitions + examples |
| `brief.ts` | Jordan's brief, the SDR tasks, the Meridian vs Larkspur comparison |
| `team.ts` | Team rollup, results by signal, cost stack |
