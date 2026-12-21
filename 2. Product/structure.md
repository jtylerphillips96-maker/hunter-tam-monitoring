# Structure: screens and components

## Screen map
| # | Route | Screen | Answers | What's on it |
|---|---|---|---|---|
| 0 | `/` | **Overview** | A1 | One-liner, a 30-second tour, links to every screen |
| 1 | `/setup` | **Setup** (RevOps) | D1.1–D1.4, C3, C4 | Path: ① **Connect TAM** (200K accounts, books, tiers T1–T4, Apollo subscription, admin credential) → ② **What Hunter inferred** (retro analysis: signals before the last 20 wins; themes; champions; relevant functions; sales cycle) → ③ **Guardrails** (RevOps vs AE controls, approvals, Flex Credit caps, org ceiling) → ④ **Value, then cost** (value preview, monthly estimate, Turn on) |
| 2 | `/signals/job-changes` | **Signal: job changes** | D1.5 | Which customers count (priority order) · relationship weights · role change (function, days 0–90, seniority low) · destination rules · timing · **Priya example** (Strong) |
| 3 | `/signals/earnings` | **Signal: earnings calls** | D1.6, D1.7 | Navan themes + eval gate badge · speaker rule · public-only note · **Meridian CFO passage (qualifies)** next to **CEO near miss (doesn't)** · strength tiers |
| 4 | `/signals/hiring` | **Signal: hiring surges** | D1.8, D1.9 | Relevant functions · freshness · 2× 90-day baseline + size floor · JD need evidence (✅/❌ lines) · Meridian baseline chart · Strong vs Medium |
| 5 | `/brief` | **Morning brief** (seller) | D1.10–D1.12, A1, A3 | AE ↔ SDR switch · header counts · Today's meetings · Approve · **Focus today: Meridian (Account A)** + Halcyon + Corvid · **Keep watching: Larkspur (Account B)** · Path to quota · **Why A vs B** comparison card |
| 6 | `/team` | **Team & cost** | C4, A2, D2.11 | Team rollup (fired, acted on, ignored, pipeline) · credits vs ceiling · cost per AE vs $11 bar · vendor status (Apollo push) |

## Components (`src/components/`)
| Component | Used on |
|---|---|
| `AppShell` (global header, app tabs, concept banner) | All |
| `slds/Card`, `Badge`, `Pill`, `Tile`, `DataTable`, `Path`, `Toast`, `Modal`, `Expandable`, `ProgressBar` | All |
| `StrengthBadge` (Strong / Medium / Weak) | 2–5 |
| `ReceiptLine` (source · date · description · Confirmed) | 2–5 |
| `TranscriptPassage` (highlighted spans) | 3 |
| `BaselineChart` (inline SVG) | 4 |
| `AccountFocusCard` (why now, Hunter did, account plan, action menu) | 5 |
| `WatchRow` (signal, what would make it act-now, Promote) | 5 |
| `HowWeChecked` (5 conflict steps) | 5 |
| `MeetingBlock`, `ApproveList`, `QuotaPath` | 5 |

## Data (`src/data/`)
`types.ts` (Account, Signal, Receipt, Strength, Tier, Approval, Meeting, Persona) · `org.ts` (Navan, books, tiers, guardrails, caps, retro analysis) · `signals.ts` (the three signal definitions + examples) · `brief.ts` (Jordan's AE brief + SDR brief) · `team.ts` (rollup + cost)
