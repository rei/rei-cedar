---
name: backlog-validator
description: "Checks candidate structure and backlog rules before commit. Use when reviewing candidate structure or backlog rules in AGENTS.md before committing."
allowed-tools: read, grep, find_file_by_name, exec
---

# Backlog Validator

Advisory validation of the Cedar ops backlog against `AGENTS.md`. For authoritative validation, run `python3 scripts/validate-backlog.py` (wired into `npm test` and CI) — it fails on any structural or gate violation. Use this skill for design-time review and explaining fixes.

## When to Invoke

- Creating or modifying candidates in the ops backlog
- Before committing changes to `backlog/`
- Moving candidates between directories or updating status
- Reviewing whether an item is ready for `done`

## Validation Rules

These checks mirror root `AGENTS.md`; they are advisory. `scripts/validate-backlog.py` is authoritative and `npm test` runs it.

### Directory Structure
- Epic-based directories only (no flat `candidate/` directory — it does not exist)
- Active epics: storybook, figma-to-cedar-migration, cedar-guidance-cli, design-guidance-site, component-verification, shared-knowledge-layer, ai-operations, accessibility, operations-infrastructure. Retired: mixin-migration, v18-release — no live directory; guide archived at `backlog/archived/epics/<epic>/EPIC.md` with `status: done`
- Each active epic has `critical/`, `high/`, `medium/`, `low/` and an `EPIC.md`
- Also present: `proposed/`, `gated/`, `deferred/`, `archived/` (one `sprint-YYYY-MM-DD/` folder per two-week window; notes in `README.md`)

### Filename Format
- `[title-slug].md` (lowercase, hyphens, no spaces); no priority/epic/ID prefix
- ID lives only in YAML frontmatter

### Status Values (file-type scoped)
- Candidate: `open | inprogress | changes-requested | pr-open | blocked | done | deferred`
- Worklog: `assigned | in-progress | changes-requested | pr-open | completed | blocked | failed | reopened`
- Invalid everywhere: `proposed`, `in-review`, `approved`, `closed`

### YAML Frontmatter
- Exactly one leading `---`; parseable as a single YAML document; no duplicate keys
- `impact` is the priority enum (`critical | high | medium | low`); the prose field is `impact-statement` (never a second `impact`)
- Required for all candidates: id, title, type, status, source, roadmap-outcome, confidence, impact, impact-statement, complexity, problem, evidence, proposed-outcome, acceptance-criteria, signoff-required-by
- `execution-prompt` is required for any status beyond `open`
- Hard gates before `done`: `pr-url`, named `signoff-by`, `signoff-date`, `review-verdict: APPROVE`, bound review/merge evidence, `verification-class` (not narrower than `verification-class-declared`), `baseline-result: PASS` + `baseline-evidence`, `qa-result: PASS` + `qa-evidence`
- `verification-class: rendered` additionally requires `design-verdict: APPROVED` and `content-verdict: APPROVED`, both intent-first and both citing ruling artifacts from `scripts/record-agent-ruling.py` via `design-evidence` / `content-evidence`
- Exception: work archived as obsolete uses `review-verdict: OBSOLETE` plus a history entry citing the decision (no PR/signoff is fabricated)

### File Location
- Candidates live in `[epic]/[priority]/`
- `status: done` files must sit directly in a `sprint-YYYY-MM-DD/` folder under `archived/` with a matching `sprint` field
- No candidates in `backlog/` root or the obsolete `candidate/` directory

## Validation Process

1. Check directory and epic names, `EPIC.md` presence
2. Check filename format
3. Parse YAML; check for duplicate keys/frontmatter
4. Check status enum for the file type
5. Check required fields and `execution-prompt` policy
6. Check hard gates before `done`
7. Check file location vs status
8. Check for stale references to `backlog/candidate/`, `CANDIDATE-XXX` filenames, and invalid statuses

Report the rule violated, the affected file(s), and how to fix it.

## Example Validation

**Input:** A candidate at `backlog/candidate/CANDIDATE-001-accordion.md` with `status: proposed`

**Errors:**
- Invalid directory: candidates must be in `epic/priority/` directories
- Invalid filename: must use `[title-slug].md`, not ID prefix
- Invalid status: use `open` instead of `proposed`

**Fix:** Move to `backlog/figma-to-cedar-migration/medium/migrate-accordion-component-to-semantic-tokens.md` and set `status: open`.

## Authoritative Check

```bash
python3 scripts/validate-backlog.py --verbose  # all warnings + the committed warning ceiling
python3 scripts/validate-backlog.py            # exits non-zero on errors or a breached ceiling
npm test                                       # validator, contracts, mirrors, docs inventory, generated pages, evals, docs build
```

Warnings are not free: `config/warning-budget.json` caps them on full runs. Fix the
cause or record a dated budget increase; never delete the budget file to pass.
