# Weekly Doc Audit Automation

## Overview

Automated weekly audit of Cedar docs to flag stale, orphaned, or outdated content for updates, removal, or prioritization. Two layers: deterministic structural checks (unattended, in CI) and an LLM-driven content review (scheduled Devin automation).

## Option 1: Devin Automations (content review)

1. Open Devin Desktop
2. Go to Automations settings
3. Create a new automation with:
   - **Trigger**: Weekly schedule (e.g. every Monday at 9 AM)
   - **Command**: `audit docs across cedar-ops, rei-cedar, rei-cedar-tokens, cedar-site-nuxt`
   - **Output**: save the report to `audits/doc-audit-YYYY-MM-DD.md`

## Option 2: CI (GitLab)

The deterministic checks run on every merge request and on `main` via `.gitlab-ci.yml`:
`npm test` runs `scripts/validate-backlog.py`, `scripts/check-doc-mirrors.sh`, and the VuePress build.
There is no GitHub Actions workflow in this repository — the hosted remote is GitLab.

## Option 3: Cron job (local)

```bash
0 9 * * 1 cd /path/to/cedar-ops && .devin/scripts/weekly-doc-audit.sh
```

The script writes a deterministic report to `audits/doc-audit-YYYY-MM-DD.md` and lists the checks that still need a human/LLM pass. It does not modify the backlog.

## Report location

Reports live in `audits/` at the repository root. `docs/audits/` does not exist; do not create a second, divergent audit store.

## What the deterministic checks cover

- Backlog structure, epic directories, `EPIC.md` presence, filename format, and YAML validity
- Status vocabularies, required fields, `execution-prompt` policy, and hard gates before `done`
- Byte-identity between canonical docs and their `docs/` mirrors
- Occurrences of stale canonical pointers such as `backlog/candidate/`

## What needs the LLM/human pass

- **Staleness**: last-verified dates, deprecated references, outdated versions
- **Orphaned status**: no references from other docs, not linked from an index
- **Duplication**: similar content in multiple docs
- **Completeness**: missing sections, TODOs, broken references
- **Accuracy**: claims that contradict code, outdated examples

## Categories

- **Update Needed**: relevant but stale
- **Removal Candidate**: no longer relevant or orphaned
- **Prioritize**: important but neglected
- **Healthy**: current, accurate, well-maintained

## Follow-up process

1. Review the report in `audits/`
2. Triage findings (immediate, this sprint, backlog)
3. Create candidates using the canonical process in `AGENTS.md` and `backlog/TEMPLATE.md` (PM skill can draft them)
4. Update docs or remove content as needed
5. Archive finished reports to `audits/archive/`

## Customization

- Edit `.devin/skills/doc-audit/SKILL.md` for the LLM pass
- Edit `scripts/validate-backlog.py` / `schemas/*.json` for deterministic rules
- Do not hand-maintain a separate pointer list in prose when a script can check it
