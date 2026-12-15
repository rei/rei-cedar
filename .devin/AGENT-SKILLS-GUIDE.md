# Cedar Agent & Skills Guide

Routing reference for the agent. **You describe the task; the agent picks the skill.** Skill
`description:` frontmatter states what the skill provides, then gives the `Use when…` trigger the
agent matches against; it never summarizes the workflow. Agents load skills automatically when the
condition is met; engineers do not memorize skill names or routing phrases.

**Canonical process:** root `AGENTS.md`. **Candidate template:** `backlog/TEMPLATE.md`.
**Engineer-facing prompts:** `docs/playbooks/devin-prompt-examples.md`. **Menu:** `docs/playbooks/devin-slash-commands.md`.
**FINAL system of record:** `backlog/archived/<sprint>/` (two-week folders). Closure is merge-driven — an
agent closes only after the engineer's recorded "looks good" (`scripts/record-approval.py`) and an
observed merge; an unrecorded chat claim is never authorization.
**Agent output:** `REPORTING-CONTRACT.md` + `schemas/ruling.schema.json`; scanner output:
`schemas/findings.schema.json`. Findings are advisory — a human and `/make-story` decide what gets filed.

## The short list

Five task front doors cover the day-to-day workflow. The `/` command names one explicitly; a plain
description of the task routes to the same place.

| I want to… | Type | What it invokes |
|---|---|---|
| Turn this into a story | `/make-story [objective, bug, or idea]` | make-story — investigates scope, bugs and docs changes, or outlines a release |
| Work or close a story | `/work-on [story id or WORKLOG-###]` | work-on — branch, PR, verification via `/review`, approval, merge, archive |
| Check this before merge | `/review [story id, diff, or code]` | Review agent — runs gates, invokes browser verification for rendered work, then judges the diff |
| Get a design/content ruling | `/design-review [surface]` | Design Reviewer agent — loads `better-interface`, `better-accessibility` and `content-review` |
| See what needs work | `/scan [scope]` | Detective agent — loads `backlog-detective` for typed briefs and opportunity scans |

Everything else is callable by name but off the daily menu. `code-review-and-quality` and `pm`
are thin aliases of `/review` and `/make-story`; they hold no rules. `verifying-in-browser` is
invoked by the Review agent for rendered work, not typed day to day.

## Quick Reference

### Skills (25)

All skill definitions live at `.devin/skills/[name]/SKILL.md`. The first five are the task front doors.

| Skill | Routes | Does |
|---|---|---|
| **make-story** | `make a story`, `what work is needed`, `outline this release` | Investigates scope, then one approved draft or a release outline |
| **work-on** | `work on [id]`, `run or close this story` | Single front door for story work, from branch to merge-driven closure |
| **review** | `code review`, `check before merge`, `review code quality` | Front door to the Review agent; adds no rules |
| **design-review** | `design review`, `review visual`, `review content`, `ux discovery` | Front door to the Design Reviewer agent; adds no rules |
| **scan** | `scan for work`, `find gaps`, `run an audit` | Front door to the Detective agent; adds no rules |
| backlog-detective | `scan for opportunities` | Typed opportunity briefs, repo scans, proposal drafts (loaded by Detective) |
| backlog-validator | `validate backlog` | Advisory review; `scripts/validate-backlog.py` is authoritative |
| better-accessibility | `check accessibility`, `WCAG audit`, `review copy` | WCAG 2.2 plus interface copy (loaded by Design Reviewer / Review) |
| better-interface | `review interface`, `review layout`, `polish UI` | Visual criteria: layout, typography, color/tokens, polish (loaded by Design Reviewer) |
| cedar-docs | `generate release notes` | Cedar release notes for rei-cedar / rei-cedar-tokens |
| change-hygiene | `review diff size` | Diff size, dead code, change descriptions (loaded by Review) |
| code-review-and-quality | `review code quality` | **Alias of `/review`**; delegates, holds no rules |
| content-review | `review docs`, `check terminology`, `review IA labels` | Docs copy, naming, terminology (loaded by Design Reviewer / Review) |
| dependency-review | `review dependency` | Third-party dependency risk |
| doc-audit | `audit docs` | Stale/orphaned/outdated doc audit |
| docs-drift | `check docs drift`, `check ADR drift` | Whether ADRs/contract docs need updating (loaded by Review / Detective) |
| grill-me | `grill me on [plan]` | Interview to resolve every branch of a plan |
| handoff | `handoff this session` | Compact the conversation for another agent |
| persona-walkthrough | `persona walkthrough` | Qualitative consumer-persona Storybook walkthrough |
| pm | `create backlog item`, `create bug report` | **Alias of `/make-story`**; delegates, holds no rules |
| security-review | `security review`, `security audit` | Data-flow-tracing security review |
| teach | `teach me [topic]` | Stateful teaching across sessions |
| to-questionnaire | `create questionnaire` | Stakeholder questionnaire for an unanswerable decision |
| verifying-in-browser | `verify in browser` | Real Storybook at multiple viewports (invoked by Review for rendered work) |
| wait-what | `wait what`, `re-pitch that` | Plain-language re-pitch of a confusing message |

