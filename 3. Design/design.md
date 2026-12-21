# Design: Hunter TAM Monitoring (concept prototype, v3)

> **Concept prototype · mock data · not a shipped Salesforce product.** Navan is the concept seller and is not a Hunter customer. All prospects, people and numbers are fictional. The disclaimer sits in the page footer.

## Approach
- **Four connected flows, one story:** RevOps builds the app → the AE gets the brief → the SDR works the hand-offs → the sales leader sees the pipeline (decision 108). A stepper across the top links them; steps 2–4 unlock when RevOps publishes.
- **Hunter's look:** taken from Salesforce's public Hunter page (salesforce.com/sales/ai-sales-agent/outbound). It means a navy greeting with blue figures, an "Ask Hunter" prompt box, rounded white cards on a soft teal gradient, and a "Your winning playbook" knowledge card. Fonts and exact colors are inferred from screenshots.
- **SLDS underneath:** `@salesforce-ux/design-system` supplies buttons, badges, toggles, tables and icons. Custom CSS covers only the Hunter shell, rows and the bottom sheet.
- **Less text:** every seller flow has three blocks, **summary → task queue → top accounts**. Each row is one line, and tapping it opens a **bottom sheet** with the detail (decision 110).

## The four flows
| Flow | Persona | What's on it | Key interactions |
|---|---|---|---|
| **1 · RevOps builds the app** (`/revops`) | Riley, RevOps | **Build:** a chat with Hunter on the left and a live app preview on the right (what you sell, winning playbook, three signals, daily brief, permissions and guardrails, data sent to Apollo). **Manage:** signal health, spend and vendors. | Suggested prompts or free text run each build step. Signal cards open their rules and examples in a sheet. Permission toggles. **Publish to West MM.** |
| **2 · AE gets the brief** (`/ae`) | Jordan, AE | Summary (46% to quota, tasks, accounts) → task queue (approve the intro ask, two meeting preps) → top accounts (Meridian, Halcyon, Corvid, plus Larkspur on watch) | Sheets: draft + **Send**, talking points, receipts, How we checked, toward quota, what Hunter did. **Teach Hunter** chips + **Hunter remembers** card. **Hand to Maya (SDR).** **Promote** Larkspur, and "Why Meridian gets action and Larkspur waits." |
| **3 · SDR works the hand-offs** (`/sdr`) | Maya, SDR | Summary → task queue (Jordan's hand-offs tagged "From Jordan", then Tier 3–4 signals) → top accounts (AE-led holds) | Sheets: why now, draft, **Approve and send**. Holds explain why not to touch the account. |
| **4 · Leader sees the pipeline** (`/leader`) | Sales leader | Summary (+16% pipeline per AE vs not-yet teams, target +20%) → task queue (approve the signal set, coaching, the wave 2 decision, today on Jordan's book) → top accounts across reps | **Approve for team**; signal performance; team rollup; a live summary of the AE and SDR actions and the stored feedback |

## The three things that must be obvious
- **Feedback and memory:** one-tap **👍 Useful · Not now · Wrong person**, plus a "Hold on, I know something" field. The saved feedback shows at once in a purple **🧠 Hunter remembers** card on the account, and as a "remembered" tag on its row.
- **AE → SDR hand-off:** **Hand to Maya (SDR)** on the account sheet turns into "With Maya ✓", and the task appears at the top of Maya's queue. Meridian is locked as AE-led because it's a warm intro.
- **Permissions and guardrails:** RevOps says it in plain language in the chat. Hunter turns that into toggles: customer-facing approval (always on), internal work runs on its own, SDRs send on Tier 3–4, no direct CRM edits, reps can't change signal rules. A spend ceiling row opens the per-tier credit caps.

## Shared state
A React context, saved in `localStorage`, links the flows:
- RevOps' build step and publish
- AE tasks done, hand-offs, promotions
- SDR touches
- the leader's approval
- stored feedback
- the guardrail toggles

**Reset demo** in the footer clears it.

## Accessibility
- The bottom sheets are `role="dialog"`, labelled by their title, and close with Esc.
- Rows are buttons.
- Toggles are real checkbox inputs with labels.
- The toast uses `role="status"`.
