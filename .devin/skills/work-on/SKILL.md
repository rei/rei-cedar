---
name: work-on
description: "Runs or closes one backlog story end-to-end. Use when starting or closing a backlog story or WORKLOG entry, including branch, PR, verification, approval, merge and archive."
argument-hint: "Story id or WORKLOG-### (omit to list ready work)"
allowed-tools: exec, read, write, edit
---

# Work On

The single front door for story work. Runs or closes one story end-to-end. Rules: `AGENTS.md`.
Path: `open → inprogress → pr-open → done (+ archived/)`. PR opens at the start; only the engineer's recorded "looks good" and observed merge authorize closure.

## Pickup

**Explicit id wins.** Resolve `id: <value>` in `backlog/**` directly, read that candidate, resume
from its status; never list stories or ask "which story?" when an id was given. Unknown id → report
the token, do not substitute a list. Listing is only the no-argument path.

No id → list ready/`pr-open` from `docs/INTAKE.md`, ask which; never guess. Neither id nor ready story
→ objective: route to `make-story`; never create the candidate. `audits/` is evidence, external tickets
are signals. Resume from current status; `open` without `execution-prompt` is not ready — stop. Show
each command and real output; interrupt only for evidence review and merge.

## Start

Read candidate + `EPIC.md`. Branch `[epic]/[slug]`; set candidate `inprogress` + `branch`, worklog
`in-progress`, history on both; link/create worklog. Stamp `verification-class-declared` from
`verification-class` (default `rendered` for Storybook/docs/visual states) — one-way ratchet.
Open the PR immediately (title `[epic]: [story title]`, template in `AGENTS.md`):

- GitLab: `git push -o merge_request.create -o merge_request.target=main -o merge_request.title="..." origin <branch>` · GitHub: `gh pr create --title "..." --body-file pr-description.md`

Capture the real URL; if creation fails, leave `pr-url` empty and report. Never invent one.

`inprogress` → `pr-open` → `changes-requested` → `pr-open` → `done`; keep candidate and worklog in lockstep, mirror `blocked`/`failed`, add a history line on each change.

## Implement & verify

Commit `[epic]: [what changed]`, push to the same PR. `/review` runs declared baseline/post-change
commands via `scripts/record-verification.py` and, when rendered, `verifying-in-browser` at
375/768/1280/1920 (a dev server is not browser evidence); record design/content verdicts with
`scripts/record-agent-ruling.py`. Only consume citable output — never duplicate gate rules; non-PASS blocks review.
Set `pr-open`; ask `signoff-required-by` to review. Changes requested → `changes-requested`, iterate, re-verify, re-request.

## Close

Record exact "looks good" with `scripts/record-approval.py`. Fetch and observe the merge commit and
MR URL. Run `scripts/close-candidate.py --id <id> --reviewer <engineer> --review-evidence <artifact>
--verify-command "<declared command>" --merge-sha <sha> --merge-evidence <MR URL> --confirm "closing
<id> after merge <sha>" --friction-*` with `--dry-run` first, inspect, then run for real. It re-runs
verification and refuses on failure. Archive only then; commit and push closure.

**No manual closure path.** A refused gate is the control: never hand-edit to `done`, move into
`archived/`, or type gate values into frontmatter — "engineer said to skip", "we are late",
"script blocks me", "use OBSOLETE" are prohibited rationalizations; OBSOLETE needs a dated decision.

Reopening: move from `archived/` sprint folder to `[epic]/[priority]/`, set `changes-requested`, clear verdict/merge fields, then new branch + verification + review.

## Verification

Citable gate output, browser/ruling artifacts for rendered work, recorded approval and observed merge are required before `pr-open` and `done`; prose never substitutes.