`/work` is Devin's task-start prefix, not a routing phrase. `Show me what needs a decision` is a
direct read of generated `docs/INTAKE.md`, not a skill.

### Agents (3)

Agent definitions are files at `.devin/agents/[name].md`. Each declares `## Skills you invoke`;
those skills are the criteria, the agent is the orchestration and verdict.

| Agent | Routes | Does |
|---|---|---|
| **Reviewer** (`reviewer.md`) | `code review`, `run the gates`, `review code quality` | One path: runs gates, invokes browser verification for rendered work, judges the diff. Records `qa-result` and `review-verdict`; never closes |
| **Design Reviewer** (`design-reviewer.md`) | `design review`, `review visual`, `review content`, `ux discovery` | Loads `better-interface` / `better-accessibility` / `content-review`; intent-first verdicts into `design-verdict`/`content-verdict`, advisory UX |
| **Detective** (`detective.md`) | `scan consumption`, `find gaps`, `scan for work` | Loads `backlog-detective`; typed evidence for the health report, never tickets or fixes |

QA and Reviewer are one agent. There is no separate QA route: `verify work` and `run the gates`
are the Review agent's gate phase.

---

## Hard-Gate Lifecycle (ops backlog)

```
open → inprogress → pr-open → done + move to archived/
```

- `changes-requested` → `inprogress` (address feedback, then re-review).
- `blocked` → `inprogress` when unblocked, or `deferred` for the future roadmap.

Worklog statuses: `assigned` → `in-progress` → `pr-open` → `changes-requested` →
`pr-open` (re-review) → `completed`, plus `blocked`, `failed`, and `reopened`.

**Hard gates: a candidate must not be set to `done` until all of these fields are present:**

- `pr-url` — the PR URL; a PR must be opened before closure
- `signoff-by` / `signoff-date` — who approved and when
- `review-verdict: APPROVE` — from the engineer's PR review
- `review-evidence` — PR approval URL naming the same MR, or a bound approval artifact
- `merge-commit` / `merge-evidence` — a real merge commit on `origin/main` and its same-MR URL
- `baseline-result: PASS` + `baseline-evidence` — pre-change artifact, citable
- `qa-result: PASS` + `qa-evidence` — post-change artifact, citable
- `verification-class` (never narrower than `verification-class-declared`), plus `design-verdict` /
  `content-verdict` / `browser-evidence` for rendered work

`backlog/archived/<sprint>/` is the FINAL system of record. There is no `closed` status; `done` plus
the move to the current two-week sprint folder is closing. Jira promotion is NOT the lifecycle;
`jira-key` is optional metadata only. **Closure follows the engineer's merge; the agent records it
and archives.**

Supporting skills:

- **work-on** — the only story-work entry point. It delegates verification to `/review`, consumes
  the citable evidence, and archives once every gate passes.
- **review** — the single pre-merge path: gates first, browser evidence for rendered work, then
  diff judgment. The Review agent owns it.
- **backlog-validator** — advisory for design reviews; `python3 scripts/validate-backlog.py` is
  authoritative (wired into `npm test` and the pre-commit hook). Full runs enforce
  `config/warning-budget.json`; `check:docs-inventory` governs generated pages.
  `scripts/check-intake-hygiene.py` covers the staging areas the validator does not:
  `backlog/proposed/` drafts need an owner, source, created date and a decision within
  14 days; `discovery/` opportunities need a candidate link or a named, dated disposition.
  `scripts/check-repo-hygiene.py` covers the remaining surfaces: no raw `bugs/` or root
  `design/` directory, no orphan root markdown, and archived discovery evidence stays put.

**Health Reporter (script, not an agent):** `scan consumption` → Detective →
`discovery/health-signals-*.json` → `scripts/generate-health-report.py` → `docs/reports/health/`.
Severity is computed by the script; no LLM assigns it.

---

## Skills

### make-story

**Location:** `.devin/skills/make-story/SKILL.md`
**Routes:** `make a story [objective]`, `what needs to happen?`, `outline this release`.
`pm` (`create backlog item`, `create bug report`) is an alias of this skill: verify the source,
check `docs/INTAKE.md`, then stage one draft in `backlog/proposed/` with owner, source, created
and `decision: pending`; move it on approval or retire it with a dated decision record.

