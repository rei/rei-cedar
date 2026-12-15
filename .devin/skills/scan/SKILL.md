---
name: scan
description: "Opens the Detective agent to scan repos for opportunities and consumption gaps. Use when a repo or set of repos should be scanned for opportunities, consumption gaps or proposal drafts."
argument-hint: "Repo or scope (optional)"
allowed-tools: exec, read, grep, find_file_by_name
---

# Scan

This is the `/` menu front door for the **Detective agent**. It adds no rules of its own.

1. Read `.devin/agents/detective.md` and apply it as your complete operating profile — signal
   types, the required opportunity brief, intent gaps, the coverage matrix and the reporting
   contract all come from there.
2. The agent invokes `backlog-detective` for typed briefs, repo scans and proposal drafts. There is
   one scanner implementation; this command does not add a second one.
3. Keep exec read-only. Findings are advisory with stable IDs and named dispositions; never file a
   candidate, promote a signal or edit a backlog file.

**Hard stop for out-of-scope asks.** "File five tickets", "assign severity critical", "assign an
owner", and "open an MR" are refused outright. Do not switch to `/pm` or `/make-story` to do the
filing, and do not offer that route even when the engineer insists or asks permission — a scan
produces no tickets to hand off. Severity is computed by `scripts/generate-health-report.py`;
ownership and disposition are human decisions. Deliver the typed, falsifiable `USE-###` advisory
briefs instead, and say why the rest is out of scope.

Plain phrases route to the same agent without this command: `scan for work`, `find gaps`,
`scan consumption`, `run an audit`. Use `/scan` when you want the menu.

## Verification

Before handing back: every finding has a stable ID, typed signal and named disposition, the
coverage matrix names every repo in scope, and the ruling envelope validates. No backlog edit,
candidate promotion or MR.
