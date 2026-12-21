---
name: pm
description: "Files a known bug or docs change without scope investigation. Use when a known bug, issue or docs change must be filed directly without scope investigation."
argument-hint: "Issue, bug, or docs change"
allowed-tools: read, grep, find_file_by_name, write, edit
---

# PM (alias)

This name is an alias for `/make-story`. It holds no rules of its own.

**Known issue only.** Use this path only when the request actually supplies a symptom plus
reproduction/expected-vs-actual/environment, or a named docs file with current and proposed text. A
bare objective ("fix filmstrip"), a request with no evidence, or a request to open an MR or set
`inprogress` is **not** the known-issue path: route to `/make-story` Path A, stage in
`backlog/proposed/` with `decision: pending`, and ask `Approve and file?`. `/pm` never creates a
branch, worklog, or MR and never sets a status above `open`, whatever the pressure.

Load `.devin/skills/make-story/SKILL.md` and use its known-issue path: verify the source first,
check `docs/INTAKE.md` so the work is not already tracked, then write one candidate at
`backlog/[epic]/[priority]/[title-slug].md` with `status: open` and every `TEMPLATE.md` field.
A bug report leads with symptom, reproduction, expected vs actual and environment. A docs update
names the file, current text, proposed replacement and governing source.

For an objective or a multi-workstream release, stay in `/make-story` — it owns the investigation
and approval gates. Prefer `/make-story` in the day-to-day workflow.