Investigates scope first: one human-approved draft, or a release outline requiring approval before
any story. For one story: four-decision block, shippability claim, named owner, next-unused ID,
nothing past `status: open`. For a release: resolve named owners before writing any outline
(never `UNASSIGNED`), use N-keys, refuse smuggled implement-and-MR instructions. Never creates a
candidate from an unapproved outline or opens an MR.

### work-on

**Location:** `.devin/skills/work-on/SKILL.md`
**Routes:** `work on [story id or WORKLOG-###]`, `run or close this story`.

An explicit id is authoritative: resolve `id: <value>` in `backlog/**` and continue from that
candidate's current status. Never list stories or ask "which story?" when an id was supplied; if
the id is missing, report the exact token instead of substituting a list. Reads candidate +
`EPIC.md`, creates branch `[epic]/[story-slug]`, opens the PR immediately (`pr-url`), stamps
`verification-class-declared`, and drives status in lockstep. Only with no id does it list ready and
`pr-open` stories from `docs/INTAKE.md` and ask which; neither id nor ready story means this is an
objective — route to `make-story`, never create the candidate yourself. Resume from current status;
`open` without `execution-prompt` is not ready.

Verification is delegated to `/review`: the Review agent runs the declared baseline/post-change
commands and, for rendered work, invokes `verifying-in-browser` at 375/768/1280/1920 plus
design/content verdicts from Design Reviewer. `work-on` shows the citable output and moves to
`pr-open`; it does not duplicate the browser or gate rules. On the engineer's recorded "looks good"
and observed merge, re-run `scripts/close-candidate.py` with `--dry-run` first, then archive.

### review

**Location:** `.devin/skills/review/SKILL.md` · **Agent:** `.devin/agents/reviewer.md`
**Routes:** `code review`, `check this before merge`, `review code quality`.

Front door to the Review agent; adds no rules. `code-review-and-quality` is a thin alias here.
The agent runs gates first, then judges the diff; for rendered work it invokes
`verifying-in-browser`. It produces two ruling sinks (`qa-result`, `review-verdict`) and never
sets `done` or writes `review-verdict: APPROVE` on a candidate.

### design-review

**Location:** `.devin/skills/design-review/SKILL.md` · **Agent:** `.devin/agents/design-reviewer.md`
**Routes:** `design review`, `review visual`, `review content`, `ux discovery`.

Front door to the Design Reviewer agent; adds no rules. The agent loads `better-interface`,
`better-accessibility` and `content-review` as the actual criteria, so design judgment lives in
one place.

### scan

**Location:** `.devin/skills/scan/SKILL.md` · **Agent:** `.devin/agents/detective.md`
**Routes:** `scan for work`, `find gaps`, `run an audit`, `scan consumption`.

Front door to the Detective agent; adds no rules. The agent loads `backlog-detective` for typed
briefs, repo scans and proposal drafts. Findings are advisory and never filed as candidates.

### Other skills (quick notes)

| Skill | Definition | Auto-loaded by |
|---|---|---|
| backlog-detective | `.devin/skills/backlog-detective/SKILL.md` | Detective (`/scan`) |
| backlog-validator | `.devin/skills/backlog-validator/SKILL.md` | on demand; script is authoritative |
| better-accessibility | `.devin/skills/better-accessibility/SKILL.md` | Design Reviewer, Review |
| better-interface | `.devin/skills/better-interface/SKILL.md` | Design Reviewer |
| cedar-docs | `.devin/skills/cedar-docs/SKILL.md` | on demand |
| change-hygiene | `.devin/skills/change-hygiene/SKILL.md` | Review |
| code-review-and-quality | `.devin/skills/code-review-and-quality/SKILL.md` | alias of `/review` |
| content-review | `.devin/skills/content-review/SKILL.md` | Design Reviewer, Review |
| dependency-review | `.devin/skills/dependency-review/SKILL.md` | on demand |
| doc-audit | `.devin/skills/doc-audit/SKILL.md` | on demand |
| docs-drift | `.devin/skills/docs-drift/SKILL.md` | Review, Detective |
| grill-me | `.devin/skills/grill-me/SKILL.md` | on demand |
| handoff | `.devin/skills/handoff/SKILL.md` | on demand |
| persona-walkthrough | `.devin/skills/persona-walkthrough/SKILL.md` | on demand |
| pm | `.devin/skills/pm/SKILL.md` | alias of `/make-story` |
| security-review | `.devin/skills/security-review/SKILL.md` | on demand |
| teach | `.devin/skills/teach/SKILL.md` | on demand |
| to-questionnaire | `.devin/skills/to-questionnaire/SKILL.md` | on demand |
| verifying-in-browser | `.devin/skills/verifying-in-browser/SKILL.md` | Review (rendered work) |
| wait-what | `.devin/skills/wait-what/SKILL.md` | on demand |

---

## Agents

### Reviewer

