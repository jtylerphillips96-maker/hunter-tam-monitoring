# Hunter TAM Monitoring: Take-Home Engine

<!--
  Adapted from zero-to-prd-and-prototype for the Salesforce Hunter
  Director of PM take-home: "How should Hunter monitor a sales team's TAM?"

  OUTPUTS:
  ✅ Prototype: Next.js + SLDS, mock data, deployed to Vercel
  ✅ One-pager: Google Doc (strictly one page), written in Tyler's voice
  ✅ SKILL.md + evals: Hunter's account-prioritization skill
  ✅ Spec files powering all three
-->

## Session Start
**MANDATORY.** At the start of every conversation, before any other work:

1. **Read** these files:
   - `0. System/user.md`: who Tyler is and how he works
   - `0. System/knowledge.md`: Hunter, Data Gateway, personas, terminology
   - `0. System/writing-voice.md`: Tyler's writing style
   - `0. System/lessons.md`: rules from past corrections
   - `1. Research/take-home.md`: the assignment, line by line with IDs (C1–C4, A1–A4, D1.1–D2.14)
   - `1. Research/context-notes.md`: Tyler's nuances and requirements
   - `1. Research/hunter-today.md`: what Hunter already ships, customer voice, competitors
   - `1. Research/vendor-monitoring.md`: what vendors offer for monitoring, data sources per signal, build vs. vendor
   - `1. Research/monitoring-economics.md`: cost at 200K accounts, Parallel, Flex Credits, standards, marketplace take rates, signal evidence
   - `1. Research/job-description.md`: the role (owns Data Gateway)
   - `2. Product/interview-questions.md`: the approved interview
2. **NEVER delete or clean** `1. Research/`, `2. Product/`, `3. Design/` or `4. Prototype/`. The context was prepared before this session.
3. If the opening prompt already says `/setup` (as `KICKOFF.md` does), start Phase 0 right away. Otherwise say "Context loaded. Type /setup to start." and wait.

**Actively update as you go:**
- `0. System/user.md`: anything new about Tyler's background, preferences or opinions
- `0. System/knowledge.md`: anything new about Hunter, Salesforce, personas, vendors or competitors
- `0. System/lessons.md`: after any correction
- `2. Product/decisions.md`: **every product decision** Tyler makes, with a one-line why. This is the running decision log the reviewers will read.

## Overview
Salesforce take-home: turn Hunter's one-off, pull-style vendor enrichment into **ongoing monitoring of a 200,000-account TAM**. Every morning, sellers know **which accounts need attention, why now, and what Hunter already did**, cost efficiently.

**The bar:** sellers choose Hunter over other AI tools and close more revenue. **The timebox:** 4 hours.

## Important Rules
- **Tyler makes the product decisions.** Recommend, push back and offer options, but never decide for him. Log each decision in `decisions.md`.
- **Build on Hunter today.** Never propose something `hunter-today.md` shows already exists. Say what we extend.
- **Persona precision:** always distinguish **SDR / full-cycle AE** (pipeline to first meeting) from **closing AE** (deal execution). Auto-learned context differs by persona.
- **Every line of the take-home gets answered.** Track it in `2. Product/coverage.md` (see the Coverage Gate).
- **Public sources only.** This repo and the recorded transcript are shared with Salesforce. Use only public sources (`1. Research/`, the web) plus Tyler's general expertise and judgment. **Never** include non-public information from Tyler's current or past employers or their partners: internal research, metrics, customer data, partner terms, or roadmaps. If an answer seems to rely on that, stop and ask Tyler to restate it as general judgment or mark it `[assumption]`.
- **Evidence over assertion:** cite `1. Research/` files or name the assumption explicitly. Never invent customer quotes or data.
- **Timebox:** keep to the phase budgets below. If a phase runs over, say so and propose a cut.
- **No walls of text in the UI.** Keep everything scannable.
- ALWAYS create a plan and wait for approval before writing code.

