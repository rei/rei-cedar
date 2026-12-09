# Accordion — Figma to Cedar mapping (component-verification-006)

- Component: `CdrAccordion` (`rei-cedar/src/components/accordion/`)
- Figma source: `/Users/mhewson/Downloads/web-light.tokens 9.json` (web-light, **v9 beta**, approval pending; values may change)
- Figma scope: `accordion/*` only
- Cedar sources: `CdrAccordion.tokens.ts`, `styles/vars/CdrAccordion.hooks.scss` (generated), `styles/CdrAccordion.module.scss`
- Value source of truth: **Figma** (per mhewson). Cedar naming/contract may differ; differences are recorded as rulings/notes.
- Status: mapping draft for sign-off. No final design sign-off recorded.

## Token mapping (Figma `accordion/*`)

| Figma variable | Figma value (web-light v9) | Figma mapped token (alias) | Cedar semantic token / contract | CSS custom prop (hook) | Cedar mapped token (resolved) | Match (name/value) | Notes / ruling |
|---|---|---:|---|---|---|---|---|
| `accordion.border` | `#CECAC3` | `color/control/border/neutral-faint` | `frame.rest.border = "neutral-faint"` | `--cdr-accordion-border` | `--cdr-control-border-neutral-faint` (#CECAC3) | name: close/value-aligned / value: **match** | Figma codeSyntax names `--cdr-accordion-border`; Cedar hook matches. Semantic token aligns. |
| `accordion.label.surface` | `#FFFFFF` | `Primary/surface` | `header.extras.surface = transparent` (literal, rest) | `--cdr-accordion-label-surface` | `transparent` (literal) | name: **match** / value: **MISMATCH (Figma wins)** | Figma resolves to white surface. Cedar currently transparent. Apply Figma value: map to `neutral-trace` (#FFFFFF) / `--cdr-control-surface-neutral-trace` (or equivalent semantic chosen by contract). Needs contract update + regen. |
| `accordion.label.surface-hover` (renamed `surface-active` in Figma) | `#F7F7F5` (neutral-subtle, per design direction) | `color/control/surface/neutral-subtle` | `header.hover.surface = "neutral-subtle"` | `--cdr-accordion-label-surface-hover` | `--cdr-control-surface-neutral-subtle` (#F7F7F5) | name: **normalized** / value: **aligned (design ruling)** | Design ruling (mhewson): rest uses `label.surface`; hover/focus/active use the Figma hover token (renamed `surface-active`, value `neutral-subtle`). |
| `accordion.label.icon` | `#8E887D` | `color/control/icon/neutral-prominent` | `header.rest.icon = "neutral-prominent"` | `--cdr-accordion-label-icon` | `--cdr-control-icon-neutral-prominent` (#8E887D) | name: **match** / value: **match** | Hover/focus/active icon also use same Cedar semantic (no Figma state tokens). |
| `accordion.label.text` | `#4C473E` | `Primary/text` | `header.rest.text = "neutral-prominent"` | `--cdr-accordion-label-text` | `--cdr-control-text-neutral-prominent` (#4C473E) | name: **different token name, same value** / value: **match** | Figma alias is `Primary/text`; Cedar uses control text neutral-prominent. Value matches. Record normalization decision (keep Cedar control semantic vs Figma alias name). |
| `accordion.content.text` | `#4C473E` | `Primary/text` | `content.rest.text = "neutral-prominent"` | `--cdr-accordion-content-text` | `--cdr-control-text-neutral-prominent` (#4C473E) | name: **different token name, same value** / value: **match** | Same as label text. |
| `accordion.content.surface` | `#FFFFFF` | `Primary/surface` | `content.extras.surface = transparent` (literal) | `--cdr-accordion-content-surface` | `transparent` (literal) | name: **match** / value: **MISMATCH (Figma wins)** | Apply Figma value: map to neutral-trace (#FFFFFF) semantic. |

## Cedar-only hooks (no direct Figma v9 `accordion/*` token)

| Cedar hook | Figma variable | Figma mapped token (alias) | Cedar semantic token / contract | Cedar mapped token (resolved) | Match | Notes / ruling |
|---|---|---|---|---|---|---|
| `--cdr-accordion-label-surface-focus` | *(none in v9; uses hover/active ruling)* | `color/control/surface/neutral-subtle` | `header.focus-visible.surface = "neutral-subtle"` | `--cdr-control-surface-neutral-subtle` (#F7F7F5) | n/a (ruling applied) | Cedar extension aligned to Figma hover/active token per design ruling. |
| `--cdr-accordion-label-surface-active` | *(none in v9; uses hover/active ruling)* | `color/control/surface/neutral-subtle` | `header.active.surface = "neutral-subtle"` | `--cdr-control-surface-neutral-subtle` (#F7F7F5) | n/a (ruling applied) | Cedar extension aligned to Figma hover/active token per design ruling. |
| `--cdr-accordion-label-text-hover` | *(none)* | *(n/a)* | `header.hover.text = "neutral-prominent"` | `--cdr-control-text-neutral-prominent` (#4C473E) | value consistent with rest | Cedar-only state hook; no Figma conflict. |
| `--cdr-accordion-label-text-focus` | *(none)* | *(n/a)* | `header.focus-visible.text = "neutral-prominent"` | `--cdr-control-text-neutral-prominent` (#4C473E) | value consistent | Cedar-only state hook. |
| `--cdr-accordion-label-text-active` | *(none)* | *(n/a)* | `header.active.text = "neutral-prominent"` | `--cdr-control-text-neutral-prominent` (#4C473E) | value consistent | Cedar-only state hook. |
| `--cdr-accordion-label-icon-hover` | *(none)* | *(n/a)* | `header.hover.icon = "neutral-prominent"` | `--cdr-control-icon-neutral-prominent` (#8E887D) | value consistent | Cedar-only state hook. |
| `--cdr-accordion-label-icon-focus` | *(none)* | *(n/a)* | `header.focus-visible.icon = "neutral-prominent"` | `--cdr-control-icon-neutral-prominent` (#8E887D) | value consistent | Cedar-only state hook. |
| `--cdr-accordion-label-icon-active` | *(none)* | *(n/a)* | `header.active.icon = "neutral-prominent"` | `--cdr-control-icon-neutral-prominent` (#8E887D) | value consistent | Cedar-only state hook. |

## Rulings / decisions (proposed)

- **Value source of truth = Figma v9** (per mhewson). Apply the 3 value mismatches: `label.surface` transparent→#FFFFFF (neutral-trace), `label.surface-hover` neutral-faint→neutral (#EAE7E4), `content.surface` transparent→#FFFFFF (neutral-trace).
- **Name normalization:** keep Cedar hook names (`--cdr-accordion-*`) and Cedar control-semantic token contracts where value matches; record Figma alias names (`Primary/surface`, `Primary/text`, `color/control/*`) in this table. No silent rename.
- **Figma-only naming:** `accordion.border` has Figma codeSyntax `--cdr-accordion-border` (matches Cedar hook). Others have no codeSyntax in export.
- **Cedar-only states (focus/active surface):** no Figma token. Recommend aligning focus/active surface to hover (`neutral`) for consistency, but mark as explicit decision/ruling in PR (not from Figma). If design prefers different, adjust.
- **Dark mode:** web-light v9 only — **dark mode not validated / not captured**. Gap recorded.

## Pre/post capture plan

- **Pre (before Figma-value updates):** capture Storybook Accordion states on `main` baseline.
- **Post (after Figma-value updates):** capture same states after contract/map/style regeneration.
- States to capture: default, compact, border-aligned, opened/closed, hover/focus where representable, and Component variables page. Viewports: 375/768/1280/1920 where practical.

## Evidence / gaps

- This is a static export + source comparison; not design sign-off.
- Playwright captures required in `docs/figma/captures/accordion/`.
- No Figma tokens for disabled/dark/border-state variants; do not invent.
