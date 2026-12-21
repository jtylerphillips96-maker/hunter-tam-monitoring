# Tasks: build order

| # | Task | Done when |
|---|---|---|
| 1 | **Scaffold:** Next.js 16 + TS in `4. Prototype/`, install SLDS, copy the SLDS CSS and icons into `public/`, set up `AppShell` (header, tabs, concept banner) | `npm run dev` shows the shell with the banner |
| 2 | **Fixtures + SLDS wrappers:** `types.ts`, `org.ts`, `signals.ts`, `brief.ts`, `team.ts`; Card, Badge, Pill, Tile, DataTable, Path, Toast, Modal, Expandable, ProgressBar | Types compile; wrappers render |
| 3 | **Morning brief** (`/brief`): meetings, approve, focus today (Meridian, Halcyon, Corvid), keep watching (Larkspur), path to quota, A vs B card, How we checked, Hold on modal, Promote, AE ↔ SDR switch | Every interaction works in the browser |
| 4 | **Setup** (`/setup`): 4-step Path, retro analysis, guardrails split, value then cost | All 4 steps click through |
| 5 | **Signal screens** (`/signals/*`): job changes, earnings (passage vs near miss), hiring (baseline chart, JD lines) | Each shows its meaningful-match definition + example |
| 6 | **Team & cost** (`/team`) + **Overview** (`/`) | Rollup, cost vs bar, tour links |
| 7 | **Check + deploy:** lint, build, a browser check of every route, `npx vercel --prod`; record the URL in `product.md`, `coverage.md`, README | Live URL loads every screen |

**Order rationale:** the brief first, because it's the take-home's core moment (D1.10–D1.12) and carries the most interaction risk. Setup and signals reuse its components.
