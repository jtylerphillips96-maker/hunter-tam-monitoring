# Lessons Learned

<!--
  Carries forward across projects. Accumulates rules about building
  strong PRDs, prototypes, and running the /setup flow.

  After every correction from the user, add a rule here.
  Review at session start.

  Format:
  ## Rules
  - **[Category]**: What went wrong → rule to prevent it
-->

## Rules

- **Research Analysis — Quantitative**: After reading all research screenshots and data files, you MUST generate a master quantitative insights file (`1. Research/quantitative-insights.md`) before starting the product interview. Go through every single screenshot and chart in detail — read every axis, every number, every trend. Extract specific data points, not summaries. This file becomes the single source of truth for all numbers cited in the PRD.

- **Research Analysis — Qualitative**: After reading all qualitative research (transcripts, support tickets, interview notes), you MUST generate a master qualitative insights file (`1. Research/qualitative-insights.md`) with categorized friction points, verbatim user quotes with attributions, and sentiment patterns. This file becomes the single source of truth for all quotes and user evidence cited in the PRD.

- **Research Analysis — Order of Operations**: Generate both master insight files FIRST, before any product interview questions. Never cite a number or quote in the PRD without first verifying it exists in the master insight files. When the user corrects a number, go back to the source screenshots and fix the master file.

- **PRD Format**: Use the requirements table format with Priority, Requirement, Acceptance Criteria, and Jira columns. Group requirements under workstream headers. Problem framing uses user quotes as headers. No abstract milestones — everything maps to specific acceptance criteria. Keep "What are we proposing at a high-level" as a concise numbered list of workstreams, not a narrative. Excludes section stays brief.

- **Folder Cleanup**: Never use shell glob expansion (`rm -rf "dir/"*`) for cleanup — it fails silently with spaces in paths on zsh. Use `find <dir> -mindepth 1 -delete` instead. Always verify with `ls` after cleanup and confirm to user.

- **Phase 0A — Source Collection Rhythm**: After pulling each research source, confirm what was saved and ask "What's your next source, or are we ready to move on?" Don't rush past research collection. Users add sources one at a time over multiple turns.

- **Phase 0A — MCP is the Default**: Always mention MCP source pulling (Notion, Slack, Figma, Glean, Granola) as the primary option for importing research. Users shouldn't need to export and drop files — they can give links and Claude pulls directly.

- **Phase 0B — Figma Requires Specific Nodes**: `get_design_context` needs a specific component/layer node URL, not a top-level file link. Always ask for a link to a specific component (button, card, etc.). Offer three paths: design system library, feature Figma files, or skip/derive later.

- **Large Files with Base64**: Google Docs exported as .md often contain embedded base64 images (200KB+). Strip base64 data before saving to `1. Research/`. Keep alt text and captions.

- **Interview Questions 10 & 13**: These are too broad for single answers. Q10 (solution overview) should be workstream-by-workstream. Q13 (what are we building) should be component-by-component. Ask for one at a time, then "what's next?" until done.

- **Quorum Checkpoint**: Before starting the product interview (Phase 1), pause and assess research coverage: problem evidence, quantitative data, user quotes, competitive context. Call out gaps explicitly. Let the user decide whether to add more or proceed.

- **PRD Edits Before Notion**: Always show the complete PRD and ask for edits BEFORE publishing to Notion. Don't rush from draft to publish.
