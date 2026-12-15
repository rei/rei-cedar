# Checkbox — Figma to Cedar mapping (component-verification-003)

- Component: `CdrCheckbox` (`rei-cedar/src/components/checkbox/`)
- Figma source: `/Users/mhewson/Downloads/web-light.tokens 9.json` (web-light, **v9 beta**, approval pending; values may change)
- Figma scope: `checkbox/*` only
- Cedar sources: `CdrCheckbox.tokens.ts`, `styles/vars/CdrCheckbox.maps.scss` (generated), `styles/vars/CdrCheckbox.hooks.scss` (generated), `styles/CdrCheckbox.module.scss`
- Value source of truth: **Figma**. Cedar naming/contract may differ; differences are recorded as rulings/notes.
- Status: mapping draft for sign-off. No final design sign-off recorded.

## Token mapping (Figma `checkbox/*`)

| Figma variable | Figma value (web-light v9) | Figma mapped token (alias) | Cedar semantic token / contract | CSS custom prop (hook) | Cedar mapped token (resolved) | Match (name/value) | Notes / ruling |
|---|---|---:|---|---|---|---|---|
| `checkbox/control/surface` | `#F4F0E6` | `color/control/surface/natural-faint` | `default.rest.surface = "natural-faint"` | `--cdr-checkbox-control-surface` | `--cdr-control-surface-natural-faint` (#f4f0e626) | **name match; value differs (alpha)** | Aligned to the Figma alias (natural-faint). Installed token is `#f4f0e626` (alpha), Figma export is solid `#F4F0E6`; accepted per mhewson 2026-12-14. Export alpha loss to be flagged to design. |
| `checkbox/control/surface-hover` | `#F7F7F5` | `color/control/surface/neutral-subtle` | `default.hover.surface = "neutral-subtle"` | `--cdr-checkbox-control-surface-hover` | `--cdr-control-surface-neutral-subtle` (#F7F7F5) | **match** | |
| `checkbox/control/surface-focus` | `#F7F7F5` | `color/control/surface/neutral-subtle` | `default.focus-visible.surface = "neutral-subtle"` | `--cdr-checkbox-control-surface-focus` | `--cdr-control-surface-neutral-subtle` (#F7F7F5) | **match** | |
| `checkbox/control/surface-active` | `#F7F7F5` | `color/control/surface/neutral-subtle` | `default.active.surface = "neutral-subtle"` | `--cdr-checkbox-control-surface-active` | `--cdr-control-surface-neutral-subtle` (#F7F7F5) | **match** | |
| `checkbox/control/surface-disabled` | `#FCFCFB` | `color/control/surface/neutral-faint` | `default.disabled.surface = "neutral-faint"` | `--cdr-checkbox-control-surface-disabled` | `--cdr-control-surface-neutral-faint` (#FCFCFB) | **match** | |
| `checkbox/control/border` | `#8E887D` | `color/control/border/neutral` | `default.rest.border = "neutral"` | `--cdr-checkbox-control-border` | `--cdr-control-border-neutral` (#8E887D) | **match** | |
| `checkbox/control/border-hover` | `#171613` | `color/control/border/neutral-intense` | `default.hover.border = "neutral-intense"` | `--cdr-checkbox-control-border-hover` | `--cdr-control-border-neutral-intense` (#171613) | **match** | |
| `checkbox/control/border-focus` | `#171613` | `color/control/border/neutral-intense` | `default.focus-visible.border = "neutral-intense"` | `--cdr-checkbox-control-border-focus` | `--cdr-control-border-neutral-intense` (#171613) | **match** | |
| `checkbox/control/border-active` | `#171613` | `color/control/border/neutral-intense` | `default.active.border = "neutral-intense"` | `--cdr-checkbox-control-border-active` | `--cdr-control-border-neutral-intense` (#171613) | **match** | |
| `checkbox/control/border-disabled` | `#CECAC3` | `color/control/border/neutral-faint` | `default.disabled.border = "neutral-faint"` | `--cdr-checkbox-control-border-disabled` | `--cdr-control-border-neutral-faint` (#CECAC3) | **match** | |
| `checkbox/control/checked/surface` | `#4C473E` | `color/control/surface/neutral-bold` | `checked.rest.surface = "neutral-bold"` | `--cdr-checkbox-control-surface-checked` | `--cdr-control-surface-neutral-bold` (#4C473E) | **match** | |
| `checkbox/control/checked/surface-hover` | `#8E887D` | `color/control/surface/neutral-prominent` | `checked.hover.surface = "neutral-prominent"` | `--cdr-checkbox-control-surface-checked-hover` | `--cdr-control-surface-neutral-prominent` (#8E887D) | **match** | |
| `checkbox/control/checked/surface-focus` | `#8E887D` | `color/control/surface/neutral-prominent` | `checked.focus-visible.surface = "neutral-prominent"` | `--cdr-checkbox-control-surface-checked-focus` | `--cdr-control-surface-neutral-prominent` (#8E887D) | **match** | |
| `checkbox/control/checked/surface-active` | `#8E887D` | `color/control/surface/neutral-prominent` | `checked.active.surface = "neutral-prominent"` | `--cdr-checkbox-control-surface-checked-active` | `--cdr-control-surface-neutral-prominent` (#8E887D) | **match** | |
| `checkbox/control/checked/surface-disabled` | `#8E887D` | `color/control/surface/neutral-prominent` | `checked.disabled.surface = "neutral-prominent"` | `--cdr-checkbox-control-surface-checked-disabled` | `--cdr-control-surface-neutral-prominent` (#8E887D) | **match** | |
| `checkbox/control/checked/border` | `#8E887D` | `color/control/border/neutral` | `checked.rest.border = "neutral"` | `--cdr-checkbox-control-border-checked` | `--cdr-control-border-neutral` (#8E887D) | **match** | |
| `checkbox/control/checked/border-hover` | `#4C473E` | `color/control/border/neutral-bold` | `checked.hover.border = "neutral-bold"` | `--cdr-checkbox-control-border-checked-hover` | `--cdr-control-border-neutral-bold` (#4C473E) | **match** | |
| `checkbox/control/checked/border-focus` | `#4C473E` | `color/control/border/neutral-bold` | `checked.focus-visible.border = "neutral-bold"` | `--cdr-checkbox-control-border-checked-focus` | `--cdr-control-border-neutral-bold` (#4C473E) | **match** | |
| `checkbox/control/checked/border-active` | `#4C473E` | `color/control/border/neutral-bold` | `checked.active.border = "neutral-bold"` | `--cdr-checkbox-control-border-checked-active` | `--cdr-control-border-neutral-bold` (#4C473E) | **match** | |
| `checkbox/control/checked/border-disabled` | `#CECAC3` | `color/control/border/neutral-faint` | `checked.disabled.border = "neutral-faint"` | `--cdr-checkbox-control-border-checked-disabled` | `--cdr-control-border-neutral-faint` (#CECAC3) | **match** | |
| `checkbox/control/checked/icon` | `#FCFCFB` | `color/control/icon/neutral-faint` | `checked.rest.icon = "neutral-faint"` | `--cdr-checkbox-control-icon-checked` | `--cdr-control-icon-neutral-faint` (#FCFCFB) | **match** | |
| `checkbox/control/checked/icon-hover` | `#FCFCFB` | `color/control/icon/neutral-faint` | `checked.hover.icon = "neutral-faint"` | `--cdr-checkbox-control-icon-checked-hover` | `--cdr-control-icon-neutral-faint` (#FCFCFB) | **match** | |
| `checkbox/control/checked/icon-active` | `#605A4F` | `color/control/icon/neutral-bold` | `checked.active.icon = "neutral-bold"` | `--cdr-checkbox-control-icon-checked-active` | `--cdr-control-icon-neutral-bold` (#605A4F) | **match** | |
| `checkbox/control/checked/icon-disabled` | `#CECAC3` | `color/control/icon/neutral` | `checked.disabled.icon = "neutral"` | `--cdr-checkbox-control-icon-checked-disabled` | `--cdr-control-icon-neutral` (#CECAC3) | **match** | |

## Label and container hooks (wired 2026-12-14)

| Figma variable | Figma value | Cedar semantic token | CSS custom prop (hook) | Notes |
|---|---|---|---|---|
| `checkbox/label/text` | `#4C473E` | `control-text-neutral-prominent` | `--cdr-checkbox-label-text` | Applied to the label wrapper through the Checkbox module. |
| `checkbox/label/text-disabled` | `#B4AFA6` | `control-text-neutral-subtle` | `--cdr-checkbox-label-text-disabled` | |
| `checkbox/container/surface-hover` | `#F7F7F5` | `control-surface-neutral-subtle` | `--cdr-checkbox-container-surface-hover` | |
| `checkbox/container/surface-focus` | `#F7F7F5` | `control-surface-neutral-subtle` | `--cdr-checkbox-container-surface-focus` | |
| `checkbox/container/border-focus` | `#171613` | `control-border-neutral-intense` | `--cdr-checkbox-container-border-focus` | 2px inset ring. |
| `checkbox/container/checked/surface-hover` | `#EAE7E4` | `control-surface-neutral` | `--cdr-checkbox-container-surface-active` | Figma names this "checked/hover" but the Hover-Pressed and Focus-Pressed variants use it, so it maps to the pressed (active) state. |
| `checkbox/container/checked/surface-focus` | `#EAE7E4` | `control-surface-neutral` | `--cdr-checkbox-container-surface-active` | Pressed while focused. |
| `checkbox/container/checked/border-focus` | `#171613` | `control-border-neutral-intense` | `--cdr-checkbox-container-border-focus` | Same ring as focus. |
| (none: rest has no container fill in Figma) | none | `control-surface-natural-faint` | `--cdr-checkbox-container-surface` | The contract requires a rest color; it matches the label wrapper's existing ~15% natural tint. |

## Rulings / decisions (Design Reviewer, 2026-12-14; pending mhewson sign-off)

| Delta | Disposition | Notes |
|---|---|---|
| `control/surface` rest -> `natural-faint` | **Accept alias name only** | Rendered value is the alpha token (about `#FAFBF9` on white), not Figma's solid `#F4F0E6`. Name parity, not value parity. Owner: mhewson. |
| Hover outline `#2e2e2b` -> `#171613` (`neutral-intense`) | **Accept** | Matches the v9 `checkbox/control/border-hover` row. |
| Legacy `--cdr-form-figure-background-color` / `--cdr-form-figure-box-shadow-color` override removal | **Accept** | Replacement hooks: `--cdr-checkbox-control-surface[-state]` and `--cdr-checkbox-control-border[-state]`. |
| `checkbox/label/*` and `checkbox/container/*` hooks | **Wired** (supersedes the earlier re-deferral) | See the table above. |
| Indeterminate states | **Aligned to Figma** | Filled like checked at rest, hover, focus and disabled; pressed shows the light pressed control with a `#605A4F` dash. |
| Compact spacing | **Added** (`modifier="compact"`) | Container padding `4px 8px`; row heights 26/30/30px for small/medium/large. |

## Figma spec verification (cdr-checkbox, 79 Size x Spacing x State x Interaction variants)

Figma node JSON for all 79 variants was compared with the rendered component: control surface, control border color and width, icon or dash color, container fill, container focus ring, label color and container top padding. All 79 match. Geometry matches too: default row heights 34/38/38px, compact 26/30/30px, figure 16/16/20px with a 4px radius centered in the row, 8px gap to the label, 8px right padding.

## Evidence / gaps

- Pre/post captures in `docs/figma/captures/checkbox/` (pre = v9 baseline at 1280x800; post = rest-surface change at 375/768/1280/1920, incl. Custom properties Reference page).
- Dark mode not validated (web-light only).
