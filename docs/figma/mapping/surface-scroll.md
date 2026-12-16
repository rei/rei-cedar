# Surface Scroll (Control Scroll) — Figma to Cedar mapping (component-verification-016)

- Component: `CdrSurfaceScroll` (`rei-cedar/src/components/surfaceScroll/`)
- Figma source: `/Users/mhewson/Downloads/web-light.tokens 9.json` (web-light, **v9 beta**, approval pending; values may change)
- Figma scope: `controls/scroll/*` only
- Cedar sources: `styles/CdrSurfaceScroll.module.scss` (no token contract/hooks/maps currently)
- Value source of truth: **Figma**. Cedar naming/contract may differ; differences are recorded as rulings/notes.
- Status: mapping draft for sign-off. No final design sign-off recorded.

## Token mapping (Figma `controls/scroll/*`)

| Figma variable | Figma value (web-light v9) | Figma mapped token (alias) | Cedar semantic token / contract | CSS custom prop (hook) | Cedar mapped token (resolved) | Match (name/value) | Notes / ruling |
|---|---|---:|---|---|---|---|---|
| `controls/scroll/surface` | `#EEE7D8` | `color/control/surface/natural` | *(none; hardcoded)* | *(none)* | hardcoded `#e8e0ce` track in SCSS | **MISMATCH (Figma wins)** | Track color updated to Figma #EEE7D8. |
| `controls/scroll/border` | `#8E887D` | `color/control/border/neutral` | *(none)* | *(none)* | no border in SCSS | **GAP** | Figma defines border; Cedar scrollbar has no border styling. Recorded. |
| `controls/scroll/icon` | `#605A4F` | `color/control/icon/neutral-bold` | *(none; hardcoded)* | *(none)* | hardcoded `#454441` thumb | **MISMATCH (Figma wins)** | Thumb color updated to Figma #605A4F. |
| `controls/scroll/surface-disabled` | `#EAE7E4` | `color/control/surface/neutral` | *(none)* | *(none)* | n/a | **GAP** | No disabled state styling/hook. |
| `controls/scroll/icon-disabled` | `#8E887D` | `color/control/icon/neutral-prominent` | *(none)* | *(none)* | n/a | **GAP** | No disabled state styling/hook. |

## Cedar-only / gaps

| Cedar item | Figma variable | Notes / ruling |
|---|---|---|
| No `CdrSurfaceScroll.tokens.ts` / hooks / maps | all `controls/scroll/*` | **Major gap:** component has no token contract or `--cdr-surface-scroll-*` hooks. Story requires hooks/style wiring to be treated as normal component. Follow-up needed. |
| Track/thumb hardcoded hex values | surface/icon | Aligned to Figma values in this pass (minimal). |
| Hover box-shadow uses prominence-03 hardcoded | *(none)* | Elevation styling; no Figma token. |
| No disabled variant/state | surface-disabled/icon-disabled | Gap. |

## Rulings / decisions (proposed)

- **Value source of truth = Figma v9**. Applied track/thumb color values to Figma.
- **Did not invent hooks/contract** in this pass beyond recording gap; adding full contract is a design/API decision (but story calls out hooks/style wiring needed).
- Border/disabled states from Figma not implemented (no existing structure); recorded.

## Evidence / gaps

- Pre/post captures in `docs/figma/captures/surface-scroll/`.
- Dark mode not validated (web-light only).
