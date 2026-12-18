# Chip — Figma to Cedar mapping (component-verification-015)

- Component: `CdrChip` (`rei-cedar/src/components/chip/`)
- Figma source: `docs/figma/web-light.tokens.9.json` (web-light, **v9 beta**, approval pending; values may change)
- Figma scope: `chip/*` only
- Cedar sources: `CdrChip.tokens.ts`, `styles/vars/CdrChip.maps.scss`, `styles/vars/CdrChip.vars.scss`, `styles/CdrChip.module.scss`
- Value source of truth: **Figma**. Cedar naming/contract may differ; differences are recorded as rulings/notes.
- Status: hooks generated and wired (`hooks: true`); selected-surface ruling awaits design sign-off. No final design sign-off recorded.

## Token mapping (Figma `chip/*`)

| Figma variable                  | Figma value (web-light v9) |                 Figma mapped token (alias) | Cedar semantic token / contract                                     | CSS custom prop (hook)             | Cedar mapped token (resolved)                     | Match (name/value)                        | Notes / ruling                                                                                                  |
| ------------------------------- | -------------------------- | -----------------------------------------: | ------------------------------------------------------------------- | ---------------------------------- | ------------------------------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `chip/surface-unselected`       | `#FFFFFF`                  |    `color/selection/surface/neutral-trace` | `default.rest.surface = fullPath(surface-neutral-trace)`            | `--cdr-chip-surface`               | `--cdr-surface-neutral-trace` (#FFFFFF)           | **match**                                 |                                                                                                                 |
| `chip/surface-unselected-hover` | `#F7F7F5`                  |    `color/selection/surface/neutral-faint` | `default.hover.surface = "neutral-subtle"` (control)                | `--cdr-chip-surface-hover`         | `--cdr-control-surface-neutral-subtle` (#F7F7F5)  | value **match** / name differs            | Figma uses selection token; Cedar uses control token with same value.                                           |
| `chip/surface-disabled`         | `#FFFFFF`                  |    `color/selection/surface/neutral-trace` | `default.disabled.surface = fullPath(surface-neutral-trace)`        | `--cdr-chip-surface-disabled`      | `--cdr-surface-neutral-trace` (#FFFFFF)           | **match**                                 |                                                                                                                 |
| `chip/surface-selected`         | `#EAE7E4`                  |          `color/selection/surface/neutral` | `selected.rest.surface = "natural-bold"` (control)                  | `--cdr-chip-selected-surface`      | `--cdr-control-surface-natural-bold` (#DDD4BC)    | **MISMATCH (Figma wins)**                 | Figma selected surface is neutral #EAE7E4. Cedar uses natural-bold #DDD4BC (different hue/value). Needs ruling. |
| `chip/text`                     | `#4C473E`                  |             `color/selection/text/neutral` | `default.rest.text = "neutral-prominent"`                           | `--cdr-chip-text`                  | `--cdr-control-text-neutral-prominent` (#4C473E)  | value **match** / name differs            |                                                                                                                 |
| `chip/text-disabled`            | `#CECAC3`                  |       `color/selection/text/neutral-trace` | `default.disabled.text = "neutral-faint"`                           | `--cdr-chip-text-disabled`         | `--cdr-control-text-neutral-faint` (#CECAC3)      | value **match** / name differs            |                                                                                                                 |
| `chip/border`                   | `#979187`                  |    `color/selection/border/neutral-subtle` | `default.rest.border = fullPath(border-neutral-prominent)`          | `--cdr-chip-border`                | `--cdr-border-neutral-prominent` (#979187)        | value **match** / name differs            |                                                                                                                 |
| `chip/border-disabled`          | `#CECAC3`                  |     `color/selection/border/neutral-faint` | `default.disabled.border = fullPath(border-neutral)`                | `--cdr-chip-border-disabled`       | `--cdr-border-neutral` (#CECAC3)                  | value **match** / name differs            |                                                                                                                 |
| `chip/border-selected`          | `#4C473E`                  |      `color/selection/border/neutral-bold` | `selected.rest/focus/active.border = "neutral-bold"`                | `--cdr-chip-selected-border`       | `--cdr-control-border-neutral-bold` (#4C473E)     | value **match** / token namespace differs |                                                                                                                 |
| `chip/border-selected-hover`    | `#746E63`                  | `color/selection/border/neutral-prominent` | `selected.hover.border = fullPath(action-border-neutral-prominent)` | `--cdr-chip-selected-border-hover` | `--cdr-action-border-neutral-prominent` (#746E63) | **match**                                 |                                                                                                                 |
| `chip/border-selected-focus`    | `#4C473E`                  |      `color/selection/border/neutral-bold` | `selected.focus-visible.border = "neutral-bold"`                    | `--cdr-chip-selected-border-focus` | `--cdr-control-border-neutral-bold` (#4C473E)     | value **match** / namespace differs       |                                                                                                                 |
| `chip/icon-action`              | `#4C473E`                  |           `color/action/icon/neutral-bold` | default icon uses `icon: "neutral-intense"`                         | `--cdr-chip-icon`                  | `--cdr-control-icon-neutral-intense` (#4C473E)    | value **match** / name differs            |                                                                                                                 |
| `chip/icon-action-disabled`     | `#D7D4CE`                  |         `color/action/icon/neutral-subtle` | _(no explicit disabled icon hook in contract)_                      | _(none)_                           | n/a                                               | **gap**                                   | Figma token exists; Cedar chip has no disabled icon color hook.                                                 |
| `chip/icon-selection-disabled`  | `#CECAC3`                  |     `color/selection/border/neutral-faint` | _(none explicit)_                                                   | _(none)_                           | n/a                                               | **gap**                                   |                                                                                                                 |
| `chip/icon-selection`           | `#4C473E`                  |      `color/selection/border/neutral-bold` | _(none explicit selected icon hook)_                                | _(none)_                           | value related to selected border/text             | **gap/name mismatch**                     |                                                                                                                 |

## Cedar-only / gaps

- Chip contract is Control-oriented; Figma chip tokens are mostly Selection-namespaced. Many values match but namespaces differ.
- Selected surface is a real value mismatch (#DDD4BC Cedar natural-bold vs #EAE7E4 Figma selection neutral) — needs design ruling.
- No icon-disabled/icon-selection-specific hooks in Cedar.

## Rulings / decisions

- **Hooks published.** `CdrChip.tokens.ts` sets `hooks: true`; `CdrChip.hooks.scss` is generated and the stylesheet reads the generated flat names (`--cdr-chip-surface`, `-text`, `-border`, `-icon`, each with `-hover/-focus/-active/-disabled`, plus `--cdr-chip-selected-*`). The retired names (`--cdr-chip-background-color-*`, `--cdr-chip-box-shadow-color-*`, `--cdr-chip-text-color*`, `--cdr-chip-fill-color`) no longer apply; this is a breaking rename for consumers of those overrides and needs a release note.
- **Naming (name differs, value matches).** Figma names chip tokens in the Selection namespace; Cedar's contract resolves them through Control (and Universal for white surface/outlines). Values are identical, so the namespace difference is kept deliberately. No silent normalization.
- **Selected surface aligned to Figma.** `selected.*.surface` changed from `natural-bold` (#DDD4BC) to control `neutral` (#EAE7E4) for rest, hover, focus and active. This is a visible change for consumers (called out in the PR and design-review story).
- **State behavior aligned to Figma** (measured in Storybook): unselected hover is a 1px border with an elevated shadow (was 2px); unselected pressed is the neutral surface with a 1px border and raised shadow (was 3px); selected rest is a 1px border (was 2px); selected hover is a 2px #746E63 border with an elevated shadow and no longer identical to rest. Focus rings now use `:focus-visible`, so a mouse click no longer leaves a selected chip with a 3px ring that hid the rest and hover states.
- **Icon gaps.** Figma defines `icon-action-disabled`, `icon-selection` and `icon-selection-disabled`; Cedar's contract has one icon role, so no extra hooks were added (the icon inherits text color via `fill`). Recorded as gaps for design to confirm.

## Figma gaps (for a Figma bug)

- No **Selected + Disabled** variant (Unselected has Disabled; Selected has Rest, Hover, Focus, Pressed only).
- No **Default / action chip** pattern. Cedar documents four chip types (Default, Stateful, Filter, Selection; `cedar-site-nuxt/content/components/chip/1.purpose.md`), and Default "performs a discrete action", but every Figma variant is Status=Unselected or Selected, and Unselected + Pressed uses the selected surface. Figma does not say how a chip that never stays selected presses.
- Icon-only color tokens (`icon-action-disabled`, `icon-selection*`) have no Cedar hook (see above).

## v17.1.0 comparison (measured in Storybook, selected chip)

| State            | v17.1.0 (shipped)               | This branch                    | Figma                          |
| ---------------- | ------------------------------- | ------------------------------ | ------------------------------ |
| Selected rest    | #D5CFC3, 2px inset              | #EAE7E4, 1px #4C473E           | #EAE7E4, 1px #4C473E           |
| Selected hover   | #EDEAE3, 2px #736E65, no shadow | #EAE7E4, 2px #746E63, elevated | #EAE7E4, 2px #746E63, elevated |
| Selected pressed | #EDEAE3, 3px, raised            | #EAE7E4, 3px                   | #EAE7E4, 3px                   |
| Unselected hover | 2px border                      | 1px border, elevated           | 1px border, elevated           |

v17.1.0 predates the semantic colors, so its values are different hexes; its behavior (no ring left after a click) is what this branch restores. No `v17.0.1` tag or npm version exists.

## Evidence / gaps

- Pre/post captures in `docs/figma/captures/chip/`: post re-captured after the state alignment and the story restructure (default, disabled, filter, multiple default chips, toggle, toggle selected, single choice, multiple choice). `with-icon-left` and `selected` were retired with the stories that produced them (icon-left is now toggle-only, X is filter-only).
- Design tab: `CdrChip.design.ts` + `parameters.design` on the Chip stories; `design-panel.spec.ts` pins 26 rows (21 color hooks + 5 shape/typography).
- Dark mode not validated (web-light only export).
