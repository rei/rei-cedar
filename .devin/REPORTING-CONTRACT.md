# Agent reporting contract

One output shape for every Cedar agent. The machine-readable form is
`.devin/schemas/ruling.schema.json`; this page explains it. Backlog field names and hard
gates stay in root `AGENTS.md` — do not restate them here.

## Intent first

Open with the intent of the surface or change, then the ruling. A findings table that starts
with punctuation, spacing, or styling notes is incomplete and does not earn a passing verdict.

## Ruling envelope

```json
{
  "agent": "design-reviewer",
  "verdict": "REWORK",
  "sink": "content-verdict",
  "summary": "This page tells a dev which action to take; two sections bury that action.",
  "findings": [],
  "not-verified": ["Mobile breakpoints were not rendered"]
}
```

| Field | Rule |
|---|---|
| `agent` | One of the four profile names in the schema |
| `verdict` | Keep the domain vocabulary listed in the schema; do not invent a value |
| `sink` | Candidate field that receives the verdict, or `none` for advisory output |
| `summary` | Conclusion first; states the intent being judged |
| `findings` | Zero or more findings in the shape below |
| `not-verified` | Checks that could not be run; empty only when everything was checked |

## Finding shape

| Key | Meaning |
|---|---|
| `severity` | `CRITICAL` · `HIGH` · `MEDIUM` · `LOW` · `INFO` |
| `domain` | Principle or standard violated |
| `location` | `path/to/file:line` or a stable artifact reference |
| `before` | Exact current text or behaviour |
| `after` | Exact replacement — never a vague "improve" |
| `why` | User impact, not a style preference |
| `criterion` | Named WCAG/scoring/acceptance criterion, or the rule in `AGENTS.md` |

Order findings by severity, one row per root cause, listing every location it appears in.
Never rank by personal preference or leave a finding without a criterion.

## Verdict-to-field map

| Agent | Verdicts | Sink |
|---|---|---|
| Reviewer | `APPROVE` · `CHANGES_REQUESTED` · `QUESTIONS` | `review-verdict` |
| QA | `PASS` · `FAIL` · `PARTIAL` · `NEEDS-HUMAN` | `qa-result` |
| Design Reviewer (art-direction mode) | `APPROVED` · `REWORK` · `ESCALATE` · `NEEDS-HUMAN` | `design-verdict` |
| Design Reviewer (content-design mode) | `APPROVED` · `REWORK` · `ESCALATE` · `NEEDS-HUMAN` | `content-verdict` |
| Design Reviewer (UX-lead mode) | `ADVISORY` | `none` |
| Detective | `ADVISORY` | `none` |
| `better-*` skills | `APPROVE` · `REWORK` · `BLOCK` | `none` |

An agent records the verdict in its output; it never edits the candidate. The parent writes
the sink field. `work-on` sets `done` and archives after the engineer's real PR merge.
Advisory skills never create candidates or close work — a human decides whether a finding warrants
a candidate, using the write path in root `AGENTS.md`.

## Ruling artifacts

A verdict field is an attestation until a citable artifact proves it. Record the envelope with
`scripts/record-agent-ruling.py`, which writes `audits/rulings/<id>-<timestamp>-<sink>.md` and can
stamp the matching verdict field. `scripts/validate-ruling-schema.py --envelope <artifact>`
validates the envelope and checks that the prose and JSON agree. For `verification-class: rendered`,
`design-evidence` and `content-evidence` must cite these artifacts, and the validator binds each
artifact's `sink` and `verdict` to the candidate field.

## Empty and blocked runs

- Nothing to report: `findings: []` and a summary starting `No actionable <domain> findings`.
- Unchecked surface: add every check to `not-verified`; never claim coverage you did not inspect.
- Missing decision: `ESCALATE` or `NEEDS-HUMAN` and name the exact human and question.

## Scanner findings

The single `backlog-detective` scanner emits the machine-readable shape in
`.devin/schemas/findings.schema.json`: a conclusion-first
`summary`, `findings[]`, and `not-scanned[]`. A finding carries a stable `dedupe-key`, citable
`evidence`, a `suggested-epic`/`suggested-impact`, a `route`, and an optional `ba-hypothesis`.

Scanners are advisory. They do not assign IDs, statuses, or filenames, and they never
auto-promote a signal into a candidate. Only the `pm` skill creates candidates from accepted
findings, using the canonical write path in root `AGENTS.md`. External-team findings default
to `communicate` — enablement, not a Cedar-authored change.
