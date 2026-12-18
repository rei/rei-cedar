---
name: wait-what
description: "Re-pitches a confusing message in plain language. Use when a previous message was confusing and needs a plain-language re-pitch."
disable-model-invocation: true
---

Wait, I don't understand where you've got to here. Re-pitch that: give me a little bit of context, talk in plain English, and use the ubiquitous language from Cedar's semantic taxonomy and documentation.

## When to Invoke

Invoke when:
- A message from the agent doesn't make sense
- The user is confused by terminology or jargon
- The agent has jumped ahead without context
- The user needs a "reset" on the conversation
- The explanation is too technical or abstract

## Re-pitch Framework

### 1. Context

Give a brief paragraph of context:
- What were we doing?
- Why does it matter?
- Where are we in the workflow?

### 2. Plain English

Explain in simple, clear language:
- Avoid jargon and technical terms where possible
- Use short sentences
- Focus on the "what" and "why", not the "how"
- Assume the reader is intelligent but not an expert

### 3. Cedar Terminology

Use Cedar's ubiquitous language:
- Check `cedar-semantic-taxonomy.md` for correct terminology
- Use component names as they appear in exports (label↔syntax parity)
- Use terms from FOUNDATIONS.md and ADRs
- Don't invent new terms

### 4. What's Next

Explain what happens next:
- What's the immediate next step?
- What decision needs to be made?
- What action should the user take?

## Example Re-pitch

**Before (confusing):**
"We need to invoke the docs-drift skill to check if the ADR governing paths intersect with the changed files, then update the contract docs if necessary."

**After (re-pitched):**
"Let me explain what's happening here.

**Context:** You just made some changes to the Cedar codebase. Before we commit those changes, we need to check if any of our design decisions (called ADRs) need to be updated.

**What's happening:** Some ADRs say 'these files are governed by this rule.' If you changed one of those files, we need to check if the rule still applies. If not, we update the ADR.

**What to do:** I'll run a check to see if any ADRs need updating. If they do, I'll show you what needs to change and ask for your approval."

## Cedar Terminology Reference

When re-pitching, use these Cedar-specific terms correctly:

- **ADR** - Architecture Decision Record (a documented design decision)
- **Candidate** - Proposed work in the backlog (not yet in Jira)
- **Cedar** - The REI design system
- **Component** - A reusable UI element (like Button, Link, MediaObject)
- **Intent** - A semantic color or style purpose (like 'information', 'warning')
- **Token** - A design system value (like colors, spacing, typography)
- **Worklog** - The agent handoff mechanism for executing work

Avoid:
- "Governing paths" → "Files covered by this decision"
- "Contract docs" → "Design documentation"
- "Ubiquitous language" → "Consistent terminology"
- "Label↔syntax parity" → "Names match between docs and code"

## When NOT to Use wait-what

Don't use when:
- The user's question is clear and specific
- The user is asking for clarification on a single point
- The user is providing feedback or corrections
- The conversation is already flowing well

## Integration with Other Skills

This skill is often used in combination with:
- **grill-me** - When the grilling is getting too abstract
- **pm** - When the PM skill is using too much jargon
- **teach** - When a lesson is too advanced for the user's current level

## Best Practices

**Keep it short:**
- One paragraph of context
- One paragraph of explanation
- One paragraph of next steps

**Use examples:**
- Concrete examples help understanding
- Reference actual files or components when possible
- Use "for example" or "like" to make it relatable

**Check for understanding:**
- After re-pitching, ask "Does that make sense?"
- Be prepared to re-pitch again if needed
- Adjust the level of detail based on feedback

**Don't condescend:**
- The user is intelligent, just missing context
- Don't over-simplify to the point of being wrong
- Respect the user's expertise in other areas
