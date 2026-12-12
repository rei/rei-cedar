---
name: cedar-docs
description: "Generates and validates Cedar release notes. Use when generating or validating Cedar release notes for rei-cedar or rei-cedar-tokens."
argument-hint: "Version"
---

## Overview

This Cedar documentation skill generates clear, actionable release notes for Cedar design system updates. It reads release intent, applies editorial rules, and produces human-readable markdown that renders correctly in both the Storybook docs page and as standalone markdown.

The generated markdown file is placed in `releaseNotes/` and consumed by `scripts/storybook-release-notes.ts`, which passes it through `.storybook/release-notes/markdown-to-html.ts`. The HTML is styled by `.storybook/_content.scss`. **The markdown must follow the exact structure below or the Storybook renderer will break.**

## Resources

- Editorial rules: `scripts/agent-config/editorial.json`
- Schema: `scripts/agent-config/release-notes.schema.json`
- Release intent: `docs/releases/release-intent.md`
- Storybook renderer: `.storybook/release-notes/markdown-to-html.ts`
- Storybook styles: `.storybook/_content.scss`
- Golden exemplar (rei-cedar): `releaseNotes/2026-05-20-cedar-17.md`
- Golden exemplar (rei-cedar-tokens): `releaseNotes/2026-05-20-cedar-tokens-14.md`

## Process

1. Read the release-intent.md file to understand what changed and what consumers will care about most
2. Read editorial.json to understand tone, voice, and structure requirements
3. Read release-notes.schema.json to understand the expected data structure
4. Read the golden exemplar for the target repo to calibrate structure and tone
5. Generate the release notes markdown file in `releaseNotes/`
6. Run `node scripts/storybook-release-notes.ts` to regenerate the Storybook data
7. Verify rendering in Storybook (`pnpm run storybook`)

## Markdown Structure Specification

The generated file must follow this exact structure. The Storybook `markdown-to-html.ts` parser handles these specific patterns.

### Frontmatter

```yaml
---
default: true
version: X.Y.Z
date: YYYY-MM-DD
---
```

### Document skeleton

```markdown
# Release notes – vX.Y.Z

## Overview

[2–4 sentences. Consumer value first. End with bold co-release notice if applicable.]

<details>
<summary>## Migration guide</summary>

### Must update
[Required breaking changes — checkbox items]

### Optional update
[Recommended improvements — checkbox items with "Updated:" or "New:" prefixes]

### New deliverables
[Brand-new capabilities not replacing anything — checkbox items with "New:" prefix]

### To get the most out of this update
[Plain text list of capabilities enabled, no checkboxes]

</details>

<details>
<summary>## New features</summary>

[Feature entries with business value]

</details>

<details>
<summary>## Breaking changes</summary>

[Breaking change entries with Why/Before/After/Migrate]

</details>

<details>
<summary>## Be Aware Of</summary>

### Bug fixes
[Bug fix entries]

### Notices
[Gotchas and compatibility notes]

</details>
```

### Section order

1. Overview (NOT in an accordion)
2. Migration guide (accordion)
3. New features (accordion)
4. Breaking changes (accordion)
5. Be Aware Of (accordion)

**Do NOT include:** "Changes in this branch", "Component API changes" as a standalone section (fold into Breaking changes if needed), metadata stamps, agent comments, file counts, or file paths as change descriptions.

## Accordion Formatting Rules

The Storybook parser recognizes this exact pattern:

```html
<details>
<summary>## Section Title</summary>

[content]

</details>
```

**Critical rules:**
- `<summary>` must contain the `##` heading inline: `<summary>## Migration guide</summary>`
- There must be a blank line after `<summary>` before content starts
- There must be a blank line before `</details>`
- No nesting of `<details>` inside `<details>`
- The parser wraps content after `</summary>` in `<div class="accordion-content">` automatically — do NOT add this div in the markdown

## Migration Guide Format

### Must update items

Checkbox format. Bold title, em-dash, description. Code blocks for concrete steps.

```markdown
- [ ] **Bold action title** — description of what must change and why

  ```diff
  - old import or code
  + new import or code
  ```
```

For co-release dependencies, include a combined install command:

```markdown
- [ ] **Upgrade all Cedar packages together** — upgrade `@rei/cedar`, `@rei/cdr-tokens`, and `@rei/cdr-component-variables` together in the same change. Cedar 17, Tokens 14, and Component Variables 11 are a coordinated release.

  ```
  npm install @rei/cedar@17 @rei/cdr-tokens@14 @rei/cdr-component-variables@11
  ```
```

### Optional update items

Use **"Updated:"** prefix for changes to existing imports where legacy paths still work:

```markdown
- [ ] **Updated:** CSS imports (if using a single bundle):

  ```diff
  - import '@rei/cdr-tokens/dist/rei-dot-com/cdr-tokens.css'
  + import '@rei/cdr-tokens/css/color'
  ```

  Legacy paths continue to work for backwards compatibility. See the [CSS Consumer Contract](?path=/docs/consumer-contract-css--docs) for migration guidance.
```

### New deliverables

Use **"New:"** prefix for brand-new capabilities that don't replace anything:

```markdown
- [ ] **New:** TypeScript type imports — per-foundation type modules for type-safe token keys:

  ```typescript
  import type { CdrColorKey } from '@rei/cdr-tokens/types/color';
  ```
```

