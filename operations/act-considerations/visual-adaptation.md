---
title: 'Visual Adaptation'
category: 'Visual'
adapted_from: 'Microsoft Accessibility Considerations Toolkit'
original_file: '4.2.2-visual-adaptation.md'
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

# Visual Adaptation

Visual adaptation ensures Cedar components work for users with limited vision through text scaling, magnification, and high contrast modes.

## Evaluation Considerations

When evaluating Cedar components for visual adaptation, check:

- **Text reflow**: Does text wrap to fit containers at 200% zoom?
- **Magnification**: Is layout predictable at 3×–8× magnification?
- **High contrast**: Do elements remain visible in Windows High Contrast Mode?
- **Focus indicators**: Are focus indicators thick and high-contrast?
- **Visual landmarks**: Are section boundaries clear at high magnification?
- **Hover stability**: Do tooltips remain stable when panning magnified viewport?

## Cedar Component Requirements

### Typography

- Text must reflow without horizontal scrolling at 200% zoom
- Font sizes must respect user's browser/OS settings
- Line height must be sufficient for readability
- Text contrast must meet WCAG AA (4.5:1 for normal text, 3:1 for large text)

### Colors and Contrast

- All text must meet WCAG AA contrast ratios
- Focus indicators must be clearly visible on all backgrounds
- State changes (hover, active, disabled) must be distinguishable
- Color must not be the only means of conveying information

### Layout

- Layout must be responsive and work at different viewport sizes
- Related elements should be spatially co-located
- Content should be left-justified for efficient vertical panning
- Sufficient spacing between interactive elements

### Icons and Images

- Icons must have sufficient contrast or fallbacks
- Images must have appropriate alt text
- Decorative images should be hidden from screen readers
- Icons used as buttons must have accessible labels

## Checklist for Cedar Components

- [ ] Text reflows without horizontal scrolling at 200% zoom
- [ ] Layout is predictable at high magnification (3×–8×)
- [ ] All elements visible in Windows High Contrast Mode
- [ ] Focus indicators are thick and high-contrast
- [ ] Visual landmarks (dividers, headings) are clear
- [ ] Tooltips remain stable when panning
- [ ] Color not the only means of conveying information
- [ ] Text contrast meets WCAG AA (4.5:1 normal, 3:1 large)
- [ ] Icons have sufficient contrast or text fallbacks
- [ ] Drag-and-drop has keyboard alternatives

## Resources

- [Original ACT document](https://github.com/microsoft/Microsoft-Accessibility/blob/main/Accessibility-Considerations-Toolkit/considerations/4.2.2-visual-adaptation.md)
- [Cedar Accessibility Guidelines](https://cedar.rei.com/guidelines/accessibility)
- [WCAG 2.1 Guidelines - Contrast](https://www.w3.org/WAI/WCAG21/quickref/#contrast-minimum)
