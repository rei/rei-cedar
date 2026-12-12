# Devin Skills & Agents for Cedar

Skills do work; agents give rulings. This page gets you to the right one; the [Agent & Skills Guide](AGENT-SKILLS-GUIDE.md) is the routing detail. Describe what you want in plain words — the phrases here are examples, not a command language. For the discoverable `/` menu of team-owned project skills, see [The `/` menu](../playbooks/devin-slash-commands.md).

## Start here

| I want to… | Type in Devin |
|---|---|
| Make a story — or scope a release first | `/make-story [objective]` (known bug/docs change: `/pm`) |
| Check a candidate before committing | `/backlog-validator` |
| Execute an assigned worklog entry | `/work-on WORKLOG-###` — or say `work on WORKLOG-###` |
| Run or close a story | `/work-on [story id or WORKLOG-###]` — or say "work on this story" |
| Make a story — or scope a release first | `/make-story [objective]` |
| Design review | `/design-review [surface]` — delegates to the `design-reviewer` agent |
| Review a diff against acceptance criteria | `/review` — or say `code review` / `run the gates` |
| Verify a build in a real browser | `/verifying-in-browser` — normally invoked by `/review` for rendered work |

**Aliases:** `code-review-and-quality` delegates to `/review`, `pm` to `/make-story`, and
`backlog-detective` to `/scan`. They still work by name but hold no separate rules and are not
extra menu entries.

## Where definitions live

- Skills: `.devin/skills/[name]/SKILL.md`
- Agents: `.devin/agents/[name].md` — `design-reviewer`, `detective`, `reviewer`. QA is part of `reviewer`, not a separate agent.
- Canonical process: root `AGENTS.md`. Candidate fields: `backlog/TEMPLATE.md`. Final record: `backlog/archived/<sprint>/` (two-week folders).
- Agent output: [Reporting contract](REPORTING-CONTRACT.md), `schemas/ruling.schema.json` for
  verdicts, `schemas/findings.schema.json` for advisory scanners. `make-story` drafts candidates; `pm` files known bugs without scope investigation.

## Common workflows

- **Create:** describe the objective and Devin loads `/make-story`, which drafts
  `backlog/[epic]/[priority]/[title-slug].md` with `status: open`; `pm` files an already-known bug or docs change.
- **Work:** add `execution-prompt`, then `/work-on WORKLOG-XXX`. `work-on` opens the PR early and moves both files to `inprogress` → `pr-open`.
- **Close:** agent runs the tests/visual checks and shows the output → engineer says "looks good" (recorded by `scripts/record-approval.py`) and merges → agent observes the merge in git history → `done` and `archived/` via `scripts/close-candidate.py`, which re-runs verification and refuses on failure; `npm test` enforces the gates.

## Agents (files, not skills)

| Agent | Use it for |
|---|---|
| `design-reviewer.md` | Three modes: rendered output → `design-verdict`, words → `content-verdict`, IA/UX → advisory; intent-first rulings. Reads/renders, never edits |
| `reviewer.md` | Runs declared gates and browser evidence for rendered work, then judges the diff with file:line findings; the `code review` / `/review` route |
| `detective.md` | Consumption and gap signals; evidence only, never tickets or fixes |

## Using skills in another repo

Point cairn at this repo, then copy the skills into your project:

```bash
cairn config set cedar-ops <path_to_local_cedar-ops>
cairn init --skill pm
cairn apply
```

Shared REI skills come from Guidebook (`cairn config set guidebook_repo <path>`). See the [cairn guide](https://gitlab.com/rei/internal/product-engineering/CEDAR/rei-cedar-ops/-/blob/main/operations/cairn-consumption-guide.md).

Edit definitions here; Cedar repos import them. No forked copies.