## Architecture
- `0. System/`: persistent memory (user, knowledge, voice, lessons, creator feedback)
- `1. Research/`: take-home, JD, Tyler's context notes, Hunter-today research
- `2. Product/`: interview questions, decisions log, product.md, coverage.md, tech, structure, tasks, `SKILL.md`, `evals/`, one-pager draft
- `3. Design/`: design.md (SLDS)
- `4. Prototype/`: Next.js app (`4. Prototype/src/`)

## Commands
Run from `4. Prototype/`:
- `npm run dev`: start the dev server
- `npm run build`: production build
- `npm run lint`: lint check
- `npx vercel --prod`: deploy to Vercel

## Code Style
- Next.js (App Router) + TypeScript + **SLDS** (`@salesforce-ux/design-system`)
- Use SLDS component blueprints and utility classes before writing custom CSS
- All data is mocked in typed fixtures under `src/data/`. No backend.

## Terminology
See `0. System/knowledge.md`. Key terms: **TAM**, **signal**, **pull vs push**, **pass-through enrichment**, **flex credits**, **Data Gateway**, **SDR / full-cycle AE / closing AE**.

## Session Retros
After a session has had no activity for a day, write a short retro: what worked, what Tyler corrected, and the rules below. Add new rules here, newest retro first, and keep `0. System/lessons.md` in sync. A daily scheduled task (`session-retro`) does this automatically.

### Retro · 2026-12-23 · final passes on the prototype, one-pager and skill file
**What worked:** short rounds of feedback, edit, check and publish; consistency sweeps across all deliverables; checking the PDF export after every Doc change; logging every call in `decisions.md`.

**Rules learned:**
- **Keep the four deliverables in lockstep.** The prototype, the one-pager (repo copy and Google Doc), `SKILL.md` and `evals/` must say the same thing. After any change, search all four for the old wording (and the public source, which reviewers can read) and fix every hit in the same round.
- **Tyler edits the Google Doc directly, sometimes mid-turn.** Before writing, re-read the Doc and diff it against the repo copy. Fold his edits into `one-pager.md` and never overwrite them. Replace only the paragraphs that change, with a revision check. If his text looks half-typed, leave it and say so.
- **The one-pager is strictly one page.** Export the PDF after every Doc edit and count the pages. Trim wording before touching layout.
- **Changing the font in the Docs API clears bold** (a 400 weight overrides it). Re-apply bold after any font change and check the PDF.
- **The one-pager describes the skill, not the demo.** Don't present prototype mock numbers as facts. Every number shows its math or carries `[assumption]`.
- **Signals, as Tyler designed them:** look at the 90 days before each won deal's sales cycle started (a representative sample if there are many wins); Salesforce pays for the one-time history pull as a free preview. A model finds the signals and combinations that predict a win, and rates each account **High (act now), Medium (act soon) or Low (watch)**. No numeric score is shown to anyone. Track precision and recall, favoring recall on High (≥80% on closed-won). Retrain monthly from a retro on every win. Hiring surges are rated by the model, not fixed thresholds.
- **Signals are set and billed for the org, never per AE.** Every vendor charges Flex Credits, and the cost stays lean (cut volume, not prices).
- **Never auto-approve messages to new contacts.** Auto-approve covers only follow-ups to existing contacts, offered after a rep completes several tasks of the same type, and RevOps approves it.
- **Fixture data must not contradict itself.** The same person or account can't tell two different stories in different places.
- **Each round ships to the public production URL.** Vercel preview links need a login, so reviewers can't open them.
- **Ask before every commit and push.** Commit only files this session changed.
- **Keep scratch work in the scratchpad.** A helper script once wrote its output into the repo.
- **Write in Tyler's voice:** sections as short prose paragraphs, each opening with a bold label and ending on a bold takeaway; plain words, no jargon.

**Open items:** restructure `SKILL.md` around the public Apollo plug-in's skill patterns (a trigger-style description, ground rules, numbered steps, references loaded on demand); the trailing comma in the Doc's Out of scope line.

## Workflow Orchestration
1. **Plan mode** for any non-trivial task (3+ steps). If something goes sideways, stop and re-plan.
2. **Subagents** for research and parallel analysis, to keep the main context clean.
3. **Self-improvement:** after any correction, update `lessons.md`.
4. **Verify before done:** run the build, check the page, prove it works.
5. **Elegance, balanced:** pause on non-trivial work and ask "is there a simpler way?"

