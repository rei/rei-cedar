# RESOURCES.md Format

The RESOURCES.md file lists resources for grounding teaching in contextual knowledge or acquiring knowledge and wisdom.

## Format

```markdown
# Resources

## Primary Sources

[The most high-quality, high-trust resources for this topic. These should be the first places to look for knowledge.]

- [Resource name](URL) - [Brief description of what it covers and why it's valuable]
- [Another resource](URL) - [Brief description]

## Secondary Sources

[Additional resources that provide context, examples, or alternative perspectives.]

- [Resource name](URL) - [Brief description]
- [Another resource](URL) - [Brief description]

## Communities

[Communities where the user can test their skills and acquire wisdom.]

- [Community name](URL) - [Brief description of the community and what it offers]
- [Another community](URL) - [Brief description]

## Internal Resources

[Resources specific to the Cedar ops context.]

- [Resource name](path) - [Brief description]
- [Another resource](path) - [Brief description]
```

## Example for Cedar Ops

```markdown
# Resources

## Primary Sources

- [Cedar Ops Knowledge Base](../KNOWLEDGE_BASE.md) - Comprehensive guide for Cedar ops workflows, skills, and agents
- [Backlog README](../backlog/README.md) - Complete schema and workflow for candidate backlog
- [Agent Skills Guide](../.devin/AGENT-SKILLS-GUIDE.md) - Quick reference for all Cedar skills and trigger keywords

## Secondary Sources

- [Matt Pocock's Productivity Skills](https://github.com/mattpocock/skills/tree/main/skills/productivity) - Inspiration for skill design patterns
- [Writing Issues Skill](../.devin/skills/writing-issues/SKILL.md) - Guidance on issue structure and the survives-without-you test

## Communities

- Cedar Design System Team - Internal team for design system discussions and decisions
- REI Design System Community - Internal REI community for design system practitioners

## Internal Resources

- [PM Skill](../.devin/skills/pm/SKILL.md) - Product Management skill for creating backlog items
- [Design Reviewer Agent](../.devin/agents/design-reviewer.md) - Content, visual, and IA/UX rulings
- [Sample Candidates](../../../backlog/) - Well-formed candidates organized by epic/priority; see `backlog/TEMPLATE.md`
```
