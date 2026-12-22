# Design: Hunter TAM Monitoring (concept prototype, v7)

> **v7** (see `v7-explorations.md`): the RevOps opening load lists what Hunter checks and cycles through connected vendors; signals are ranked across all wins; the wins table has ✓ chips with hover cards; calibration goes one win at a time; artifacts sit in a drop-down; vendor agreements open in sheets; cost is confirmed before anything runs. AE/SDR: tasks are back in the stats, Slack has its icon, impact shows as High/Medium/Low, contacts appear on cards, and SDRs call from Hunter. Leader: attainment + forecast, 3× coverage RAG, and cost and adoption in the queue.

> **v6** (see `v6-explorations.md`): Claude-style RevOps home with an original Hunter mark; signals derived from 2,340 wins, calibrated on 5-win timelines; data-source sign-up; chat left, artifacts right; per-AE caps. AE and SDR get a feed ranked by estimated attainment, avatars, pre-built assets with a viewer, a cycling sheet (side panel dropped), inline teaching, chat-to-memory, a white toast and drag-to-customize. The leader page leads with the number. Tabs are underlined, not ovals.

> **v5 supersedes parts of v4 below.** The explorations and picks are in `v5-explorations.md`. What changed:
> - **RevOps:** lands on "What would you like to build today?" with four presets. A guided chat makes one decision per turn: sources read → signals → confirm (written to the org) → add to dashboards? → the daily brief opens as an artifact on the left → feedback → publish → guardrails. It's full screen, with no Manage tab.
> - **AE, SDR, leader:** one **Finder** replaces the task queue and top accounts. Groups (and tabs): Hunter prepared · Your moves · Coming next · Done. Views: List · Table · Board. One CTA per row. Bulk act offers auto-approve rules (customer-facing stays locked).
> - **Account detail:** a Notion-style side panel by default, with a full-width bottom sheet one click away. Order: description, links, why-now prose with sources, manager or AE note, next step + draft, activity history, What Hunter did (toggle), Teach Hunter (toggle). Footer: action, Review with AI, Hand off to Maya.
> - **Memory** shows as a "✦ Hunter will remember…" line after actions; the widget is gone. **Connect Slack + Customize** sit top right. Leaders write **manager notes** that AEs see.

> **Concept prototype · mock data · not a shipped Salesforce product.** Navan is the concept seller and is not a Hunter customer. All prospects, people and numbers are fictional. The disclaimer sits in the page footer.

## Approach
- **Four connected flows, one story:** RevOps builds the app → the AE gets the brief → the SDR works the hand-offs → the sales leader sees the pipeline (decision 108). A pill stepper in the frosted top bar links them; steps 2–4 unlock when RevOps publishes. There are no "Next" buttons at the bottom of pages (decision 118).
- **Premium, Apple-like look (decision 117):** system font, big tight headlines with one blue phrase, a #f5f5f7 background, white cards with soft shadows, pill buttons, much less copy.
- **SLDS underneath:** `@salesforce-ux/design-system` is still loaded for icons, badges and toggles. A small custom system in `globals.css` covers the shell, widgets, sheets and chat.
- **Each seller home is a customizable widget grid (decision 112).** Defaults follow summary → task queue → top accounts. Tapping a row opens a **bottom sheet** with the detail (decision 110).

## The four flows
| Flow | Persona | Default widgets | Key interactions |
|---|---|---|---|
| **1 · RevOps builds the app** (`/revops`) | Riley, RevOps | **Build:** chat on the left, live app preview on the right (what you sell, playbook, three signals, daily brief, guardrails, data sent to Apollo). **Manage:** signal health, spend, vendors. | Suggested prompts or free text drive each step; **Publish to West MM** sits inside Hunter's reply. Signal cards open rules and examples in a sheet. |
| **2 · AE gets the brief** (`/ae`) | Jordan, AE | Quota · Today · Hunter remembers · Task queue (5) · Top accounts (5) | Each account has **one action** (Send intro ask, Prep 10:00 ask, Approve follow-up, Prep 14:00 call, Promote) plus **Review with AI**. Sheets: Teach Hunter, Hand off to Maya with a note. |
| **3 · SDR works the hand-offs** (`/sdr`) | Maya, SDR | Today · Notes from Jordan · Hunter remembers · Task queue (up to 5) · Top accounts | Jordan's hand-offs arrive with Jordan's notes, then Maya's own Tier 3–4 tasks. AE-led holds (Meridian, Halcyon) explain why not to touch them. |
| **4 · Leader sees the pipeline** (`/leader`) | Sales leader | Pipeline per AE · Adoption · Cost · Task queue · Top accounts across the team | Approve the signal set, coaching, wave 2, nudge a rep. Optional widgets: pipeline by signal, by team. |

**Optional widgets** in the "+ Add widget" library include Slack digest, What fired overnight, Pipeline by signal and By team.

## Review with AI (decisions 113, 115)
"Dig deeper" became **Review with AI**: a full-screen chat that follows Claude and ChatGPT conventions.
- centered reading column; Hunter's replies are plain text, the user's are soft pills
- replies stream in, leading with "Do first", then the reasons
- source chips under each reply, an action button inside the answer, and suggested follow-ups
- a rounded composer pinned to the bottom

The RevOps build chat uses the same pattern.

## The three things that must be obvious
- **Feedback and memory:** quick chips plus "Hold on, I know something." Saved feedback shows at once in the **Hunter remembers** widget and on the account.
- **AE → SDR hand-off:** **Hand off to Maya** takes a note. The task jumps to the top of Maya's queue and the note shows in Maya's **Notes from Jordan** widget and chat (decision 116). Meridian is locked as AE-led because it's a warm intro.
- **Permissions and guardrails:** RevOps says them in plain language; Hunter turns them into five toggles (customer-facing approval always on, internal work runs on its own, SDRs send on Tier 3–4, no direct CRM edits, reps can't change signal rules) plus a spend ceiling.

## Customize mode
**Customize home** puts widgets into edit mode (a gentle wiggle). Each widget gets ↑ / ↓ / remove, and **+ Add widget** opens the library. The layout is saved per persona.

## Shared state
A React context saved in `localStorage` links the flows: build step and publish, AE tasks done, hand-offs with notes, promotions, SDR touches, the leader's approval, stored feedback, guardrail toggles and widget layouts. **Reset demo** in the footer clears it.

## Accessibility
- Bottom sheets and the chat are `role="dialog"`, labelled, and close with Esc.
- Rows and widget controls are buttons with labels.
- Toggles are real checkbox inputs with labels.
- The toast uses `role="status"`.
