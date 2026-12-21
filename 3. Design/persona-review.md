# Persona review of the prototype (v1 → v2)

Each persona reviewed the live v1 prototype. All feedback is grounded in `2. Product/personas.md` (Tyler's judgment), `1. Research/hunter-today.md` and the decisions log. This is a role-play review, not user research.

**Tyler's direction:** v1 is hard to parse because it has too many sections; each page should belong to one persona.

## The change in one line
**One persona per page.** Setup → **RevOps** · Signals → **Sales manager** · Morning brief → **AE** · SDR queue → **SDR** (new page) · Team → **CRO**.

| Persona | v1 feedback (evidence) | v2 change |
|---|---|---|
| **AE · Jordan** | "Six cards before I know what to do." The AE reads between calls and wants *what to work today* (personas.md: "Nothing says which account to work today"; decision 43, action first). The A-vs-B table sits next to the brief and reads like a spec. Quota is a card, not a glance. | **One list of moves** (approvals and meeting asks merged, in time order). Accounts are **collapsed rows**: one line each, expanded on click; Meridian opens by default. Quota moves into the header. Larkspur is one line with **"Why not today?"**, which opens the A-vs-B comparison. The SDR toggle moves to its own page. |
| **SDR · Maya** | "My view is hidden behind a toggle on the AE's page." SDRs need *what's mine vs what's the AE's* and to avoid double touches (personas.md: "No view of what's been tried… prospects get double-touched"; "Tasks sorted by due date, not by account"). | **Own page (`/sdr`)** with two groups: **Yours to work** (with a draft and an approve button) and **Hold: AE-led or AE meeting today** (with the reason). |
| **RevOps · Riley** | "You never asked what we sell." Setup infers a lot but doesn't show the seller's product as an input (coverage gap D1.2). RevOps needs to roll out setup across the team and see cost before turning it on (personas.md: "Can't roll out setup across a team"; decision 21). | Connect TAM adds **"What you sell"** (Navan: travel + expense, with won-deal reasons) as the first input. The four steps stay, now framed as one rollout for 400 books. |
| **Sales manager · Morgan** | "Three separate signal pages, all for me, and nowhere to approve them." Managers approve the team signal set (decision 17) and want "same signals for everyone, set once" (personas.md). | **One Signals page with three tabs** (Job changes · Earnings calls · Hiring surges). Each tab: *what counts* → *example* → **Approve for team**. Rules are shown first; the long tables are shortened. |
| **CRO · buyer** | "Lead with the number I'm buying on." The CRO buys on incremental pipeline (decisions 4, 79); v1 leads with ops metrics. | **Team page leads with incremental pipeline** (on-teams vs wave 2 per AE), then pipeline by signal, then adoption and cost as one row. |

## What didn't change
- Every take-home line keeps a home (see `2. Product/coverage.md`); D1.12 now sits behind "Why not today?" on the brief.
- Mock data, the concept banner, receipts on every signal, and customer-facing actions needing approval.
