# Tech: concept prototype

| Choice | Detail | Why |
|---|---|---|
| **Framework** | Next.js 16 (App Router) + TypeScript, `npm` | The CLAUDE.md standard; static export works on Vercel |
| **Styling** | `@salesforce-ux/design-system` 2.x (SLDS CSS + icon sprites), imported once in the root layout | Real Lightning look with no component library to build |
| **Components** | Thin React wrappers over SLDS blueprints (Card, Badge, Tile, Path, DataTable, Toast, Modal, ExpandableSection) in `src/components/slds/` | Reuse across 6 screens; markup follows the SLDS docs |
| **Data** | Typed fixtures in `src/data/` (`types.ts`, `org.ts`, `signals.ts`, `brief.ts`, `team.ts`) | Mock data only, no backend (CLAUDE.md) |
| **State** | React `useState` per page (approvals sent, holds, promote, AE ↔ SDR switch) | Interactions are client-side only; nothing persists |
| **Routing** | `/setup`, `/signals/job-changes`, `/signals/earnings`, `/signals/hiring`, `/brief`, `/team` | One URL per screen, so the one-pager can link straight to each |
| **Charts** | Inline SVG bars (the hiring baseline) | No chart library for one small chart |
| **Quality** | `npm run lint` + `npm run build` before every deploy; a browser check of each screen | Verify before done |
| **Deploy** | `npx vercel --prod` from `4. Prototype/` | Tyler's Vercel CLI is logged in |

**Out:** auth, a database, live vendor or Salesforce APIs, analytics.
