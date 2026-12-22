# Hunter TAM Monitoring

**Salesforce take-home: Director of Product Management, Hunter**
*"How should Hunter monitor a sales team's TAM?"*

Hunter's vendor integrations do one-off, pull-style enrichment today. This project turns them into **ongoing monitoring of a 200,000-account TAM**, so every morning sellers know **which accounts need attention, why now, and what Hunter has already done**, cost efficiently.

---

## Deliverables

| Deliverable | Where |
|---|---|
| **Prototype** (mock data) | [hunter-tam-monitoring.vercel.app](https://hunter-tam-monitoring.vercel.app) · source in `4. Prototype/` |
| **One-page write-up** | [Google Doc](https://docs.google.com/document/d/1tsJDZyuNoh2LAaOVCme3XDR5GIA205sMWg6ZOLM2RyE/edit) · source in `2. Product/one-pager.md` (latest) |
| **Skill file** | [`2. Product/SKILL.md`](2.%20Product/SKILL.md), with evals in [`2. Product/evals/`](2.%20Product/evals) |
| **Coverage audit** | [`2. Product/coverage.md`](2.%20Product/coverage.md): every line of the take-home mapped to where it's answered |
| **Chat history** | The recorded Claude Code session, exported and attached to the submission |

## Tour the prototype (about 5 minutes)

Four connected flows. Start at **RevOps**; the other three unlock when RevOps publishes.

1. **RevOps builds the app** (`/revops`): "What would you like to build today?" → Build TAM monitoring. Hunter checks 6 months of wins against the signals your vendors carry, ranks them, and you review them on real wins one at a time. Then subscribe to the sources each signal needs, confirm the cost, publish the daily brief, and set guardrails and per-AE caps.
2. **AE gets the brief** (`/ae`): one feed ranked by impact on the rep's number. Hunter's prepared work (approve) is kept apart from the rep's own moves. Open any account to cycle through the sheet: activity history, why now with sources, how T1 moves fit the account strategy, then the next step with the person to reach. Meridian gets action; Larkspur waits, and the sheet says why.
3. **SDR works the hand-offs** (`/sdr`): the same feed with the AE's notes on each hand-off, and calls placed from Hunter.
4. **Sales manager** (`/leader`): attainment and forecast, 3× pipeline coverage, then a queue of approvals, including cost and adoption.

*Reset demo* in the footer starts over.

## How this was built

This repo is a Claude Code workflow, adapted from my own *zero-to-PRD-and-prototype* starter kit.

1. **Setup session:** prepared the workspace (research, context, approved interview questions) without making product decisions.
2. **Recorded session** (the shared chat history): started from `KICKOFF.md` and ran:
   context check → coverage map → 20-question interview (I make the calls) → product spec → `SKILL.md` + evals → design and tech → coverage gate → build and deploy → one-pager → line-by-line audit.

Every product decision is logged with its rationale in `2. Product/decisions.md`.

## Folder map

```
CLAUDE.md               # The workflow engine Claude follows
KICKOFF.md              # Prompt that starts the recorded session
0. System/              # My context: background, writing voice, Hunter knowledge, lessons
1. Research/            # Take-home (line by line), JD, context notes, public research (Hunter today, vendor monitoring, economics)
2. Product/             # Interview questions, decisions, spec, coverage, SKILL.md, evals, one-pager
3. Design/              # Design spec, persona and team reviews, and the v5–v7 design explorations (3 versions per section)
4. Prototype/           # Next.js + SLDS prototype (mock data in src/data/)
```

## Run the prototype locally

```bash
cd "4. Prototype"
npm install
npm run dev
```

*Concept prototype with mocked data. Not affiliated with any production Salesforce system.*
