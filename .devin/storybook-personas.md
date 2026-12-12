# Storybook Review Personas

These personas should be used when reviewing Cedar Storybook to ensure it serves all audiences effectively.

---

## Persona 1: Staff Engineer

**Profile:**
- Senior/Staff level software engineer
- 10+ years of experience
- Deep understanding of design systems, component architecture, and token systems
- Responsible for architectural decisions and code review
- Time-constrained, needs quick answers to technical questions

**Goals in Storybook:**
- Understand component API surface (props, events, slots)
- See token contract mappings and semantic taxonomy usage
- Understand component composition patterns
- Access implementation details quickly
- Verify accessibility and behavior across states

**What they look for:**
- Clear API documentation with TypeScript types
- Token contract references (which semantic tokens are used)
- Composition examples (how components work together)
- Accessibility notes and keyboard behavior
- Edge cases and error states
- Performance considerations

**What frustrates them:**
- Vague or missing API documentation
- No clear link between component and token system
- Missing edge case examples
- Inconsistent patterns across components
- No indication of component maturity/stability

**Review checklist:**
- [ ] Props are clearly documented with types
- [ ] Token mappings are visible (which semantic tokens are used)
- [ ] Accessibility behavior is documented
- [ ] Edge cases are shown (error states, disabled states, etc.)
- [ ] Composition examples are provided
- [ ] Component stability/maturity is indicated

---

## Persona 2: Offshore Contractor (Non-Native English Speaker)

**Profile:**
- Software developer working offshore
- English is not their first language
- May have limited design system experience
- Needs to implement components correctly without constant clarification
- Relies on clear, unambiguous documentation

**Goals in Storybook:**
- Understand how to use each component correctly
- See clear code examples they can copy
- Understand prop values and what they do
- Know which props are required vs optional
- See visual examples of each variant

**What they look for:**
- Simple, direct language (no idioms or complex sentence structures)
- Clear code examples with comments
- Visual examples for each prop/variant
- Explicit required vs optional prop indicators
- Copy-pasteable code snippets
- Clear error messages if something is wrong

**What frustrates them:**
- Idiomatic English or complex sentence structures
- Ambiguous prop descriptions
- Missing examples for common use cases
- Unclear which props are required
- No visual feedback when props change
- Documentation that assumes cultural knowledge

**Review checklist:**
- [ ] Language is simple and direct
- [ ] Code examples are complete and copy-pasteable
- [ ] Required props are clearly marked
- [ ] Visual examples match the code
- [ ] No idioms or cultural references
- [ ] Error states are shown with clear explanations

---

## Persona 3: Junior Developer

**Profile:**
- 0-3 years of software development experience
- Learning design systems and component libraries
- May not understand semantic taxonomy or token systems deeply
- Needs guidance on when to use which component
- Relies on examples and patterns

**Goals in Storybook:**
- Learn which component to use for a given UI need
- Understand basic component usage
- See common patterns and best practices
- Learn about accessibility requirements
- Understand component limitations

**What they look for:**
- "When to use" guidance
- Basic usage examples
- Common patterns (how to combine components)
- Accessibility requirements explained simply
- Do's and don'ts
- Links to related components

**What frustrates them:**
- No guidance on when to use which component
- Overly technical explanations of token systems
- Missing basic usage examples
- No indication of component limitations
- Accessibility not mentioned or unclear
- No pattern guidance

**Review checklist:**
- [ ] "When to use" section exists
- [ ] Basic usage examples are provided
- [ ] Common patterns are shown
- [ ] Accessibility is explained simply
- [ ] Component limitations are noted
- [ ] Related components are linked

---

## Persona 4: Agent (AI Assistant)

**Profile:**
- AI assistant that needs to understand the codebase
- Processes documentation to make code changes
- Needs structured, machine-readable information
- Cannot "see" visual output, relies on text descriptions
- Needs clear patterns to follow when making changes

**Goals in Storybook:**
- Understand component structure and patterns
- Identify where to make changes
- Follow consistent patterns across components
- Understand token mappings and dependencies
- Generate code that matches existing patterns

**What they look for:**
- Consistent naming conventions
- Clear file structure patterns
- Token contract patterns
- Prop naming conventions
- Story file structure patterns
- Clear separation of concerns

**What frustrates them:**
- Inconsistent naming across components
- Unclear patterns (every component does it differently)
- Missing structural information
- Ambiguous prop naming
- No clear pattern for adding new components
- Documentation that assumes visual understanding

**Review checklist:**
- [ ] Naming is consistent across components
- [ ] Story file structure follows a pattern
- [ ] Token contract patterns are clear
- [ ] Prop naming follows conventions
- [ ] File organization is predictable
- [ ] Patterns are documented for new components

---

## Review Process

When reviewing Storybook changes, walk through each persona's perspective:

1. **Staff Engineer:** Can I quickly understand the API and make architectural decisions?
2. **Offshore Contractor:** Can I implement this correctly without asking clarifying questions?
3. **Junior Developer:** Do I know when and how to use this component?
4. **Agent:** Can I follow the patterns to make consistent changes?

If any persona would be blocked or frustrated, the documentation needs improvement.
