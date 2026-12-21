---
name: review
description: "Opens the Review agent to run gates, capture verification evidence and judge a diff before merge. Use when a candidate's gates and diff need checking before merge, or code with no candidate needs a quality sweep."
argument-hint: "Story id, diff, or code path (optional)"
allowed-tools: exec, read, grep, find_file_by_name
---

# Review

This is the `/` menu front door for the **Review agent**. It adds no rules of its own.

1. Read `.devin/agents/reviewer.md` and apply it as your complete operating profile — gate
   execution, browser verification for rendered work, diff judgment, the two ruling sinks, and the
   reporting contract all come from there.
2. Read the target repo's `AGENTS.md` and the candidate's `verification` field if one is in scope.
3. Run the gates first, then judge the diff using the evidence you produced. For rendered work the
   agent invokes `verifying-in-browser`; a build alone is never browser evidence.

Do not fork, summarize or override the agent profile. Do not set `done`, write
`review-verdict: APPROVE` on a candidate, or archive anything — the engineer's recorded approval
and observed merge authorize closure, and `work-on` performs it.

Plain phrases route to the same agent without this command: `code review`, `review this diff`,
`check this before merge`, `review code quality`. Use `/review` when you want the menu.

## Verification

Before handing back: declared gates ran with citable output; rendered work has the
`verifying-in-browser` report at the required viewports; every ruling envelope validates against
`ruling.schema.json`. No candidate edit, `done` or archive.
