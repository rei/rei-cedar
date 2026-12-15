---
name: handoff
description: "Prepares a session compact so another agent can continue the work. Use when a session must be compacted so another agent or session can continue the work."
disable-model-invocation: true
argument-hint: "What will the next session be used for?"
---

Write a handoff document summarizing the current conversation so a fresh agent can continue the work. Save to `backlog/handoffs/` in the cedar-ops workspace.

Include a "suggested skills" section in the document, naming which skills the next agent should call the Skill tool for.

Do not duplicate content already captured in other artifacts (specs, plans, ADRs, issues, commits, diffs). Reference them by path or URL instead.

Redact any sensitive information, such as API keys, passwords, or personally identifiable information.

If the user passed arguments, treat them as a description of what the next session will focus on and tailor the doc accordingly.

## Handoff Location

Save handoffs to: `backlog/handoffs/<timestamp>-<slug>.md`

Where:
- `<timestamp>` is ISO 8601 format (YYYY-MM-DD-HHMM)
- `<slug>` is a brief description of the work (kebab-case)

Example: `backlog/handoffs/2026-11-16-0930-candidate-creation.md`

## Handoff Structure

```markdown
# Handoff: <brief title>

**Date:** YYYY-MM-DD HH:MM
**Next session focus:** [from user argument or inferred]
**Handed off by:** [agent/user]

## Context

One paragraph orienting a fresh agent to the work. What were we doing? Why does it matter?

## Current State

Where we left off:
- [What was accomplished]
- [What's in progress]
- [What's blocked or unclear]

## Artifacts Created

Reference any files, candidates, or docs created in this session:
- `backlog/[epic]/[priority]/[title-slug].md` - [brief description]
- `discovery/XXX.md` - [brief description]
- [Other paths]

## Next Steps

What the next agent should do:
1. [Specific next action]
2. [Another action]
3. [And so on]

## Suggested Skills

Skills the next agent should invoke:
- `pm` - for [specific reason]
- `design-reviewer` - for [specific reason] (agent file `.devin/agents/design-reviewer.md`; content-design, art-direction, or UX-lead mode)
- [Other skills as needed]

## Open Questions

Questions that need answers:
- [Question 1]
- [Question 2]

## Notes

Any context that doesn't fit elsewhere but is useful for the next agent.
```

## Integration with Worklog

This handoff skill complements the worklog mechanism:

- **Worklog** (`backlog/worklog.md`): Tracks assigned work and execution status across sessions
- **Handoff** (`backlog/handoffs/`): Captures conversation state and context for a specific session

Use handoff when:
- Switching between agents in the same session
- Ending a session with work in progress
- Handing off complex work that needs context

Use worklog when:
- Assigning work to an agent for execution
- Tracking long-running work across multiple sessions
- Managing the candidate backlog workflow

## Example Handoff

```markdown
# Handoff: Candidate creation for vhtml security findings

**Date:** 2026-11-16 09:30
**Next session focus:** Execute the candidate created in this session
**Handed off by:** PM skill

## Context

We were creating a candidate for Semgrep security findings related to v-html usage in Cedar components. The findings show several components using v-html without proper sanitization, which is a security risk.

## Current State

Where we left off:
- Created candidate `add-inline-comments-explaining-v-html-safety-in-mediaobject-and-devpage.md` with acceptance criteria (status: open)
- Identified 5 components needing inline comments about v-html safety
- Drafted execution prompt for the work

## Artifacts Created

- `backlog/operations-infrastructure/low/add-inline-comments-explaining-v-html-safety-in-mediaobject-and-devpage.md` - Candidate for adding inline comments
- `discovery/semgrep-vhtml-findings-bug.md` - Archived original security findings

## Next Steps

What the next agent should do:
1. Review the candidate at `backlog/operations-infrastructure/low/add-inline-comments-explaining-v-html-safety-in-mediaobject-and-devpage.md`
2. Execute the work using the execution prompt: open the PR and set `pr-url`, then `inprogress` → `pr-open` when ready for review
3. Update worklog.md with execution status (worklog statuses: `assigned | in-progress | changes-requested | pr-open | completed | blocked | failed | reopened`)
4. Record baseline/QA evidence (plus browser evidence and intent-first rendered verdicts), ask the engineer for review, then invoke **work-on** — after the real merge it records the verdict/merge evidence, sets `done`, and archives.

## Suggested Skills

Skills the next agent should invoke:
- `work-on` - to execute the assigned work
- `security-review` - to verify the security fixes are adequate

## Open Questions

None

## Notes

The execution prompt includes specific files to modify. The work is semi-autonomous - requires human review of the inline comments before committing.
```

## When to Use Handoff

Use handoff when:
- A session is ending with work in progress
- Switching from one agent to another (e.g., PM → Worklog Executor)
- Complex work needs context preservation
- The user wants to pause and resume later

## When NOT to Use Handoff

Don't use handoff when:
- Work is complete and artifacts are self-documenting
- The work is trivial and can be restarted easily
- All context is already captured in existing artifacts (candidates, ADRs, etc.)

## Redaction Rules

Before saving, redact:
- API keys, tokens, or secrets
- Passwords or authentication credentials
- Personally identifiable information (PII)
- Internal system URLs that shouldn't be logged
- Confidential business information

Replace with: `[REDACTED]` or `[REDACTED: <type>]`
