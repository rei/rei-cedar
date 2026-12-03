# ACT Evaluation Guide

This guide explains how to use the Microsoft Accessibility Considerations Toolkit (ACT) to evaluate Cedar components and patterns for accessibility.

## Prerequisites

- Access to the Microsoft ACT source materials
- Familiarity with WCAG 2.1 AA guidelines
- Understanding of Cedar component structure and patterns

## What is ACT?

The Microsoft Accessibility Considerations Toolkit (ACT) is a collection of accessibility evaluation resources, including:

- **Considerations** - 13 documents covering key accessibility topics
- **Heuristics** - Accessibility lenses applied to Nielsen's heuristics

We have adapted the ACT materials to focus on three areas most relevant to Cedar:

1. **Keyboard interaction** - Navigable and operable without a mouse
2. **Visual adaptation** - Readable and understandable for users with visual impairments
3. **Cognitive accessibility** - Clear, predictable, and easy to understand

## When to Use ACT

Use ACT-based evaluation when:

- Designing new Cedar components
- Reviewing component accessibility during development
- Conducting accessibility audits
- Evaluating patterns before publishing to the design system
- Responding to accessibility bug reports

Do NOT use ACT for:

- Automated testing (use Axe or other tools instead)
- Quick visual checks (ACT requires structured evaluation)
- Evaluating third-party components outside Cedar

## ACT Attribution

This guide and the adapted ACT materials are based on the Microsoft Accessibility Considerations Toolkit, licensed under the MIT License.

### MIT License Notice

```
Microsoft Accessibility Considerations Toolkit
Copyright (c) Microsoft Corporation

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

Original source: [Microsoft Accessibility Considerations Toolkit](https://github.com/microsoft/accessibility-tools)

## Evaluation Process

### Step 1: Select the Relevant Considerations

Based on the component or pattern you're evaluating, select the appropriate ACT consideration documents:

- For form components: Keyboard interaction, Visual adaptation
- For navigation: Keyboard interaction, Cognitive accessibility
- For content: Visual adaptation, Cognitive accessibility
- For interactive elements: All three areas

### Step 2: Review the Heuristics

Use the adapted heuristics to evaluate the component against accessibility best practices.

### Step 3: Document Findings

Use the checklist below to document your findings.

### Step 4: Address Issues

Work with the component owner to address any accessibility issues found.

## Checklist

Use this checklist when evaluating Cedar components:

### Keyboard Interaction

- [ ] All interactive elements are keyboard accessible
- [ ] Tab order follows logical reading order
- [ ] Focus indicators are visible and clear
- [ ] Keyboard traps are avoided
- [ ] Skip links are provided where appropriate
- [ ] Custom keyboard controls are documented

### Visual Adaptation

- [ ] Text meets WCAG AA contrast ratios (4.5:1 for normal text, 3:1 for large text)
- [ ] Color is not the only means of conveying information
- [ ] Text can be resized up to 200% without loss of content
- [ ] Layout is responsive and works at different viewport sizes
- [ ] Images have appropriate alt text
- [ ] Focus indicators are visible on all backgrounds

### Cognitive Accessibility

- [ ] Content is written in clear, simple language
- [ ] Instructions are clear and concise
- [ ] Error messages are specific and actionable
- [ ] Consistent patterns are used across components
- [ ] Time limits are avoidable or extendable
- [ ] Content is predictable and doesn't change unexpectedly

## Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Axe DevTools](https://www.deque.com/axe/)
- [Cedar Accessibility Guidelines](https://cedar.rei.com/guidelines/accessibility)
- [Microsoft ACT Source](https://github.com/microsoft/accessibility-tools)

## Questions?

Contact the Cedar accessibility team or open an issue in the `rei-cedar` repository.
