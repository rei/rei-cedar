---
name: verifying-in-browser
description: "Captures browser evidence for rendered UI and docs work. Use when rendered UI or docs work needs browser evidence: real Storybook at multiple viewports, console, overflow and accessibility."
---

# Verify Cedar in Browser

Don't trust that code is correct — run it and look. This skill proactively checks Cedar Storybook rendering after UI changes.

## This produces hard evidence

For `verification-class: rendered`, the report from this skill plus the automated Playwright/vitest output are the `browser-evidence` artifact required before the PR goes to the engineer. Save the report to a file and pass it to `scripts/record-verification.py --class rendered --browser-command ... --browser-report <path>`. A passing build alone never satisfies the gate.

## Fast path — the automated suite

```bash
cd ../rei-cedar
npm test
```

That runs vitest plus Playwright (`chromium`, `firefox`, `webkit`): `a11y.spec.ts` (axe WCAG 2.2 AA on two palettes), `filmstrip-resize.spec.ts` (390/412/768/1200px and overflow), `visual-review.spec.ts` (screenshots), and `component-variables/all.spec.ts`. Capture the full output — it goes into the browser evidence artifact. A screenshot diff is a finding.

## Looking at a specific change

For Cedar components, use Storybook:

1. `cd rei-cedar && npm run storybook` (background, port 6006)
2. Navigate to the component story in Storybook
3. Check at multiple viewports: 375px (mobile), 768px (tablet), 1280px (desktop)
4. Exercise the changed interaction with keyboard and mouse
5. Check browser console for errors
6. Verify accessibility with axe DevTools or Storybook a11y addon
7. Stop Storybook when done

For isolated component testing, use the Storybook iframe URL:
`http://localhost:6006/iframe.html?id=<component>--<story>&viewMode=story`

## Viewports to test

- **375px** - Mobile baseline
- **768px** - Tablet
- **1280px** - Desktop baseline
- **1920px** - Large desktop (if component is used in wide layouts)

## What to check

### Rendering
- Component renders without visual artifacts
- No horizontal overflow at any viewport
- Text wraps correctly
- Images load properly
- No FOUC (flash of unstyled content)

### Console
- No JavaScript errors
- No warnings about deprecated APIs
- No network failures for assets

### Accessibility
- Keyboard navigation works (Tab, Enter, Space, Escape, arrow keys)
- Focus indicators are visible
- Screen reader announces interactive elements correctly
- Color contrast meets WCAG AA
- No aria-hidden on focusable elements

### Interaction
- Click/tap targets are at least 44px
- Hover states work with mouse
- Pressed states work with touch
- Disabled states are visually distinct
- Loading states are clear

### Responsive
- Layout adapts correctly at breakpoints
- No content clipped at smaller viewports
- Touch targets remain usable on mobile
- Text remains readable at all sizes

## Report format (save to a file)

```
Verified: [component name] at [viewports checked]
- Rendering: OK / Issues found
- Console: Clean / Errors found
- Accessibility: OK / Issues found
- Interaction: OK / Issues found
- Responsive: OK / Issues found
- Automated suite: PASS / FAIL (vitest + Playwright, with command and exit code)

[Detailed list of any issues found with screenshots if applicable]
```

Store this report where `record-verification.py --browser-report` can read it; the script copies it into `audits/verification/` and cites it from the candidate.

## When to use

Use this skill proactively after:
- Adding a new component
- Refactoring an existing component
- Changing component props or API
- Updating styling or tokens
- Fixing a bug that affects rendering

This is the required experience check before rendered work is sent for engineer review.
