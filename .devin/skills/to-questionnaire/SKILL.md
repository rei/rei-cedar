---
name: to-questionnaire
description: "Turns an unanswered decision into a stakeholder questionnaire. Use when a decision cannot be answered without stakeholder input and must become a questionnaire."
argument-hint: "Decision"
disable-model-invocation: true
---

Turn something the user can't answer alone into a **questionnaire**: a Markdown document they hand to one person to fill in async, or fill out together over a meeting. The recipient holds knowledge the user lacks; the questionnaire pulls it out of them.

**Grill the sender, not the subject.** Interview the user only about the _send_, which they can always answer: who it goes to, and what they need back. The questions in the document then target the **gap** between what the recipient knows and what the user needs.

## When to Invoke

Invoke when:
- A backlog item requires stakeholder input (e.g., priority, scope, requirements)
- The PM doesn't have enough context to make a decision
- Need input from design, engineering, or product teams
- Need to clarify requirements before creating a candidate
- Need to understand consumer needs or constraints

## Questionnaire Creation Process

### 1. Who is it going to?

Ask, in one exchange, the recipient's role, expertise, and relationship to the user. This fixes the questionnaire's tone and how much context it must carry.

**Ask:**
- "Who is this questionnaire for? What's their role and expertise?"
- "What do they know that you don't?"

**Done when:** You know who the recipient is and what they know that the user doesn't.

### 2. What do you need back?

Ask, in one exchange, the specific decisions or facts the user can't resolve alone and needs from this person.

**Ask:**
- "What specific decisions or facts do you need from them?"
- "What will you be able to do or decide after you have this information?"

**Done when:** You have a concrete list of what the user must walk away able to do or decide.

### 3. Write the questionnaire.

Draft questions aimed at the gap from steps 1–2, following the Document structure below. Write it to `backlog/questionnaires/<slug>-questionnaire.md` and report the path.

**Done when:** The file exists and every item the user named in step 2 is covered by a question.

## Document Structure

Frame the document as a **discovery questionnaire**: the user lacks context, the recipient holds it. Order questions most-important-first, since async means you may only get one pass, and group them under `##` headings by theme once there are more than a handful.

```markdown
# <Questionnaire title>

**Purpose:** why this questionnaire exists and the decision riding on it.

**From:** <the user>, **To:** <the recipient>, **How your answers will be used:** <where they go>

## Context

One paragraph orienting a recipient who wasn't in the user's head. Enough to answer well, not a page.

## How to answer

Deadline and rough effort. Partial answers and "I don't know" are useful: flag anything you're unsure of rather than skipping it.

## <Theme heading>

One `##` section per theme. Under each, its questions, most-important-first. Every question is one idea, never compound, with an answer stub directly beneath, and a one-line _why this matters_ only where the question could be misread or invite a throwaway answer.

### What load is the system expected to handle at launch?

_Why this matters: it decides whether we provision for burst traffic now or defer it._

>

## Anything else?

A closing catch-all: anything we didn't ask that we should know?
```

## Questionnaire Location

Save questionnaires to: `backlog/questionnaires/<slug>-questionnaire.md`

Where `<slug>` is a brief description of the topic (kebab-case).

Example: `backlog/questionnaires/token-migration-priority-questionnaire.md`

## Integration with Backlog Workflow

This skill integrates with the candidate backlog workflow:

1. **Before candidate creation:** Use to-questionnaire to gather stakeholder input
2. **After questionnaire answered:** Use the answers to create a well-formed candidate
3. **Link to candidate:** Reference the questionnaire in the candidate's `evidence` field

**Example flow:**
```
PM: "We should migrate tokens to a new system"
Agent: "I need to understand the priority and scope. Let me create a questionnaire for the design team."
[Creates questionnaire]
[Design team answers questionnaire]
PM: "Now I have the answers. Create the candidate."
[Creates candidate with evidence from questionnaire]
```

## Example Questionnaire

```markdown
# Token Migration Priority Questionnaire

**Purpose:** Determine priority and scope for migrating Cedar tokens to a new semantic system.

**From:** Cedar Ops Team, **To:** Design System Team, **How your answers will be used:** To create a candidate backlog item with clear scope and roadmap alignment.

## Context

We're considering migrating Cedar tokens to a new semantic system to improve consistency across components. We need to understand which token categories are highest priority and what the migration scope should be.

## How to answer

Please respond by [date]. This should take approximately 15-20 minutes. Partial answers and "I don't know" are useful - flag anything you're unsure of.

## Priority

### Which token categories are most critical to migrate first?

_Why this matters: We need to sequence the migration work and deliver value incrementally._

>

### What consumer pain points are driving this migration?

_Why this matters: We need to understand the impact and urgency to align with roadmap outcomes._

>

### Are there any deadlines or external dependencies (e.g., product launches) that constrain this work?

_Why this matters: This affects the timeline and whether we need to fast-track certain categories._

>

## Scope

### Should we migrate all token categories at once, or phase them by category?

_Why this matters: This affects the complexity and risk of the migration._

>

### Which components or surfaces are most affected by this migration?

_Why this matters: We need to understand the testing scope and potential breaking changes._

>

### Are there any token categories that should be excluded from this migration?

_Why this matters: This affects the scope and prevents unnecessary work on stable tokens._

>

## Technical Considerations

### What's the preferred migration approach? (e.g., deprecation path, automated migration, manual migration)

_Why this matters: This affects the effort level and hands-off level for the candidate._

>

### What backward compatibility requirements do we have?

_Why this matters: This affects the migration strategy and acceptance criteria._

>

## Anything else?

Is there anything we didn't ask that we should know about this migration?
```

## Questionnaire Types

### Priority Questionnaire

When you need to understand:
- What's most important to do first
- What the urgency is
- What the impact is

### Scope Questionnaire

When you need to understand:
- What's in scope vs out of scope
- What the boundaries are
- What dependencies exist

### Requirements Questionnaire

When you need to understand:
- What the actual requirements are
- What constraints exist
- What success looks like

### Feasibility Questionnaire

When you need to understand:
- Whether something is technically feasible
- What the technical constraints are
- What the implementation approach should be

## Best Practices

**Most-important-first:**
- Order questions by priority
- Async means you may only get one pass
- Don't bury critical questions at the end

**One idea per question:**
- Never compound questions
- Split "What and why?" into two questions
- Each question should have a single answer

**Answer stubs:**
- Provide an answer stub (">") for each question
- Makes it easy for the recipient to fill in
- Shows where the answer should go

**Why this matters:**
- Only include where the question could be misread
- Only include where a throwaway answer is likely
- Don't over-explain obvious questions

**Context:**
- One paragraph is enough
- Don't write a page
- Orient the recipient, don't brief them

## When NOT to Use to-questionnaire

Don't use when:
- The user already has the information they need
- The decision can be made without stakeholder input
- The question is trivial or obvious
- Time is critical and the questionnaire would delay work

## After the Questionnaire

Once the questionnaire is answered:

1. Review the answers with the user
2. Use the answers to create a well-formed candidate
3. Reference the questionnaire in the candidate's evidence field
4. Archive the questionnaire in `backlog/questionnaires/archive/` if needed
