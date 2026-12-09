# Chip — Figma to Cedar mapping (component-verification-015)

- Component: `CdrChip` (`rei-cedar/src/components/chip/`)
- Figma source: `/Users/mhewson/Downloads/web-light.tokens 9.json` (web-light, **v9 beta**, approval pending; values may change)
- Figma scope: `chip/*` only
- Cedar sources: `CdrChip.tokens.ts`, `styles/vars/CdrChip.maps.scss`, `styles/vars/CdrChip.vars.scss`, `styles/CdrChip.module.scss`
- Value source of truth: **Figma**. Cedar naming/contract may differ; differences are recorded as rulings/notes.
- Status: mapping draft for sign-off. No final design sign-off recorded.

## Token mapping (Figma `chip/*`)

| Figma variable | Figma value (web-light v9) | Figma mapped token (alias) | Cedar semantic token / contract | CSS custom prop (hook) | Cedar mapped token (resolved) | Match (name/value) | Notes / ruling |
|---|---|---:|---|---|---|---|---|
| `chip/surface-unselected` | `#FFFFFF` | `color/selection/surface/neutral-trace` | `default.rest.surface = fullPath(surface-neutral-trace)` | `--cdr-chip-background-color-rest` | `--cdr-surface-neutral-trace` (#FFFFFF) | **match** | |
| `chip/surface-unselected-hover` | `#F7F7F5` | `color/selection/surface/neutral-faint` | `default.hover.surface = "neutral-subtle"` (control) | `--cdr-chip-background-color-hover` | `--cdr-control-surface-neutral-subtle` (#F7F7F5) | value **match** / name differs | Figma uses selection token; Cedar uses control token with same value. |
| `chip/surface-disabled` | `#FFFFFF` | `color/selection/surface/neutral-trace` | `default.disabled.surface = fullPath(surface-neutral-trace)` | `--cdr-chip-background-color-disabled` | `--cdr-surface-neutral-trace` (#FFFFFF) | **match** | |
| `chip/surface-selected` | `#EAE7E4` | `color/selection/surface/neutral` | `selected.rest.surface = "natural-bold"` (control) | `--cdr-chip-background-color-selected-rest` | `--cdr-control-surface-natural-bold` (#DDD4BC) | **MISMATCH (Figma wins)** | Figma selected surface is neutral #EAE7E4. Cedar uses natural-bold #DDD4BC (different hue/value). Needs ruling. |
| `chip/text` | `#4C473E` | `color/selection/text/neutral` | `default.rest.text = "neutral-prominent"` | `--cdr-chip-text-color` | `--cdr-control-text-neutral-prominent` (#4C473E) | value **match** / name differs | |
| `chip/text-disabled` | `#CECAC3` | `color/selection/text/neutral-trace` | `default.disabled.text = "neutral-faint"` | `--cdr-chip-text-color-disabled` | `--cdr-control-text-neutral-faint` (#CECAC3) | value **match** / name differs | |
| `chip/border` | `#979187` | `color/selection/border/neutral-subtle` | `default.rest.border = fullPath(border-neutral-prominent)` | `--cdr-chip-box-shadow-color-rest` | `--cdr-border-neutral-prominent` (#979187) | value **match** / name differs | |
| `chip/border-disabled` | `#CECAC3` | `color/selection/border/neutral-faint` | `default.disabled.border = fullPath(border-neutral)` | `--cdr-chip-box-shadow-color-disabled` | `--cdr-border-neutral` (#CECAC3) | value **match** / name differs | |
| `chip/border-selected` | `#4C473E` | `color/selection/border/neutral-bold` | `selected.rest/focus/active.border = "neutral-bold"` | `--cdr-chip-box-shadow-color-selected-rest` | `--cdr-control-border-neutral-bold` (#4C473E) | value **match** / token namespace differs | |
| `chip/border-selected-hover` | `#746E63` | `color/selection/border/neutral-prominent` | `selected.hover.border = fullPath(action-border-neutral-prominent)` | `--cdr-chip-box-shadow-color-selected-hover` | `--cdr-action-border-neutral-prominent` (#746E63) | **match** | |
| `chip/border-selected-focus` | `#4C473E` | `color/selection/border/neutral-bold` | `selected.focus-visible.border = "neutral-bold"` | `--cdr-chip-box-shadow-color-selected-focus` | `--cdr-control-border-neutral-bold` (#4C473E) | value **match** / namespace differs | |
| `chip/icon-action` | `#4C473E` | `color/action/icon/neutral-bold` | default icon uses `icon: "neutral-intense"` | `--cdr-chip-fill-color` | `--cdr-control-icon-neutral-intense` (#4C473E) | value **match** / name differs | |
| `chip/icon-action-disabled` | `#D7D4CE` | `color/action/icon/neutral-subtle` | *(no explicit disabled icon hook in contract)* | *(none)* | n/a | **gap** | Figma token exists; Cedar chip has no disabled icon color hook. |
| `chip/icon-selection-disabled` | `#CECAC3` | `color/selection/border/neutral-faint` | *(none explicit)* | *(none)* | n/a | **gap** | |
| `chip/icon-selection` | `#4C473E` | `color/selection/border/neutral-bold` | *(none explicit selected icon hook)* | *(none)* | value related to selected border/text | **gap/name mismatch** | |

## Cedar-only / gaps

- Chip contract is Control-oriented; Figma chip tokens are mostly Selection-namespaced. Many values match but namespaces differ.
- Selected surface is a real value mismatch (#DDD4BC Cedar natural-bold vs #EAE7E4 Figma selection neutral) — needs design ruling.
- No icon-disabled/icon-selection-specific hooks in Cedar.

## Rulings / decisions (proposed)

- **No code changes applied in this pass** (namespace/value mismatch requires ruling: especially selected surface #DDD4BC vs #EAE7E4). Mapping records explicit delta.
- Recommend aligning selected surface to Figma `#EAE7E4` (selection surface neutral) after design confirmation.

## Evidence / gaps

- Pre/post captures in `docs/figma/captures/chip/` (baseline-identical; no code change).
- Dark mode not validated (web-light only).
