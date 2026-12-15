---
name: code-review-and-quality
description: "Delegates a general multi-axis code-quality sweep to /review. Use when asked for a general multi-axis code-quality sweep with no candidate in scope: duplication, maintainability or test gaps."
allowed-tools: exec, read, grep, find_file_by_name
---

# Code review and quality (alias)

This name is an alias for `/review`. It holds no rules of its own.

Load `.devin/skills/review/SKILL.md`, then `.devin/agents/reviewer.md`, and run the general sweep
mode: no candidate, so there is no acceptance-criteria verdict. Gate execution and diff judgment
still come from the one Review agent; `change-hygiene` supplies diff-size and dead-code findings.

Prefer `/review` in the day-to-day workflow. This name remains callable because it is widely
referenced in published docs and external skill distribution notes.
