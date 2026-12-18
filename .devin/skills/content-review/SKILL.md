---
name: content-review
description: "Reviews documentation copy, naming, terminology and IA labels. Use when reviewing docs copy, naming, terminology or IA labels for accuracy and consistency."
---

# Content Review

Use when reviewing documentation updates, terminology, or labels. `pm` routes here after authoring a work item. For visual styling use the design-reviewer agent; for backlog rules use root AGENTS.md.

## Documentation Updates
### When to Use

Use when updating Cedar documentation:
- Component documentation pages
- Migration guides
- Design guidance
- ADR updates
- Storybook documentation
- README updates

### Before Updating

1. Check docs-drift: Run docs-drift skill to check if ADRs or contract docs need updating
2. Read existing patterns: Review similar docs pages for structure and tone
3. Verify terminology: check `docs/cedar-semantic-taxonomy.md` and ADRs in the target repo (`../rei-cedar`/`../rei-cedar-tokens`). No ratified FOUNDATIONS.md exists; its replacement is tracked in `backlog/operations-infrastructure/medium/foundations-md-design-principles-as-citable-rules.md`
4. Review the view/state: Don't review strings in isolation - understand the component's real states

### Content Review Workflow

**1. Should This Exist?**
- First question: "should this content exist?"
- A state with no copy is a finding
- Copy that can't survive a state change is a finding (e.g., hardcoded intent names in generic copy)

**2. Can the Reader Act After Reading?**
- Every guidance string must enable action
- "Use this component" without how/when is insufficient
- Migration guides must have clear steps

**3. Check Label↔Syntax Parity**
- If the page says "Graphic" but the import is `CdrColorGraphik`, that's a defect
- Users copy labels into code - they must be copyable
- Check against exports: `CdrColorText`, `CdrIntents`, `--cdr-color-*`

**4. Flag Invented Numbers and Unverifiable Claims**
- "~718 wrong answers" → count it or drop it
- "Improves performance by 50%" → measure it or remove it
- Docs that overclaim are worse than docs that omit

### Finding Types

| Type | Definition | Example |
|------|------------|---------|
| `copy` | Better sentence needed | "make it clearer" is not a finding; give exact replacement |
| `structure` | Component/page shape is wrong | Wrong section order, missing states |
| `naming` | Label drift | "Graphic" vs `CdrColorGraphik` |
| `missing` | State or audience with no copy | Empty state has no guidance |

### Content Review Output Format

```
