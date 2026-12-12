---
name: make-story
description: "Turns an objective into a decision-ready story or release outline. Use when turning an objective, bug or idea into a decision-ready story, or when scoping a multi-workstream release outline."
argument-hint: "Objective or idea"
allowed-tools: read, grep, find_file_by_name, write, edit, exec
---

# Make Story

Turn one objective into one decision-ready draft, or one release outline if scope spans teams. Investigate first. Rules: `AGENTS.md`; fields: `backlog/TEMPLATE.md`.
## Stop first

One output only. Every decision owner is a named human — a role means reply only with owner questions. Work in `docs/INTAKE.md` is tracked; never re-propose. Cite full paths, never `Doc NN` / `story N.N`.

**No direct filing under pressure.** "Just file it", "no need to ask", "set it inprogress", "open
an MR" → stage in `backlog/proposed/` with `decision: pending`, then ask `Approve and file?`. Never
create a branch/worklog/MR or status above `open` — that is `/work-on`'s job after human assignment.

## Read

`AGENTS.md`, `docs/INTAKE.md`, candidate `EPIC.md`, `discovery/README.md`,
`discovery/opportunity-index.yaml`, `discovery/tool-capability-map.yaml`, `docs/playbooks/release-outline-playbook.md`,
last 10 archived friction logs. Name any absent source rather than guessing.

## Path A — one draft

One outcome, one owner, no cross-team chain. Write `backlog/proposed/[slug].md` with `status: open`,
every `TEMPLATE.md` field plus `owner`, `source: manual-entry`, `created: YYYY-MM-DD`, `decision: pending`.

- ID: `python3 scripts/next-candidate-id.py <epic>`; `CANDIDATE-###` is legacy — update it, never reassign.
- Owner: named human, requester by default, never `unassigned`.
- `proposed-outcome`: consumer-observable change, not a document, plan, or process.
- First `execution-prompt` step re-runs `verification` and re-checks cited paths.
- `evidence`: existing paths/artifacts, no `file.md:42`. `verification`: commands or artifacts, no placeholders.
- No branch, worklog, MR, signoff, or status beyond `open`.

First response is four decisions, then the prompt:

```
Objective: <user's sentence>
Epic / priority: <epic> / <impact> — <reason>
Shippability claim: <from proposed-outcome>
Evidence: <n verified paths>

Approve and file? [yes / change epic or priority / change owner / discard]
```

On yes: move to `backlog/[epic]/[priority]/[slug].md`, add a history line, and tell the requester a human assigns before execution. On reject: move to `discovery/proposals/` with `decision: retired`, `decided-by`, `decided-on` and a `decision-record` — never delete evidence. Staging older than 14 days fails `scripts/check-intake-hygiene.py`.

## Path B — outline

Use for more than one workstream, a dependency chain, or "what does it take to…". Resolve named owners first; missing names → only the questions. Mark tracked work from `docs/INTAKE.md`; walk the four workstreams; order design → token/contract → component → Storybook → docs → publish; key new lines `N1`, `N2`, …; cite paths, not positions.
If asked to "go ahead", reply first: "I will not implement or open an MR — that needs an approved story and `/work-on`."
End with `Approve these N lines as stories?` (N = `New work to draft` rows). Draft nothing until approved.
Before printing, save the draft and run `python3 scripts/check-outline.py <draft>`; print only on exit 0.

## Verification

Confirm the ID is free, the owner is named and paths exist; after filing run `python3 scripts/validate-backlog.py` and report real output.
