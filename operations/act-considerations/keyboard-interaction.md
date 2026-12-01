---
title: 'Keyboard Interaction'
category: 'Keyboard'
adapted_from: 'Microsoft Accessibility Considerations Toolkit'
original_file: '4.2.7-keyboard-interaction.md'
---

> **Attribution Notice**
>
> This document is adapted from the Microsoft Accessibility Considerations Toolkit (ACT), licensed under the MIT License.
>
> **Original source:** [Microsoft Accessibility Considerations Toolkit](https://github.com/microsoft/Microsoft-Accessibility/tree/main/Accessibility-Considerations-Toolkit)
>
> **MIT License:**
>
> ```
> Copyright (c) Microsoft Corporation
>
> Permission is hereby granted, free of charge, to any person obtaining a copy
> of this software and associated documentation files (the "Software"), to deal
> in the Software without restriction, including without limitation the rights
> to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
> copies of the Software, and to permit persons to whom the Software is
> furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all
> copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
> IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
> FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
> AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
> LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
> OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
> SOFTWARE.
> ```

# Keyboard Interaction

Keyboard accessibility ensures that all Cedar components can be used without a mouse or pointing device. This is essential for users with motor impairments, those who cannot use a mouse, and power users who prefer keyboard navigation.

## Evaluation Considerations

When evaluating Cedar components for keyboard accessibility, check:

- **Reachability**: Can every interactive element be reached via Tab/Shift+Tab?
- **Focus visibility**: Is the focus indicator clearly visible at all times?
- **Widget patterns**: Do custom widgets (dropdowns, toggles, tabs, sliders) support expected keyboard patterns?
- **Keyboard traps**: Are there any places where a user could get stuck?
- **Tab efficiency**: How many tab stops to reach the primary action?
- **Mouse-only interactions**: Are there interactions that require mouse without keyboard alternatives?
- **Simultaneous keypresses**: Are there actions requiring simultaneous modifier keys?
- **Time limits**: Are there time-limited interactions that disadvantage slow typists?
- **Accidental activation**: Are destructive actions reversible or confirmed?

## Cedar Component Requirements

### Buttons and Links

- All buttons and links must be keyboard focusable
- Enter or Space must activate buttons
- Focus indicator must be clearly visible
- Icon-only buttons must have accessible labels

### Form Components

- All form fields must be keyboard accessible
- Labels must be programmatically associated with inputs
- Error messages must be focusable and associated with fields
- Required fields must be clearly indicated
- Form submission must not happen on Enter in text fields unless expected

### Navigation Components

- Navigation menus must be keyboard navigable
- Breadcrumb links must be in tab order
- Skip links should be provided for main content
- Current location must be clearly indicated

### Modals and Dialogs

- Must be keyboard accessible
- Focus must move into the modal when opened
- Escape must close the modal
- Focus must return to the triggering element when closed
- No keyboard traps within the modal

### Custom Widgets

- Tabs: Arrow keys to navigate, Enter/Space to select
- Dropdowns: Arrow keys to navigate, Enter/Space to open/select, Escape to close
- Accordions: Enter/Space to toggle
- Carousels: Arrow keys to navigate, Enter/Space to select

## Keyboard Interaction Patterns

### Standard Patterns

- **Tab**: Move focus forward
- **Shift+Tab**: Move focus backward
- **Enter/Space**: Activate buttons and links
- **Arrow keys**: Navigate within composite widgets
- **Escape**: Close modals, menus, cancel operations
- **Home/End**: Jump to first/last item in a list

### Cedar-Specific Patterns

Cedar components should follow these keyboard patterns:

- **CdrButton**: Enter or Space to activate
- **CdrInput**: Tab to navigate, Enter should not submit form
- **CdrSelect**: Arrow keys to navigate options, Enter/Space to select
- **CdrModal**: Escape to close, focus trap within modal
- **CdrTabs**: Arrow keys to navigate tabs, Enter/Space to select
- **CdrAccordion**: Enter/Space to toggle panel

## Checklist for Cedar Components

- [ ] All interactive elements are keyboard focusable
- [ ] Focus indicator is clearly visible on all backgrounds
- [ ] Tab order follows logical reading order
- [ ] No keyboard traps (Escape always provides a way out)
- [ ] Custom widgets support expected keyboard patterns
- [ ] Skip links provided for repetitive navigation
- [ ] No mouse-only interactions without keyboard alternatives
- [ ] Destructive actions have confirmation dialogs
- [ ] Time limits can be extended or disabled
- [ ] Focus returns to triggering element after closing overlays

## Common Issues and Solutions

### Issue: Invisible focus indicator

**Solution**: Ensure Cedar's focus styles are applied and visible on all backgrounds

### Issue: Keyboard trap in modal

**Solution**: Implement focus trap that allows Escape to close and returns focus on dismiss

### Issue: Custom widget doesn't support arrow keys

**Solution**: Add ARIA attributes and keyboard event handlers to match standard patterns

### Issue: Too many tab stops

**Solution**: Use `tabindex="-1"` on decorative elements, provide skip links

### Issue: Mouse-only dropdown

**Solution**: Add keyboard support with arrow keys, Enter/Space, Escape

## Resources

- [Original ACT document](https://github.com/microsoft/Microsoft-Accessibility/blob/main/Accessibility-Considerations-Toolkit/considerations/4.2.7-keyboard-interaction.md)
- [Cedar Accessibility Guidelines](https://cedar.rei.com/guidelines/accessibility)
- [WCAG 2.1 Guidelines - Keyboard Accessible](https://www.w3.org/WAI/WCAG21/quickref/#keyboard-accessible)
- [Axe DevTools](https://www.deque.com/axe/)
