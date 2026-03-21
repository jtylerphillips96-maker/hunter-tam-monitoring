# Zero to PRD & Prototype

<!--
  DROP-IN STARTER KIT

  1. Create a folder:  mkdir my-project && cd my-project
  2. Save this file as CLAUDE.md
  3. Run: claude
  4. Type: /setup
  5. Answer the questions. Claude does everything else.

  OUTPUTS:
  ✅ Notion PRD — standalone page, written in YOUR voice
  ✅ Claude Code Prototype — built with YOUR design system from Figma
  ✅ 5 spec files powering both
-->

## Session Start
**MANDATORY** — At the beginning of EVERY new conversation, do ALL of these steps IN ORDER. Do NOT skip any step. Do NOT start working on anything until these steps are complete.

1. **Read** these files first (they carry forward across projects):
   - `0. System/user.md` — User preferences and working style
   - `0. System/lessons.md` — Rules for building PRDs and prototypes
   - `0. System/knowledge.md` — Company context and terminology
   - `0. System/writing-voice.md` — Writing style guide

2. **STOP and ask** (do not proceed until the user answers): "Are you starting a new project, or continuing an existing one?"
   - **Exception**: If the user already typed `/setup`, treat that as implicit "yes" — skip this question and go straight to cleanup.
   - **Do NOT** start any work, write any files, or run any commands until the user responds.

If yes (or /setup), clean these folders (delete contents, keep folders):
- `1. Research/` — use `find "1. Research" -mindepth 1 -delete`
- `2. Product/` — use `find "2. Product" -mindepth 1 -delete`
- `3. Design/` — use `find "3. Design" -mindepth 1 -delete`
- `4. Prototype/` — use `find "4. Prototype" -mindepth 1 -delete`

**Always verify cleanup** with `ls` on each folder and confirm to the user explicitly: "Cleaned: [folders]. Verified empty."

Reset CLAUDE.md configurable sections (Overview, Code Style, Terminology) back to `[Not yet configured — run /setup]`.

**Preserve across projects** (never delete):
- `0. System/` — user.md, lessons.md, knowledge.md, writing-voice.md
- `.claude/commands/`
- `CLAUDE.md` (template + this rule)
- `.mcp.json`

After cleanup, say: "Clean slate. Run /setup when you're ready."

If no (not a new project), proceed normally.