---

## /setup Instructions

When Tyler types `/setup`, run this pipeline. Each phase ends with a short confirmation before the next one starts.

### Time budget (4 hours)
| Phase | Budget |
|---|---|
| 0. Context check + coverage map | 10m |
| 1. Interview (20 questions) | 60m |
| 2. Product spec | 15m |
| 3. SKILL.md + evals | 30m |
| 4. Design, tech, structure, tasks | 15m |
| 5. Coverage gate | 5m |
| 6. Build + deploy prototype | 60m |
| 7. One-pager (Google Doc) | 30m |
| 8. Line-by-line audit | 15m |

### PHASE 0: CONTEXT CHECK + COVERAGE MAP (→ 2. Product/coverage.md)

**Do not clean any folders. Do not ask about MCP tools or research sources.** The context is already prepared.

1. Confirm every Session Start file is present and filled in, and that the **Google Drive** connector tools are available (needed for Phase 7). Flag anything empty or missing.
2. Summarize in at most 8 bullets: the assignment, what Hunter ships today, the gaps or white space, and the competitors.
3. Write `2. Product/coverage.md`: one row per take-home ID from `take-home.md` (C1–C4, A1–A4, D1.1–D1.12, D2.1–D2.14; 34 rows), with columns **ID · Requirement · Answered in (file / screen / section) · Status**. Statuses: ⬜ not yet covered · 🟨 planned (destination named, not yet written) · ✅ done. Every row starts as ⬜.
4. **Quorum checkpoint:** "Here's the context. Gaps: [list]. Ready for the interview?"

### PHASE 1: INTERVIEW (→ 2. Product/decisions.md)

Use **exactly** the questions in `2. Product/interview-questions.md` (20 questions, 5 rounds).

- Ask **one question at a time**. Show the question, its *Recommended* bullets, and its *Follow-ups*.
- Use `hunter-today.md`, `vendor-monitoring.md`, `monitoring-economics.md` and `context-notes.md` to sharpen the recommendations (especially Q10, Q14, Q15 and Q17), and say when a recommendation comes from research.
- **Q6–Q9 (the three signals and the morning brief):** work through them in depth. Ask the follow-ups one by one until each signal and both accounts are fully specified. Push for concrete examples: real titles, a real transcript passage, real thresholds.
- After each answer: confirm in one or two lines what you understood, log it in `decisions.md`, and update `coverage.md`.
- Push back when an answer conflicts with the research, the take-home or an earlier decision.

### PHASE 2: PRODUCT SPEC (→ 2. Product/product.md)

Write `product.md` from the decisions in Tyler's voice (`writing-voice.md`), using these sections:
- One-liner
- Personas: SDR / full-cycle AE vs closing AE, plus the setup owner and the buyer
- Problems
- Business impact
- Use cases (table)
- **Setup:** who sets it up, what input Hunter needs, what Hunter infers from sales history, what the user controls
- **Signals:** a meaningful-match definition for each of the three signals, with examples. Earnings calls includes a transcript passage that qualifies and one that doesn't.
- **The morning brief:** Account A (acted on) vs Account B (kept watching)
- Vendor partnership trace
- Right to win and why now
- Hypotheses, the #1 assumption and its test
- Metrics
- Scope and milestones
- What extends Hunter today vs what's new

Show it. Edit until Tyler approves.

### PHASE 3: SKILL FILE + EVALS (→ 2. Product/SKILL.md, 2. Product/evals/)

Write `2. Product/SKILL.md` as a real agent skill Hunter would load:
- Frontmatter: `name`, `description` (when Hunter should use the skill)
- **Principles** (from Q13)
- **Where to focus:** how accounts are ranked and screened, with cheap screening before paid depth (Q10)
- **When to spend on enrichment:** spend gates, budgets, and the cost of being wrong (Q10)
- **When to tell the seller to act:** act vs keep watching thresholds, what Hunter does on its own vs what needs approval, and persona differences (Q10)
- **Conflicting sources:** precedence rules (Q11)
- **Worked example:** the vendor-vs-CRM conflict from Q11, step by step (**required**, D2.5)
- **Output format:** what Hunter writes into the morning brief for each account

