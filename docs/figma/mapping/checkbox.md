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

## Figma tokens with no direct Cedar hook (gaps)

| Figma variable | Figma value | Figma mapped token | Notes / ruling |
|---|---|---|---|
| `checkbox/label/text` | #4C473E | `color/control/text/neutral-prominent` | Label text is handled by CdrLabelWrapper/label system, not checkbox contract hook. |
| `checkbox/label/text-disabled` | #B4AFA6 | `color/control/text/neutral-subtle` | Disabled label color not in checkbox contract; label wrapper concern. |
| `checkbox/container/surface-hover` | #F7F7F5 | `color/control/surface/neutral-subtle` | Container-level state not exposed as checkbox contract hook. |
| `checkbox/container/surface-focus` | #F7F7F5 | `color/control/surface/neutral-subtle` | Container-level state not exposed. |
| `checkbox/container/border-focus` | #171613 | `color/control/border/neutral-intense` | Container-level state not exposed. |
| `checkbox/container/checked/surface-hover` | #EAE7E4 | `color/control/surface/neutral` | Container-level checked hover; no hook. |
| `checkbox/container/checked/surface-focus` | #EAE7E4 | `color/control/surface/neutral` | Container-level checked focus; no hook. |
| `checkbox/container/checked/border-focus` | #171613 | `color/control/border/neutral-intense` | Container-level checked focus; no hook. |

## Rulings / decisions (Design Reviewer, 2026-12-14; pending mhewson sign-off)

| Delta | Disposition | Notes |
|---|---|---|
| `control/surface` rest -> `natural-faint` | **Accept alias name only** | Rendered value is the alpha token (about `#FAFBF9` on white), not Figma's solid `#F4F0E6`. This is name parity, not value parity. Owner: mhewson to decide whether the alpha result is intended or a solid-value mapping is required. |
| Hover outline `#2e2e2b` -> `#171613` (`neutral-intense`) | **Accept** | Matches the v9 `checkbox/control/border-hover` row. Token-level acceptance; not compared against a rendered Figma component. |
| Legacy `--cdr-form-figure-background-color` / `--cdr-form-figure-box-shadow-color` override removal | **Accept** | Setting them no longer changes the checkbox figure. Replacement hooks: `--cdr-checkbox-control-surface[-state]` and `--cdr-checkbox-control-border[-state]`. |
| `checkbox/label/*` and `checkbox/container/*` hooks | **Re-deferred, owner mhewson** | Label text and container remain owned by `CdrLabelWrapper` (`--cdr-label-wrapper-text-color[-disabled]` and its background hooks). Evidence does not establish whether these become checkbox-owned hooks. The proposed `--cdr-checkbox-label-text[-disabled]` and `--cdr-checkbox-container-*` hooks are not wired. |

## Evidence / gaps

- Pre/post captures in `docs/figma/captures/checkbox/` (pre = v9 baseline at 1280x800; post = rest-surface change at 375/768/1280/1920, incl. Custom properties Reference page).
- Dark mode not validated (web-light only).