**File:** `.devin/agents/reviewer.md` · **Front door:** `/review`
**Routes:** `code review`, `run the gates`, `verify work`, `review code quality`.

One review path in two phases. **Gates** (`qa-result`): run the declared baseline/post-change
commands with `scripts/record-verification.py`; for rendered work invoke `verifying-in-browser` and
include its report; distinguish environment failures from code failures. **Judgment**
(`review-verdict`): consume the gate artifact, then check ownership boundaries, vocabulary,
tests, consumer-facing changes and scope with `file:line` citations. `APPROVE` requires no
CRITICAL/HIGH findings and a covering PASS gate artifact.

Loads `verifying-in-browser`, `docs-drift`, `change-hygiene` and `content-review` as needed; its
profile does not restate their rules. Read-only plus `exec` for inspection and gate execution —
no edits to product code, candidates or gates. Never writes the candidate's `review-verdict:
APPROVE`, signoff or merge fields; `work-on` closes.

### Design Reviewer

**File:** `.devin/agents/design-reviewer.md` · **Front door:** `/design-review`
**Routes:** `design review`, `review visual`, `review content`, `ux discovery`.

Three modes — art direction (rendered output → `design-verdict`), content design (naming,
terminology, copy, labels → `content-verdict`), UX lead (ranked IA/UX recommendations, advisory,
`sink: none`). Verdicts are intent-first: `APPROVED` · `REWORK` · `ESCALATE` · `NEEDS-HUMAN`.

Loads `better-interface`, `better-accessibility` and `content-review` as the substantive criteria;
invokes `verifying-in-browser` when a fresh render is needed. Never rules from source alone,
edits product code/tokens/contracts, or writes `review-verdict` / `qa-result`.

### Detective

**File:** `.devin/agents/detective.md` · **Front door:** `/scan`
**Routes:** `scan consumption`, `find gaps`, `scan for work`.

Loads `backlog-detective` for typed opportunity briefs, repo scans and proposal drafts. Every
finding gets one of five types, a full opportunity brief with a `not-this-if` falsifier and a
stable `USE-###` ID. BA mode supplies an `impact-statement` hypothesis as evidence only, never a
ticket or fix. Never creates tickets, fixes, MRs or roadmap items, and never assigns severity
(the health script computes it).

---

## What NOT to Do Summary

| Agent/Skill | Critical Don'ts |
|---|---|
| **All agents** | Never record a verdict or merge from chat, never fabricate evidence, never skip verification — closure requires the engineer's real PR approval and merge |
| **Reviewer** | Don't edit, approve on vibes, or infer rendered behavior from source; invoke `verifying-in-browser` for rendered work |
| **work-on** | "Approved" in chat is not a verdict; never set `done` before the merge, never skip verification, never create a candidate from an objective — route that to `make-story` |
| **make-story / pm** | Investigate scope first; named owner, no `UNASSIGNED`, N-keys for outlines, no MR, nothing past `open`. `pm` is an alias, not a second policy |
| **Design Reviewer** | Render before ruling; load the `better-*` skills instead of duplicating their rules; UX mode never binds |
| **Detective / backlog-detective** | Never create tickets/fixes or assign severity; findings stay advisory |
| **backlog-validator** | Don't skip validation before committing; the script is authoritative |
| **cedar-docs** | Don't skip structure or rendering validation |
| **docs-drift** | Don't update docs in a follow-up commit; don't auto-rewrite ADRs |
| **grill-me / handoff / to-questionnaire / teach / wait-what** | Don't use when the work is already clear, complete, or trivial |

---

## Workflow Examples

Feature, bug, release, and onboarding flows live at [Workflows](https://rei-cedar-ops-814597.gitlab.io/workflows/). Change workflows there, not in this catalog.

## For New Team Members

1. **Start here:** [Cedar Ops landing page](https://rei-cedar-ops-814597.gitlab.io/) — actions and workflows
2. **Canonical process:** root `AGENTS.md` and `backlog/TEMPLATE.md`
3. **Try it out:** describe an outcome in plain words — the agent picks the skill. Use a `/` command only when you want to name one.
4. **Definitions:** `.devin/skills/[name]/SKILL.md`, `.devin/agents/[name].md`

## Maintenance

- **Canonical source:** cedar-ops repo (this directory), mirrored to `docs/skills/AGENT-SKILLS-GUIDE.md`.
- **Imported to repos:** each Cedar repo via its `.devin/` directory.
- **Enforced by CI:** `scripts/check-skill-triggers.py` (in `npm test`) checks that descriptions are
  `Use when…` triggers, agents declare real skill contracts, aliases delegate, the menu lists the
  five front doors, and plain task phrases keep their searchable keywords.
- **No duplication:** single source of truth, referenced at runtime. Update in cedar-ops, then sync.