Write `2. Product/evals/`, following Q12:
- `README.md`: the eval method, what gets scored, and what good looks like
- `cases.md` or `cases.json`: 8–12 labeled cases covering every signal, act vs watch, spend vs no spend, and the conflict case

### PHASE 4: DESIGN, TECH, STRUCTURE, TASKS

Generate these from the decisions. Don't re-interview. Show them **one by one** (design → tech → structure → tasks), keeping each short, and get approval on each before the next.
- `3. Design/design.md`: **SLDS** via `@salesforce-ux/design-system` (no Figma). List the SLDS components used per screen. Mark it clearly as a concept prototype.
- `2. Product/tech.md`: Next.js + TypeScript + SLDS, typed mock fixtures, no backend
- `2. Product/structure.md`: the screen and component map, at minimum:
  1. **Setup** (admin): who sets it up, input, what Hunter inferred, controls, budget
  2. **Signal: job changes**
  3. **Signal: earnings calls**, with the qualifying transcript passage
  4. **Signal: hiring surges**
  5. **Morning brief** (seller): Account A acted on, Account B kept watching
  6. (optional) cost and trust view
- `2. Product/tasks.md`: the build order

### PHASE 5: COVERAGE GATE

Before writing any prototype code, re-read `coverage.md`. **Every D1.x row must map to a specific screen** (🟨 or ✅). D2.1–D2.5 must be ✅ in `SKILL.md` / `evals/`. D2.6–D2.14 may be 🟨, naming the one-pager section they will land in. A1–A4 and C1–C4 map to `product.md` sections or prototype screens (🟨 is fine). If any row is still ⬜, stop and resolve it with Tyler.

### PHASE 6: BUILD + DEPLOY

1. Scaffold the Next.js app in `4. Prototype/` and install `@salesforce-ux/design-system`.
2. Build task by task from `tasks.md`. After each screen, run the dev server, check it in the browser, then ask "Task N done. Ready for N+1?"
3. Deploy with `npx vercel --prod` from `4. Prototype/`. Tyler's Vercel CLI is logged in.
4. Record the URL in `product.md` and `coverage.md`.

### PHASE 7: ONE-PAGER (→ Google Doc)

1. Draft `2. Product/one-pager.md`, **strictly one page**:
   - the one-liner
   - **Agent behavior** (link to `SKILL.md`)
   - **Vendor partnership** (one signal traced from setup to action: what each side builds, data exchange and timing, standards, pricing, vendor incentive)
   - **Adoption** (why switch, plus the #1 assumption and its test)
   - links to the prototype and the repo

   Write it in Tyler's voice. Cut until it fits on one page.
2. Show it. Edit until Tyler approves.
3. Create it as a **Google Doc** with the Google Drive connector (`create_file` with the Google Docs mime type). Share the link with Tyler. Changing sharing settings is Tyler's call.
4. Attach or link `SKILL.md` as the skill file.

### PHASE 8: LINE-BY-LINE AUDIT

Go through `1. Research/take-home.md` **line by line**: every context line, assignment line and deliverable ID. For each one, point to exactly where it's answered (prototype screen and URL, one-pager section, or `SKILL.md` / `evals/` section) and mark ✅ in `coverage.md`. Fix anything unanswered, then show Tyler the final table.

Then, with Tyler's go-ahead, commit everything and push to `origin` (the private repo), so the README links, `SKILL.md` and the prototype source are live for reviewers. Update the README deliverables table with the Vercel and Google Doc links first.

End with:

"All done. Here's what you have:
✅ **Prototype:** [Vercel URL]
✅ **One-pager:** [Google Doc URL]
✅ **Skill file:** `2. Product/SKILL.md` + `evals/`
✅ **Coverage:** every line of the take-home answered (`coverage.md`)
✅ **Repo:** github.com/jtylerphillips96-maker/hunter-tam-monitoring"
