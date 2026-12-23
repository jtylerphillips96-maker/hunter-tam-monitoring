# Lessons Learned

<!--
  Carries forward across projects. After every correction from Tyler, add a rule here.
  Review at session start.
  Format: - **[Category]**: What went wrong → rule to prevent it
-->

## Rules

- **Never wipe prepared context**: the original template's `/setup` deleted `1. Research/` and `2. Product/`. → Never clean folders in this project. The context is prepared before the session.

- **Questions stay generic**: leading questions (for example, naming the personas in the question) steer Tyler's answer. → Ask a generic question, then put *Recommended* bullets (from the take-home or research) and *Follow-ups* underneath.

- **One by one**: Tyler reviews decisions one at a time. → Present one question or decision, wait for approval or edits, then move on. Never batch.

- **Interview depth on signals**: broad answers to Q6–Q9 (signals and the morning brief) leave the prototype vague. → Ask follow-ups one by one until there are concrete titles, thresholds, a real transcript passage, and both morning accounts fully specified.

- **Evidence before claims**: never cite a number or quote that doesn't exist in `1. Research/`. → Mark unvalidated numbers `[assumption]`, and never invent customer quotes.

- **Build on Hunter today**: re-proposing shipped features wastes the reader's time. → Check `hunter-today.md` before proposing a feature, and say what we extend.

- **Coverage before build, audit at the end**: requirements get missed in long sessions. → Map every take-home ID in `coverage.md` before building, and do a line-by-line audit before submitting.

- **Quorum checkpoint**: before the interview, summarize the context and name the gaps explicitly. Let Tyler decide whether to proceed.

- **Show before publishing**: always show the full one-pager and get Tyler's approval before creating the Google Doc.

- **Large files**: strip base64 image data from imported docs before saving to `1. Research/`. Keep alt text.

- **Public sources only**: non-public context can slip into notes during planning. → Use only public sources plus Tyler's general expertise. Never record employer-internal or partner-confidential information (research, metrics, customer data, partner terms, roadmaps). When in doubt, ask Tyler and mark the point `[assumption]`.

- **Private content stays out**: this repo is shared with Salesforce. → Never copy personal or past-employer content into it. Writing samples are used for style only.

- **Depth over the timebox**: mid-interview, Tyler said to ignore the time budget. → Don't propose cuts or compress follow-ups to save time; keep going one follow-up at a time. Still report progress when asked.
- **Signals are org-level**: frame signal cost and setup for the whole org, never per AE. Only contact enrichment comes out of an AE's cap.
- **Show every number's math where it appears** (e.g., the ~$600K naive cost): Tyler will ask where it came from.
- **Fixture people must not contradict each other**: a person in a live card can't also appear in the closed-won table with a different story.
- **Deliverables in lockstep**: the prototype, one-pager (repo + Doc), SKILL.md and evals drifted apart between rounds. → After every change, search all four for the old wording and fix every hit in the same round.
- **Tyler edits the Doc live**: a full replace would overwrite his edits. → Re-read and diff before writing; replace only changed paragraphs with a revision check; fold his edits into the repo copy.
- **Docs API font changes clear bold**: setting Calibri at weight 400 removed all bold. → Re-apply bold after any font change; check the PDF export.
- **No numeric scores for users**: Tyler wants High (act now) / Medium (act soon) / Low (watch) from a model trained on wins, favoring recall. → Never expose points or thresholds.
- **New contacts are never auto-approved**: two prototype auto-approve types messaged new people. → Auto-approve only follow-ups to existing contacts, and only with RevOps' approval.
