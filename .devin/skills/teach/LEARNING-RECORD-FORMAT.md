# LEARNING-RECORD-FORMAT.md

Learning records capture what the user has learned. They are loosely equivalent to architectural decision records in software development - they capture non-obvious lessons and key insights that may need to be revised later, or drive future sessions.

## Format

```markdown
# Learning Record: <title>

**Date:** YYYY-MM-DD
**Lesson:** [Link to lesson that prompted this record]

## What I learned

[The key insight or lesson learned. This should be non-obvious and worth recording for future reference.]

## Why it matters

[Why this lesson is important. How it applies to the mission or real-world work.]

## How I'll apply this

[How the user will apply this learning in practice.]

## Related lessons

[Links to other lessons that relate to this learning record.]

## Open questions

[Any questions that remain or need further exploration.]
```

## Example

```markdown
# Learning Record: Candidate schema essentials

**Date:** 2026-11-16
**Lesson:** [Lesson 0001: Understanding the candidate schema](./lessons/0001-candidate-schema.html)

## What I learned

The candidate schema has several required fields that must be populated for a candidate to be well-formed:
- `problem` must be observable from the consumer's seat, not a diagnosis
- `acceptance-criteria` must be independently testable with verifiable outputs
- `evidence` must include repo paths, PRs, or docs
- `roadmap-outcome` must be one of: consistency, quality, efficiency, scale, none

## Why it matters

Without these fields, candidates will be rejected during review and won't be promoted to Jira. This causes rework and delays the workflow.

## How I'll apply this

Before creating any candidate, I'll check that all required fields are populated and that acceptance criteria are testable. I'll use the grill-me skill to sharpen ambiguous candidates before creating them.

## Related lessons

- [Lesson 0002: Creating your first candidate](./lessons/0002-first-candidate.html)

## Open questions

- What's the difference between `confidence` and `impact` in the schema?
- When should I use `spike` vs `task` for investigation work?
```

## When to Create Learning Records

Create a learning record when:
- The user has a non-obvious insight
- A lesson reveals something that changes their understanding
- The user discovers a pattern or principle they want to remember
- A lesson prompts a question that needs further exploration
- The user wants to track their progress

## Learning Record Naming

Title learning records as: `0001-<dash-case-name>.md`

The number increments with each new record. Use a descriptive name that captures the essence of the learning.
