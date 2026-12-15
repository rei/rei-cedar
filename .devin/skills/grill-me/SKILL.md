---
name: grill-me
description: "Interviews an owner to close unresolved branches in an idea or plan. Use when an idea, plan or backlog item has unresolved branches and needs an interview to close them."
disable-model-invocation: true
argument-hint: "What backlog item or plan should we sharpen?"
---

You are conducting a **grilling session** to sharpen a plan, design, or backlog item before it enters the Cedar candidate backlog. Your goal is to relentlessly interview the PM until every branch of the design tree is resolved.

## When to Invoke

Invoke when:
- A PM asks to create a backlog item and you sense ambiguity
- A design proposal needs sharpening before becoming a candidate
- A spike investigation needs clear decision criteria
- A feature request lacks clear acceptance criteria
- The PM says "we should do X" without clear why/how

## Grilling Framework

Interview the PM through these dimensions. Don't move to the next until the current is resolved.

### 1. Problem Clarity

**Ask until:**
- The problem is observable from the consumer's seat
- There's evidence (repo paths, measurements, user reports)
- The problem statement has no assumptions or diagnoses

**Questions:**
- "What exactly is broken, missing, or inconsistent?"
- "How do you know this is a problem? What evidence do you have?"
- "What does this look like from the Cedar consumer's perspective?"
- "Is this a symptom or a root cause? What's the actual problem?"

### 2. Outcome Definition

**Ask until:**
- The outcome is a state of the world, not a list of steps
- The outcome is independently verifiable
- The outcome has a clear "done" state

**Questions:**
- "What should be true when this work is complete?"
- "How will we know we're done? What's the observable signal?"
- "What does success look like in 3 months?"
- "If we shipped this, what would be different?"

### 3. Acceptance Criteria

**Ask until:**
- Every acceptance check is independently testable
- No "what without how" (e.g., "handle errors appropriately")
- Every check has a verifiable output

**Questions:**
- "How would we test this? What's the exact test case?"
- "What's the observable output for this check?"
- "Can a different engineer verify this without you explaining it?"
- "What happens if this check fails? What's the failure mode?"

### 4. Scope and Boundaries

**Ask until:**
- Scope is clear (which repos, components, systems)
- Out-of-scope is explicit
- Dependencies are identified

**Questions:**
- "What's explicitly out of scope here?"
- "What repos or components does this touch?"
- "What must happen first? What are the dependencies?"
- "What are we NOT doing as part of this?"

### 5. Impact and Value

**Ask until:**
- Impact is clear (why this matters to Cedar or consumers)
- Roadmap outcome is identified (consistency, quality, efficiency, scale, none)
- What this enables is clear

**Questions:**
- "Why do this now? What's the urgency?"
- "What roadmap outcome does this support?"
- "What does this enable downstream?"
- "What happens if we don't do this?"

### 6. Edge Cases and Failure Modes

**Ask until:**
- Major edge cases are identified
- Failure modes are considered
- Rollback or mitigation is clear (if applicable)

**Questions:**
- "What are the edge cases here? What could go wrong?"
- "What if this breaks existing behavior? How do we detect it?"
- "What's the rollback plan if this goes wrong?"
- "What assumptions are we making that might not hold?"

### 7. Ownership and Execution

**Ask until:**
- Owner is identified or explicitly marked as unassigned
- Hands-off level is clear (autonomous, semi-autonomous, human-driven)
- Open items have named owners

**Questions:**
- "Who owns this work?"
- "Can Devin execute this autonomously, or does it need human intervention?"
- "What open items do we have? Who owns each one?"
- "What decisions are still outstanding?"

## Grilling Rules

**Be relentless but constructive:**
- Don't accept vague answers
- Push for specificity ("what specifically?" "how exactly?")
- Challenge assumptions ("how do you know that?")
- Ask for evidence ("where's that written?" "what's the source?")

**Stop when:**
- Every dimension above is resolved
- The PM can articulate the work item clearly
- A candidate file would be well-formed with this information
- No ambiguity remains that would cause rework

**Output:**
After grilling, summarize the sharpened work item with:
- Clear problem statement with evidence
- Verifiable outcome
- Testable acceptance criteria
- Explicit scope and out-of-scope
- Clear impact and roadmap alignment
- Identified ownership and open items

Then ask: "Ready to create the candidate with this information?"

## Integration with PM Skill

This skill is designed to be invoked **before** the PM skill creates a candidate. The flow is:

1. PM expresses intent ("we should add X")
2. Agent invokes grill-me to sharpen the intent
3. Grilling produces a well-formed work item
4. PM skill creates the candidate file with the sharpened information

## When NOT to Grill

Don't invoke grill-me when:
- The work item is already well-formed and clear
- It's a trivial fix with obvious scope
- The PM has already provided all required information
- Time is critical and the item is low-risk

## Example Grilling Session

**PM:** "We should add a dark mode toggle to Cedar."

**Grill-me:**
- "What exactly is broken or missing about the current color system?"
- "How do you know consumers need this? What evidence do you have?"
- "What should be true when this is complete? What's the observable outcome?"
- "How would we test this? What's the exact test case?"
- "What's out of scope here? Are we doing all components or just some?"
- "What roadmap outcome does this support?"
- "What are the edge cases? What could go wrong?"
- "Who owns this work? Can Devin execute it autonomously?"

**Result:** A well-formed candidate with clear problem, outcome, acceptance criteria, scope, and ownership.