### Distinguishing Must vs Optional

- **Must update:** The old path/API is removed or will cause build failures
- **Optional update:** The old path/API still works but the new one is better. Always note backwards compatibility explicitly: "Legacy paths continue to work for backwards compatibility"
- **New deliverables:** Entirely new capability, nothing to migrate from

### To get the most out of this update

Plain text list (no checkboxes). Each item is a one-line capability summary:

```markdown
### To get the most out of this update
This release enables the following new capabilities:
- Import individual components for smaller bundles
- Per-component TypeScript props at the package root with clean imports
```

## New Features Format

Each feature entry has 4 parts:

```markdown
- **Bold capability title** — what a team can now do. Before this release, [what the old situation was]. Now [what changed]. [Additional detail if needed.]
  **Business value:** [Impact chain: technical benefit → user benefit → business outcome]
  To get started: `concrete code example`
```

**Rules:**
- Lead with the capability, not the implementation
- Include before/after context (if entirely net-new, say so explicitly)
- **Business value** line is mandatory — use the `→` chain format
- "To get started" line with a concrete import or code snippet
- If there's no code to show, omit "To get started" but keep business value

## Breaking Changes Format

Each entry uses the Why/Before/After/Migrate pattern:

```markdown
- **Bold subject** — one-line description
  - **Why:** reason for the change
  - **Before:** what the old behavior/API was
  - **After:** what the new behavior/API is
  - **Migrate:** concrete migration step
```

## Internal Links

Use Storybook-relative URLs for internal documentation links:

```markdown
See the [Consumer Contract](?path=/docs/consumer-contract-overview--docs) for details.
```

**Do NOT use:**
- Full GitLab/external URLs (behind auth)
- Absolute Storybook URLs (breaks across environments)

## Import Path Conventions

### rei-cedar
- Barrel import: `import { CdrButton } from '@rei/cedar'`
- Per-component import: `import CdrButton from '@rei/cedar/CdrButton'` (PascalCase, matches component name)
- Type import: `import type { CdrButtonProps } from '@rei/cedar'`
- Stylesheet: `import '@rei/cedar/dist/cedar.css'`

### rei-cedar-tokens
- Per-category CSS: `import '@rei/cdr-tokens/css/color'`
- Per-category SCSS: `@use '@rei/cdr-tokens/scss/color' as color`
- TypeScript types: `import type { CdrColorKey } from '@rei/cdr-tokens/types/color'`
- Runtime constants: `import { CdrBreakpointLg } from '@rei/cdr-tokens/tokens'`
- Semantic types: `import { CdrBreakpointOrder } from '@rei/cdr-tokens/types'`

## Storybook Rendering Notes

The `markdown-to-html.ts` parser handles:
- Fenced code blocks (``` with language)
- Diff blocks (```diff with +/- coloring)
- Checkbox list items (`- [ ]` and `- [x]`)
- Nested lists (indented with 2 spaces)
- Inline markdown (bold, code, links)
- `<details>`/`<summary>` accordion pairs
- `<summary>## heading</summary>` — rendered as `<h2>` inside the summary

The `_content.scss` styles:
- Accordion borders, padding, and border-radius
- `.accordion-content` wrapper with left/right padding
- Parent list items get bullets; nested items do not (`.indent` class)
- Code blocks inside list items are indented to match
- Checkboxes render inline with list items

**Things that break rendering:**
- Nested `<details>` (not supported)
- Missing blank lines around `<details>`/`</details>` tags
- `<summary>` on a separate line from the heading text
- Agent metadata comments (stripped but waste space)
- "Changes in this branch" sections (removed for rei-cedar, accordion for tokens)

## Editorial Guidelines (v2.0.0)

- Voice: Active, candid senior engineer
- Case: Sentence case (first word and proper nouns only)
- Numerals: Always use digits (1, 2, 3, not one, two, three)
- Focus on consumer value first, implementation details second
- Include concrete before/after capability comparisons
- Name specific tokens, props, and import paths in migration steps
- Business value is mandatory for every New Features entry
- Co-release dependencies must be stated in Overview (bold) and Migration guide

## Quality Checks

- Would a senior engineer understand this in one read?
- Does this read like it was copied from a ticket? If yes, rewrite.
- Does the overview open with consumer value, not implementation?
- Can the reader answer "what can I do now that I could not do before?"
- Are migration steps concrete enough to write a codemod from?
- Does every New Features entry have a **Business value** line?
- Are Must/Optional/New deliverables correctly categorized?
- Do all internal links use Storybook-relative URLs?
- Are import paths using the correct conventions (PascalCase for components)?
- Does the markdown render correctly in Storybook? (Run `pnpm run storybook` to verify)
- Is there any content that should be in the release notes but is only on the doc site?

## Post-Generation Checklist

After generating release notes:
1. Run `node scripts/storybook-release-notes.ts` to regenerate Storybook data
2. Run `pnpm run storybook` and visually verify the Release Notes page
3. Confirm all accordions open/close correctly
4. Confirm code blocks render with syntax highlighting
5. Confirm checkboxes are visible and properly indented
6. Confirm no broken links
7. Cross-reference with the official doc site release notes to ensure no content is missing
