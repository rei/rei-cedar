---
title: 'Alternatives to Color Cues'
category: 'Visual'
adapted_from: 'Microsoft Accessibility Considerations Toolkit'
original_file: '4.2.3-alternatives-to-colour-cues.md'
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

# Alternatives to Color Cues

Color should never be the only way to convey information. Users with color vision deficiencies (color blindness) or those using high contrast modes may not perceive color differences.

## Evaluation Considerations

When evaluating Cedar components, check:

- **Color alone**: Is color the only means of conveying meaning?
- **Text labels**: Are text labels provided alongside color indicators?
- **Patterns**: Are patterns or shapes used in addition to color?
- **Icons**: Are icons used to supplement color coding?
- **Contrast**: Do color differences have sufficient contrast?

## Cedar Component Requirements

### Status Indicators

- Success, error, warning states must have text labels or icons
- Color alone should not indicate status
- Use Cedar's status components with built-in labels

### Form Validation

- Error states must have text messages
- Required fields must be clearly indicated with text
- Success indicators should include text or icons

### Data Visualization

- Charts and graphs must use patterns or textures in addition to color
- Legends must be clear and descriptive
- Data points should be distinguishable without color

### Navigation

- Active states must have indicators beyond color (underline, bold, icon)
- Hover states should include visual cues beyond color change

## Checklist for Cedar Components

- [ ] Information not conveyed by color alone
- [ ] Text labels provided for color-coded elements
- [ ] Icons or patterns supplement color coding
- [ ] Status indicators have text labels
- [ ] Form errors have text messages
- [ ] Charts use patterns in addition to color
- [ ] Active states have non-color indicators

## Resources

- [Original ACT document](https://github.com/microsoft/Microsoft-Accessibility/blob/main/Accessibility-Considerations-Toolkit/considerations/4.2.3-alternatives-to-colour-cues.md)
- [Cedar Accessibility Guidelines](https://cedar.rei.com/guidelines/accessibility)
- [WCAG 2.1 Guidelines - Use of Color](https://www.w3.org/WAI/WCAG21/quickref/#use-of-color)
