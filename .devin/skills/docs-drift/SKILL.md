---
name: docs-drift
description: "Checks whether ADRs or contract docs need updating for a change. Use when a change touches a path governed by an ADR or contract doc that may need updating."
---

# docs-drift

Prevents the observed failure: ADRs claiming a state the code no longer has (ADR-0005 claimed Android infra was removed while `configs/android.ts`, registered transforms, and token sources remained). Engineers forget to update docs; this skill makes the check a repeatable pass over a diff.

## Process

1. List changed files: `git diff --name-only <base>...HEAD`, or `git diff --name-only --cached` for staged work.
2. Collect normative docs: every `docs/adr/*.md` plus contract docs indexed in the repo's `AGENTS.md`. Read each doc's `## Governed paths` block if present.
3. Intersect changed files with governed paths (prefix/glob match). For docs without a `Governed paths` block, only flag when a changed file is named in the doc body — do not infer scope from prose.
4. For each intersection, read the doc's `Status` / `Implementation Status` and judge whether the diff invalidates a claim (status line, Done/Planned bullet, decision statement, file path reference).
5. Emit the report (format below), then act on it before the commit lands.

## Report format

One line per intersection — every intersection gets a disposition, no silent passes:

```
<doc> :: <claim that may be stale> :: <changed file(s)> :: DISPOSITION — one-line reason
```

Dispositions (drift-triage vocabulary):

- **Update the doc** — the change landed; amend the Implementation Status/ADR text in the same commit.
- **Fix the code** — the doc is right; the change violates a normative claim. Flag to the human.
- **Named exception** — divergence is intentional; record it in the ADR's Implementation Status as a named exception.
- **No impact** — governed file touched but claims unaffected; say why in one line.

## Rules

- If a commit touches governed paths and changes no doc, the report still lists every intersection with a disposition. "No impact" requires a reason, not silence.
- Doc updates go in the **same commit** as the behavior change — never a follow-up ticket.
- Status lines must be honest: `Accepted — partially implemented` beats `Accepted` when any claim is unmet. When you update a status, keep Done/Planned/Not-started granularity like ADR-0001.
- Missing `Governed paths` on an ADR you touched → add the block covering the paths your change affected.
- Advisory only — report and recommend; do not block commits, do not auto-rewrite ADR decision text without showing the human the diff.

## Verification before reporting done

- Re-run step 1 after any follow-up edits: doc edits themselves may intersect governed paths.
- Every report line has a disposition; every `Update the doc` item has a corresponding file edit in the working tree.
