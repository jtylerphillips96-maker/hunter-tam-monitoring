# Structure: flows, components, data (v7)

> **v7:** `brand.tsx` adds `VendorMark` and `SlackGlyph`; `finder.tsx` adds `Impact` and `CallSheet`; `data/wins.ts` holds 6-month wins with per-signal evidence, connected and new sources with terms, the cost estimate and suggested signals. State key `hunter-tam-story-v8` (RevOps steps 0–9).

> **v6:** `components/brand.tsx` (`HunterMark`, `Avatar`); `data/wins.ts` (closed-won analysis, calibration rounds, data sources, recent artifacts); `Acct` gains `attain`, `contact`, `asset`, `pilot`, `autoType`. `finder.tsx` adds the feed view, `AutoAsk`, `AssetViewer`, the cycling `Peek` sheet and inline teaching. State adds `calRound`, `calNotes`, `aeCap` and two guardrails (key `hunter-tam-story-v7`).

> **v5:** `components/finder.tsx` adds `PageTop` (Connect Slack + Customize), `Finder` (group tabs; list, table, board; bulk bar), `BulkDialog` (auto-approve rules), `Peek` (side panel or bottom sheet), `Prose` (why now with numbered sources), `AccountBody`, `HandOffLink` and `acctAnswer` (Review with AI answers). `data/accounts.ts` holds one `Acct` model: 9 AE accounts, 10 SDR accounts plus Jordan's hand-offs, and leader accounts. New state: `managerNotes`, `leaderDone`, `slack`, `peek`, `views`, `autoApprove`, `briefFeedback` (key `hunter-tam-story-v6`). `WidgetHome` is now a stat strip whose Customize mode is driven from the page header. The sections below describe v4 where they differ.

## Routes
| # | Route | Flow | Answers |
|---|---|---|---|
| 0 | `/` | "Watch the whole TAM. Act on what changed." plus the four flow cards | A1 |
| 1 | `/revops` | **RevOps builds the app** (Build chat + live preview; Manage tab) | D1.1–D1.9, C3, C4, A2 |
| 2 | `/ae` | **AE gets the brief** (widget home: 5 tasks, 5 accounts, Review with AI) | D1.10–D1.12, A1, A3 |
| 3 | `/sdr` | **SDR works the hand-offs** (widget home with Notes from Jordan) | D1.10 (SDR version), A1 |
| 4 | `/leader` | **Leader sees the pipeline** (widget home) | A4, D2.14 (metrics view) |

**Where each D1 line lives:**
- **D1.1–D1.4 (setup):** the RevOps chat and preview cards: who sets it up, what you sell, the playbook (what Hunter inferred), the guardrails and cost.
- **D1.5–D1.9 (signals):** the signal cards in the preview, each opening its rules in a sheet. The Meridian CFO passage and the near miss are in the Earnings sheet.
- **D1.10–D1.12 (next morning):** the AE flow. Meridian is acted on; Larkspur is kept watching with a **Promote** action, and Review with AI explains why.

## Components (`src/components/`)
| Component | Role |
|---|---|
| `AppShell` | Frosted top bar, the four-step pill stepper, the concept footer + Reset demo, `StoryProvider` |
| `ui.tsx` | `BottomSheet`, `Row`, `Toast` / `useToast`, `WidgetHome` (widget grid + Customize mode), `ReviewChat` (streaming Claude-style chat with cites, actions and follow-ups) |
| `slds.tsx` | SLDS wrappers: `Icon`, `Badge`, `StrengthBadge`, `TierBadge`, `ReceiptLine`, `Modal` and others |
| `signals/JobChanges`, `Earnings`, `Hiring` | Signal rules and examples, shown in the RevOps sheets |

## Widgets per persona
| Persona | Defaults | Also in the library |
|---|---|---|
| AE | quota, today, memory, tasks, accounts | slack, signals |
| SDR | summary, notes, memory, tasks, accounts | none |
| Leader | lift, adoption, cost, tasks, accounts | signals, teams |

## State (`src/state/story.tsx`)
`StoryState` holds:
- `buildStep`, `published`
- `aeDone`, `handoffs`, `promoted`, `sdrDone`
- `signalsApproved`
- `memories` (account, kind, text)
- `guardrails` (the five toggles)
- `layouts` (widget order per persona)
- `notes` (AE hand-off notes per account)

Updates are functional so chained actions don't overwrite each other. State is saved to `localStorage` (`hunter-tam-story-v5`).

## Data (`src/data/`)
| File | Holds |
|---|---|
| `types.ts` | The shared types, including `FocusAccount.quotaImpact` |
| `org.ts` | Navan: tiers, retro analysis, inferred themes, guardrails, caps, estimate |
| `signals.ts` | The three signal definitions + examples |
| `brief.ts` | Jordan's five focus accounts (incl. Northgate Supply), the SDR tasks (incl. Ellison Labs), the Meridian vs Larkspur comparison |
| `team.ts` | Team rollup, results by signal, cost stack |
