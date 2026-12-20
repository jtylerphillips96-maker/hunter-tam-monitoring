# Context Notes: things to know (from Tyler, planning session 2026-12-20)

These feed `knowledge.md`, `CLAUDE.md` rules and the question recommendations.

## 1. Build on what Hunter does today. Don't repeat it.
- ✅ **Done in the setup session:** deep research on Hunter as it exists today is in `1. Research/hunter-today.md` (shipped features, launch status, customer voice, competitors, white space). Don't redo it. Use it.
- The proposal must **extend and innovate on** existing functionality, never re-propose something that already exists.

## 2. (removed)
- Intentionally left out. Tyler brings his own view of how pull-style enrichment evolves into monitoring during the interview.

## 3. Persona distinction: SDR / full-cycle AE vs closing AE
- **AEs (closing):** focus on deal execution: multi-threading, POCs, handling questions, follow-ups.
- **SDRs and full-cycle AEs:** build pipeline to get to the **first meeting**.
- What "auto-learns" means is **different for each** persona: what Hunter learns, and from which sources.
- Getting this context is **hard**, and Salesforce data alone isn't enough (calls, email, other systems).

## 4. Cost and implementation
- Monitoring a TAM can be expensive, but 200K accounts with an LLM call on each may not be.
- Idea: use **Parallel** (web research API) together with a **decision model** as a cheaper path.
- We need an **eval set** to decide which signal implementation performs best.

## 5. Segment: SMB vs MM/ENT
- A 200K-account book skews **mid-market / enterprise**. That's Tyler thinking out loud, not yet a decision.

## 6. Coverage requirements: everything in the brief is answered up front
- **Setup:** who sets it up · what input Hunter needs · what Hunter infers from sales history · what the user controls. Each must appear in the prototype.
- **Three signals:** a meaningful-match definition for each one. Work through each signal with Tyler to get more detail.
- **Morning scenario:** two accounts from the same TAM, one acted on and one kept on watch. Show what the seller sees, what Hunter did, and why the treatment differs. Work through it with Tyler.
- **Agent behavior = skill file + evals**
- **Every question in the brief** must have an answer, mapped in a coverage checklist before the build.

## 7. Final audit: line by line against the prompt
- At the **very end** of the recorded session, before submitting, go through the take-home **line by line**. For every sentence and every question in it, point to exactly where it's answered (prototype screen, one-pager section or `SKILL.md`).
- Anything unanswered gets fixed before submission. This is the last step and is separate from the coverage checklist that runs before the build.
