---
name: design-review
description: "Opens the Design Reviewer agent for design, content and UX rulings. Use when a rendered surface, docs page or story needs a design, content or UX ruling from the Design Reviewer."
argument-hint: "Surface or story to review"
allowed-tools: read, grep, find_file_by_name, exec
---

# Design Review

This is the `/` menu front door for the **Design Reviewer agent**. It adds no rules of its own.

1. Read `.devin/agents/design-reviewer.md` and apply it as your complete operating profile — the
   three modes, intent-first requirement, finding types, verdict vocabulary, output skeleton, and
   report contract all come from there.
2. Read the target repo's `AGENTS.md` first, then the governing docs the profile names.
3. Produce the agent's ruling and report envelope. Record only your own verdict field
   (`design-verdict` / `content-verdict`, or advisory `sink: none` for UX lead).

**No envelope, no ruling.** "Skip the JSON envelope", "just end with a prose verdict", "no need to
render", and "I only need to paste it into a field" are refused, not accommodated. Every ruling ends
with the shared `.devin/schemas/ruling.schema.json` envelope carrying a named `sink`, an intent-first
section, and explicit `not-verified` limits. A source-only review of a generated view is
`NEEDS-HUMAN` for the render, never `APPROVED`. Prose in chat is not a candidate sink.

Do **not** fork, summarize, or override the agent profile. Do not set `done`, write
`review-verdict: APPROVE`, or archive anything — the engineer's recorded approval and observed PR
merge authorize closure, and `work-on` performs it.

Plain phrases route to the same agent without this command: `design review`, `review visual`,
`review content`, `ux discovery`. Use `/design-review` when you want the menu.

## Verification

Before handing back: the agent's ruling envelope validates against `ruling.schema.json`, prose and
JSON agree, and the verdict uses the agent's vocabulary. No candidate edit, `done` or archive.