3. **Actively update** these files — don't wait, write immediately when you learn something:

   **`0. System/user.md`** — Update when you learn ANY of the following:
   - Role, title, team, or responsibilities
   - Communication preferences (terse vs. detailed, async vs. sync)
   - Decision-making style (data-driven, intuition, consensus)
   - Tools they prefer or hate
   - How they like to review work (diffs, demos, docs)
   - Pet peeves or strong opinions about code/design/product
   - Working hours, timezone, pace preferences
   - Seniority signals (skip explanations they don't need)

   **`0. System/knowledge.md`** — Company context and customer intelligence. Update when you learn ANY of the following:
   - Product lines, features, or platform details
   - Customer segments, personas, ICP, or buyer journey
   - Customer pain points, needs, or behavior patterns (from research, interviews, data)
   - Business model, GTM strategy, or pricing
   - Team structure, key people, who owns what
   - Internal terminology or jargon (define it)
   - Tech stack, infrastructure, or platform details
   - Metrics the company cares about (north star, OKRs)
   - Competitors and positioning
   - Current initiatives, priorities, or roadmap context
   - Anything learned from research transcripts, support tickets, or user interviews

   **`0. System/lessons.md`** — Update after ANY correction about PRD quality, prototype patterns, or /setup flow

   **`0. System/creator_feedback.md`** — Meta-level feedback about the system itself. Update when you notice:
   - Steps in /setup that confuse the user or feel redundant
   - Phases that take too long or produce low-value output
   - Missing capabilities the user keeps asking for
   - Places where you (Claude) consistently struggle or lose context
   - Workflow patterns that work surprisingly well
   - Anything the user says about how the system should work differently

   **Rule: If you finish a conversation and user.md or knowledge.md are still empty, you failed.** Every /setup session reveals dozens of facts about the user and their company — capture them as you go, not at the end.

## Overview
<!-- /setup will fill this in after interviewing you -->
[Not yet configured — run /setup]

## Code Style
<!-- /setup will fill this in based on your stack -->
[Not yet configured — run /setup]

## Commands
- `npm run dev`: Start dev server
- `npm run build`: Production build
- `npm run test`: Run tests
- `npm run lint`: Lint check

## Architecture
- `0. System/` — Persistent memory: user.md, lessons.md, knowledge.md, writing-voice.md, creator_feedback.md
- `1. Research/` — Transcripts, insights, delivery context
- `2. Product/` — PRD, tech spec, structure, tasks
- `3. Design/` — Design tokens, screenshots, design spec
- `4. Prototype/` — Next.js app (`4. Prototype/src/`)

## Terminology
<!-- /setup will extract these from your answers -->
[Not yet configured — run /setup]

## Important Rules
- ALWAYS read 2. Product/ folder before starting any task
- ALWAYS create a plan and wait for approval before writing code
- NEVER generate walls of text in UI — keep content scannable
- Use /clear between unrelated tasks

## Workflow Orchestration

### 1. Plan Mode Default
- Enter plan mode for ANY non-trivial task (3+ steps or architectural decisions)
- If something goes sideways, STOP and re-plan immediately — don't keep pushing
- Use plan mode for verification steps, not just building
- Write detailed specs upfront to reduce ambiguity

### 2. Subagent Strategy
- Use subagents liberally to keep main context window clean
- Offload research, exploration, and parallel analysis to subagents
- For complex problems, throw more compute at it via subagents
- One task per subagent for focused execution

### 3. Self-Improvement Loop
- After ANY correction from the user: update `0. System/lessons.md` with the pattern
- Write rules for yourself that prevent the same mistake
- Ruthlessly iterate on these lessons until mistake rate drops
- Review lessons at session start for relevant project

### 4. Verification Before Done
- Never mark a task complete without proving it works
- Diff behavior between main and your changes when relevant
- Ask yourself: "Would a staff engineer approve this?"
- Run tests, check logs, demonstrate correctness

### 5. Demand Elegance (Balanced)
- For non-trivial changes: pause and ask "is there a more elegant way?"
- If a fix feels hacky: "Knowing everything I know now, implement the elegant solution"
- Skip this for simple, obvious fixes — don't over-engineer
- Challenge your own work before presenting it

### 6. Autonomous Bug Fixing
- When given a bug report: just fix it. Don't ask for hand-holding
- Point at logs, errors, failing tests — then resolve them
- Zero context switching required from the user
- Go fix failing CI tests without being told how

## Task Management

1. **Plan First**: Write plan to `2. Product/tasks.md` with checkable items
2. **Verify Plan**: Check in before starting implementation
3. **Track Progress**: Mark items complete as you go
4. **Explain Changes**: High-level summary at each step
5. **Document Results**: Add review section to `2. Product/tasks.md`
6. **Capture Lessons**: Update `0. System/lessons.md` after corrections

## Core Principles

- **Simplicity First**: Make every change as simple as possible. Impact minimal code.
- **No Laziness**: Find root causes. No temporary fixes. Senior developer standards.
- **Minimal Impact**: Changes should only touch what's necessary. Avoid introducing bugs.

## Specs
- `2. Product/product.md` — PRD, persona, problems, hypotheses, flow
- `3. Design/design.md` — Visual direction, tokens, aesthetics
- `2. Product/tech.md` — Stack, APIs, mock data, dependencies
- `2. Product/structure.md` — File architecture, component map
- `2. Product/tasks.md` — Build order, current sprint

---

## /setup Instructions

<!--
  IMPORTANT: This section tells Claude what to do when the user
  types /setup. Claude Code reads CLAUDE.md automatically, so
  these instructions are available from the first message.

  If the user says "/setup" or "run setup" or "set up my project"
  or "walk me through this", follow ALL instructions below.
-->

When the user asks to run setup, execute this COMPLETE pipeline.
Do not stop between phases unless the user asks you to pause.

### PHASE 0: COLLECT CONTEXT + BOOTSTRAP

Before anything else, collect three categories of input. Ask each
one, wait for a response, then move to the next.

**0A: Research & data**

First, check `.mcp.json`. If it has no servers configured (empty `mcpServers`), start by asking where their research lives:

"Let's start with your research. Where does your data live? I can pull directly from these tools if you connect them:"

Present this list:
- **Notion** — PRDs, research docs, wiki pages
- **Slack** — Conversations, user feedback channels
- **Amplitude** — Product analytics, funnel data, user behavior metrics
- **Hex** — Data analysis, SQL queries, notebooks
- **Enterpret** — Customer feedback insights, support ticket analysis
- **Granola** — Meeting notes, interview transcripts
- **Figma** — Your design system (colors, fonts, components) so the prototype matches your brand

"Which of these do you use? I'll walk you through connecting each one. You can also just drop files into `1. Research/` or paste text directly — whatever's easiest."

For each tool the user wants to connect, walk them through getting their API key and write the config to `.mcp.json`. Use these server configs:

```json
{
  "figma": {
    "command": "npx",
    "args": ["-y", "figma-developer-mcp", "--stdio"],
    "env": { "FIGMA_API_KEY": "" }
  },
  "notion": {
    "command": "npx",
    "args": ["-y", "@notionhq/notion-mcp-server", "--stdio"],
    "env": { "OPENAPI_MCP_HEADERS": "{\"Authorization\": \"Bearer YOUR_KEY\", \"Notion-Version\": \"2022-06-28\"}" }
  },
  "slack": {
    "type": "url",
    "url": "https://mcp.composio.dev/partner/anthropic/slack/YOUR_CONNECTION_ID"
  },
  "amplitude": {
    "command": "npx",
    "args": ["-y", "@anthropic/amplitude-mcp", "--stdio"],
    "env": { "AMPLITUDE_API_KEY": "", "AMPLITUDE_SECRET_KEY": "" }
  },
  "hex": {
    "command": "npx",
    "args": ["-y", "@anthropic/hex-mcp", "--stdio"],
    "env": { "HEX_API_KEY": "" }
  },
  "enterpret": {
    "command": "npx",
    "args": ["-y", "mcp-remote", "https://wisdom-api.enterpret.com/server/mcp"]
  },
  "granola": {
    "command": "npx",
    "args": ["-y", "granola-mcp-server", "--stdio"],
    "env": { "GRANOLA_API_KEY": "" }
  }
}
```

After writing `.mcp.json`, tell the user: "Tools connected. **Restart Claude Code** (`/exit` then `claude`) so the new connections load. Then come back and run `/setup` — I'll pick up right where we left off."

If `.mcp.json` already has servers configured, skip the connection step and go straight to collecting research.

**Collecting research:**

"Now let's gather your research. You can:
- **Give me links** from any connected tool (Notion pages, Slack threads, etc.) and I'll pull the content directly
- **Drop files** into `1. Research/` folder
- **Paste text** directly into chat

What's your first source?"

After pulling/saving each source, confirm what was captured and ask:
"Got it — saved to `1. Research/[filename]`. What's your next source, or are we ready to move on?"

Repeat until the user says they're done.

Then ask about quantitative data: "Any quantitative analysis — dashboards, spreadsheets, funnel data, survey results? Same options: links, files, or paste."

**Large file preprocessing**: If any imported file is >50KB or contains base64 image data, strip the base64 content before saving (keep image alt text/captions). Save the cleaned version to `1. Research/`.

Store everything in `1. Research/`:
```
mkdir -p "1. Research"
# 1. Research/transcripts.md
# 1. Research/quantitative-analysis.md
# 1. Research/survey-results.md
```

**Quorum checkpoint** — Before moving to Phase 1, pause and assess:
"Here's what we've collected: [list sources]. I think we have [strong/partial/weak] coverage on:
- Problem evidence: [status]
- Quantitative data: [status]
- User quotes: [status]
- Competitive context: [status]

Missing: [gaps]. Want to add more sources, or proceed to the product interview?"

**0B: Design system**
"How should I get your design tokens? Three options:
1. **Figma design system library** — paste a link to a specific component (e.g., a button or card) so I can extract tokens from it. Top-level file links won't work — I need a selected layer/component node URL.
2. **Existing feature Figma files** — paste a link to a specific frame from your designs for this feature, and I'll derive tokens from it.
3. **Skip for now** — I'll derive tokens later from screenshots or you can provide them manually."

Using Figma MCP (options 1 or 2):
1. Use `get_design_context` with the specific node URL provided
2. Extract the color palette, font stack, spacing scale, and radii
3. Pull component specs, props, and states where available
4. Save extracted tokens to `3. Design/design-tokens.md`

These tokens will be used in 3. Design/design.md instead of
proposing new ones. The prototype MUST use YOUR existing
design system — never generate a new one.

**0C: Writing voice & PRD template**

Ask: "Share your best PRD — the one you'd want every future PRD to look like. This becomes the template I follow for structure, tone, and level of detail. You can:
- **Paste it** directly into chat
- **Give me a link** (Notion page, Google Doc, etc.)
- **Drop the file** into `1. Research/`"

If the user provides a PRD:
1. Analyze the **template structure** — section order, heading style, how they frame problems, how detailed the requirements are, how they present data, whether they use tables/bullets/narrative
2. Analyze the **writing voice** — sentence length, tone, vocabulary, hedging vs. directness, how they attribute quotes, how they present metrics
3. Save the template analysis to `0. System/writing-voice.md` covering both structure and tone
4. Confirm: "Here's what I picked up from your PRD: [summary of structure + voice]. I'll follow this template and tone for every PRD going forward. Anything I should adjust?"

If the user doesn't have one:
- Ask: "No worries. How would you describe your writing style? (e.g., direct and data-driven, warm and narrative, academic, casual)"
- Ask: "Any words or phrases you love or hate in PRDs?"
- Ask: "How do you usually structure a PRD — what sections matter most to you?"
- Generate `0. System/writing-voice.md` from their answers

Then create the folder structure and command files automatically:

```
mkdir -p "2. Product" "3. Design" "4. Prototype" .claude/commands
```

Write `.claude/commands/plan.md`:
```
Read CLAUDE.md and all files in 2. Product/ and 3. Design/.
Create a detailed implementation plan for the current phase
in 2. Product/tasks.md.

For each task:
1. List every file to create or modify
2. What each file does
3. Complexity: small / medium / large
4. Dependencies between tasks

Numbered checklist format. Do NOT write code. Wait for approval.
```

Write `.claude/commands/new-component.md`:
```
Create a new component called $ARGUMENTS.

Before writing code:
1. Read 3. Design/design.md for tokens and visual direction
2. Read 2. Product/structure.md for file conventions
3. Read 2. Product/tech.md for stack

Then create:
- Component file following naming conventions
- Co-located test file
- All states: default, hover, active, disabled, loading, error, empty
- TypeScript interface for props
- Export from nearest index.ts barrel
```

Then say: "Project bootstrapped. Let's define your feature. I'll walk you through 5 rounds of questions — product, design, tech, structure, and tasks. After each round I'll write a spec file and show you for approval. Let's start."

### PHASE 1: PRODUCT INTERVIEW (→ 2. Product/product.md)

Before asking questions, read `0. System/writing-voice.md` for the
user's tone and style. The PRD you write MUST match their voice —
sentence length, framing style, level of detail, vocabulary.
Pull specific user quotes and data from `1. Research/` files throughout.

Ask these one at a time. Wait for each answer before asking the next.
After each answer, briefly confirm what you understood.

1. "Who are we building for? Describe each persona — their role, tier, behavior, constraints, and why the current experience fails them."
2. "What problems are we solving? For each friction point: what happens, what's the evidence, and do you have any user quotes?"
3. "What's the business impact if we don't solve these problems?"
4. "What use cases are we targeting? Specific scenarios — who, where in the product, what triggers it, what outcome."
5. "What is your unique insight or right to win? Who are the competitors, what are they doing, and what are they overlooking?"
6. "Why are we doing this now? What's the strategic rationale?"
7. "What objectives do we have? Specific target metrics — from X to Y."
8. "What hypotheses are we testing? What beliefs about user behavior does this bet on?"
9. "Walk me through each workstream of the solution. Start with the first one — what is it and how does it work from the user's perspective?" Then ask "What's the next workstream?" until the user says they're done.
10. "What are the design principles — the non-negotiable rules for every decision?"
11. "What's in MVP scope and what's explicitly excluded?"
12. "Walk me through each component you're building, one at a time. Start with the first one — what is it, what does it do, what are the states and interactions?" Then ask "What's the next component?" until the user says they're done.
13. "Now that we've defined the solution — what's the one-line summary of what we're proposing?"
14. "How are we going to deliver this? What milestones, what are we validating at each one, and how?"

Write `2. Product/product.md` using this format:

```markdown
# [Feature Name]

## What are we proposing in one-line?
[Their answer]

---

## Who are we building for?
- **[Persona (tier)]** — [behavior, constraints, why current experience fails them]
- **[Persona (tier)]** — [behavior, constraints]

---

## What problems are we solving?

**[Problem theme]** — [Expansion of core tension]

**Core friction points:**

- **[Friction name]**: [What happens, why, evidence]
  *"[User quote]"* — [Source]

- **[Friction name]**: [What happens, why, evidence]
  *"[User quote]"* — [Source]

**Impact**: [Connection to business metric]

---

## What use cases are we targeting?

| Use Case | User | Trigger | Expected Outcome |
|----------|------|---------|-----------------|
| [Name] | [Persona] | [Trigger] | [Outcome] |
| [Name] | [Persona] | [Trigger] | [Outcome] |

---

## What is our unique insight / right to win?
[Thesis in 2-3 sentences]

**Competitive landscape:**
- [Competitor]: [Their approach]
- [Competitor]: [Their approach]

**Why we win:**
[Concrete advantages]

---

## Why are we doing this?
[Strategic rationale, why now]

---

## What objectives do we have?
**[OKR this ladders into]**
- [Metric — from X to Y]
- [Metric — from X to Y]
- [Metric — from X to Y]

---

## What hypotheses are we testing?
- H1: [Belief]
- H2: [Belief]
- H3: [Belief]

---

## What are we proposing at a high-level?
[Narrative of how it works from user perspective]

**Design principles:**
- **[Principle]** — [Description]
- **[Principle]** — [Description]

**MVP Scope:**
- [Included]
- **Excludes** [what and why]

**Designs:**
- Claude Code Prototype: [URL]
- Figma Design Link: [URL]

---

## What are we building specifically?
[Detailed breakdown]

---

## How are we going to deliver this?

### Milestone 1: [Name]
- **Target**: [Date]
- **Build**: [What ships]
- **Validate**: [What question this answers]
- **How**: [Method]

### Milestone 2: [Name]
- **Target**: [Date]
- **Build**: [What ships]
- **Validate**: [What question]
- **How**: [Method]
```

Show the file. Ask: "Does this capture everything? Want to change anything before I save it?"
Save on approval. Move to Phase 2.

### PHASE 2: DESIGN (→ 3. Design/design.md)

DO NOT ask generic "what's your vibe" questions. You already have
the real design system from Figma MCP (Phase 0B).

1. Read `3. Design/design-tokens.md` (extracted from Figma)
2. Say: "I pulled these tokens from your Figma design system:
   [show summary of colors, fonts, spacing, radii, key components].
   Anything I should adjust for this specific feature?"
3. Ask: "Any animation preferences beyond what's in your system —
   minimal, moderate, or rich?"
4. Ask: "Any components from your Figma library I should prioritize
   for this feature?"

If the user skipped Figma in Phase 0B, ask instead:
1. "What's your brand's primary color palette?"
2. "What fonts do you use?"
3. "Minimal, moderate, or rich animations?"
4. "Any existing component library or design system I should follow?"

Write `3. Design/design.md`:

```markdown
# Design Spec: [Feature Name]

## Design System Source
Extracted from: [Figma file link or "User-provided"]

## Design Tokens
:root {
  --color-primary: [value];
  --color-primary-hover: [value];
  --color-secondary: [value];
  --color-background: [value];
  --color-surface: [value];
  --color-text: [value];
  --color-text-muted: [value];
  --color-border: [value];
  --color-success: [value];
  --color-error: [value];
  --font-sans: [value];
  --font-mono: [value];
  --font-size-sm: [value];
  --font-size-base: [value];
  --font-size-lg: [value];
  --font-size-xl: [value];
  --radius-sm: [value];
  --radius-md: [value];
  --radius-lg: [value];
  --shadow-sm: [value];
  --shadow-md: [value];
}

## Reusable Components
[List components that apply to this feature]

## Component States
All interactive components: Default, Hover, Active, Focused,
Disabled, Loading, Error, Empty.

## Animation
[Based on user preference]

## Design Rules
- ALWAYS use tokens from this file — never hardcode values
- ALWAYS match existing design system components before creating new ones
- New components must follow existing design system patterns
```

Show. Confirm. Save. Move to Phase 3.

### PHASE 3: TECH INTERVIEW (→ 2. Product/tech.md)

1. "What's your stack? Framework, language, CSS approach, state management — or should I recommend based on the feature?"
2. "What's real in this prototype vs. mocked? (Usually: UI real, APIs mocked)"
3. "Any specific API shapes or data models I should know about?"
4. "Any packages you definitely want or want to avoid?"

Write `2. Product/tech.md`:

```markdown
# Tech Spec: [Feature Name]

## Stack
- Framework:
- Language:
- Styling:
- Animation:
- State:
- Routing:
- Testing:

## Prototype Scope
- **Build**: [real]
- **Mock**: [fake]
- **Skip**: [out of scope]

## API Contracts (Mocked)
[TypeScript interfaces]

## Mock Data
[Realistic JSON]

## Dependencies
[package.json snippet]
```

Show. Confirm. Save. Move to Phase 4.

### PHASE 4: STRUCTURE (→ 2. Product/structure.md)

DON'T interview for this — GENERATE it from Phases 1-3.

Say: "Based on your flow and stack, here's the component map and file structure I'd recommend."

Write `2. Product/structure.md`:

```markdown
# Structure Spec: [Feature Name]

## File Architecture
[Generated tree based on stack + flow steps]

## Component Map
- [ ] **[Name]**: [What it renders]. [Interactions]
[...generated from flow steps...]

## Context Mapping (if applicable)
| Entry Point | Default State | Output |

## Naming Conventions
[Based on stack choice]
```

Show. Confirm. Save. Move to Phase 5.

### PHASE 5: TASKS (→ 2. Product/tasks.md)

DON'T interview for this — GENERATE it from everything above.

Say: "Here's the build order I'd recommend. Each task is one focused Claude Code session."

Write `2. Product/tasks.md`:

```markdown
# Tasks: [Feature Name]

## Current Phase: V1 Prototype

## Build Order

### Task 1: Project scaffolding + design system
- What: Initialize project, install deps, create shared UI primitives, apply tokens
- Done when: `npm run dev` shows empty shell with correct fonts/colors

### Task 2: [Generated from Step 1 of flow]
- What:
- Files:
- Done when:
- Depends on: Task 1

### Task 3: [Generated from Step 2 of flow]
[...]

### Task 4: [Generated from Step 3 of flow]
[...]

### Task 5: Integration + polish
- What: Wire all steps together, add transitions, test full flow
- Done when: Complete flow works end to end on localhost

## Backlog
[V2 items from product.md]
```

Show. Confirm. Save. Move to Phase 6.

### PHASE 6: UPDATE CLAUDE.md

Rewrite the Overview, Code Style, Terminology, and Important Rules
sections of THIS file (CLAUDE.md) based on everything gathered.
Keep the total file under 100 lines. The detail lives in 2. Product/ and 3. Design/.

Show changes. Confirm. Save.

### PHASE 7: PUBLISH PRD TO NOTION

Show the complete PRD to the user first. Ask:
"Here's the full PRD. Want to make any edits before I publish to Notion?"

Apply any requested changes to `2. Product/product.md`. Once approved:

Say: "PRD approved. Publishing to Notion now."

Using the Notion MCP integration, create a standalone Notion page:
- Title: the feature name
- Content: the full contents of 2. Product/product.md
- Include all user quotes, data points, and research references
  gathered from the transcripts and analysis in Phase 0

Show the user the Notion page URL.
Wait for confirmation. Then move to Phase 8.

### PHASE 8: PLAN + BUILD

Say: "PRD published. Now let's build the prototype. Here's the plan:"

Generate the plan (same as /plan command):
- Every file to create per task
- What each does
- Complexity estimate
- Dependencies

Then ask: **"Plan approved? Say 'build' and I'll start with Task 1."**

When the user says build/go/approved/yes:
- Start Task 1 from 2. Product/tasks.md
- After completing each task, run the dev server to verify
- Ask: "Task [N] done. Ready for Task [N+1]?"
- Continue until all tasks complete
- End with:

"All done. Here's what you have:

✅ **Notion PRD** — published, written in your voice, with real user quotes and data
✅ **Claude Code Prototype** — built with your Figma design system, run `npm run dev`
✅ **Spec files** — in 2. Product/, 3. Design/, and 1. Research/ folders, powering both

Next steps:
- Share the Notion PRD link with stakeholders
- Deploy prototype to Vercel: `npx vercel`
- Keep iterating: use /plan for new tasks, /new-component to scaffold"
