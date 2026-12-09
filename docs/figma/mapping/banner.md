# Banner — Figma to Cedar mapping (component-verification-009 / CANDIDATE-009)

- Component: `CdrBanner` (`rei-cedar/src/components/banner/`)
- Figma source: `/Users/mhewson/Downloads/web-light.tokens 9.json` (web-light, **v9 beta**, approval pending; values may change)
- Figma scope: `messaging/*` only (maps to Cedar "banner"/feedback messaging component)
- Cedar sources: `CdrBanner.tokens.ts`, `styles/vars/CdrBanner.maps.scss` (generated), `styles/vars/CdrBanner.hooks.scss` (generated), `styles/CdrBanner.module.scss`
- Value source of truth: **Figma**. Cedar naming/contract may differ; differences are recorded as rulings/notes.
- Status: mapping draft for sign-off. No final design sign-off recorded.

## Token mapping (Figma `messaging/*` -> Cedar default/info/success/warning/error)

| Figma variable | Figma value (web-light v9) | Figma mapped token (alias) | Cedar semantic token / contract | CSS custom prop (hook) | Cedar mapped token (resolved) | Match (name/value) | Notes / ruling |
|---|---|---:|---|---|---|---|---|
| `messaging.surface` | `#F8F7F2` | `color/feedback/surface/natural-faint` | `default.surface = "natural-faint"` | `--cdr-banner-surface` | `--cdr-feedback-surface-natural-faint` (#F8F7F2) | **match** | |
| `messaging.border-accent` | `#756E5C` | `color/feedback/border/natural` | `default.border = "natural"` | `--cdr-banner-border` | `--cdr-feedback-border-natural` (#756E5C) | **match** | |
| `messaging.border` | `#E6DDC9` | `color/feedback/border/natural-faint` | `default.outline/border = "natural-faint"` | `--cdr-banner-outline` | `--cdr-feedback-border-natural-faint` (#E6DDC9) | **match** | Used as outline in Cedar; Figma names it border. Role/name differs, value/token matches. |
| `messaging.icon-fill` | `#746E63` | `color/feedback/icon/natural` | `default.icon = fullPath(--cdr-feedback-border-natural)` (before) | `--cdr-banner-icon` | was `--cdr-feedback-border-natural` (#756E5C) | name: **different** / value: **MISMATCH (Figma wins)** | Figma specifies feedback icon token. Cedar reused border-natural due to stale "no feedback-icon-natural" assumption; installed tokens + v9 both have icon-natural #746E63. **Fixed:** use `icon: "natural"`. |
| `messaging.icon-surface` | `#E6DDC9` | `color/feedback/surface/natural` | `default.icon-left-surface = "natural"` | `--cdr-banner-icon-left-surface` | `--cdr-feedback-surface-natural` (#E6DDC9) | **match** | |
| `messaging.icon-stroke` | `#F8F7F2` | `color/graphic/border/natural` | `default.icon-stroke = graphic/border/natural` | `--cdr-banner-icon-stroke` | `--cdr-graphic-border-natural` (#F8F7F2) | **match** | |
| `messaging.text` | `#4C473B` | `color/feedback/text/natural` | *(no text color contract/hook)* | *(none)* | inherits/default text styling | name: **missing** / value: **GAP** | Figma defines message text color; Cedar banner has no text color prop/hook. Installed `--cdr-feedback-text-natural` is #756E5C (differs from Figma #4C473B) — token/value system drift to record. |
| `messaging.info.surface` | `#EEF5FC` | `color/feedback/surface/info-faint` | `info.surface = "info-faint"` | `--cdr-banner-info-surface` | `--cdr-feedback-surface-info-faint` (#EEF5FC) | **match** | |
| `messaging.info.border-accent` | `#3272B2` | `color/feedback/border/info` | `info.border = "info"` | `--cdr-banner-info-border` | `--cdr-feedback-border-info` (#3272B2) | **match** | |
| `messaging.info.border` | `#C9DEF2` | `color/feedback/border/info-faint` | `info.outline = "info-faint"` | `--cdr-banner-info-outline` | `--cdr-feedback-border-info-faint` (#C9DEF2) | **match** | |
| `messaging.info.icon-fill` | `#257D81` | `color/feedback/icon/info` | `info.icon = fullPath(--cdr-feedback-border-info)` (before) | `--cdr-banner-info-icon` | was `--cdr-feedback-border-info` (#3272B2) | name: **different** / value: **MISMATCH (Figma wins)** | **Fixed:** use `icon: "info"` -> `--cdr-feedback-icon-info` (#257D81). |
| `messaging.info.icon-surface` | `#C9DEF2` | `color/feedback/surface/info` | `info.icon-left-surface = "info"` | `--cdr-banner-info-icon-left-surface` | `--cdr-feedback-surface-info` (#C9DEF2) | **match** | |
| `messaging.info.icon-stroke` | `#F8F7F2` | `color/graphic/border/natural` | `info.icon-stroke = graphic/border/natural` | `--cdr-banner-info-icon-stroke` | `--cdr-graphic-border-natural` (#F8F7F2) | **match** | |
| `messaging.info.text` | `#0B4E52` | `color/feedback/text/info` | *(no hook)* | *(none)* | n/a | **GAP** | No Cedar text hook; installed feedback-text-info is #257D81, Figma wants #0B4E52 (token drift). |
| `messaging.success.*` | (see v9) | success feedback tokens | `success.*` | `--cdr-banner-success-*` | resolved feedback tokens | surface/border/border-accent/icon-surface/icon-stroke: **match**; icon-fill value matches (#3D8044) but Cedar used border-success token name — **fixed to icon semantic**; text missing (#1E5525 vs installed #3D8044) | |
| `messaging.warning.*` | (see v9) | warning feedback tokens | `warning.*` | `--cdr-banner-warning-*` | resolved feedback tokens | icon-fill value matches (#8A6A00) but semantic name differed — **fixed to icon semantic**; text missing (#644E00 vs installed #8A6A00) | |
| `messaging.error.*` | (see v9) | error feedback tokens | `error.*` | `--cdr-banner-error-*` | resolved feedback tokens | icon already uses icon-error (**match**); text missing (#AD2D05 vs installed #C33122) | |

## Cedar-only / gaps

| Cedar hook / item | Figma variable | Notes / ruling |
|---|---|---|
| `--cdr-banner-message-body-surface` = `neutral-trace` (#FFFFFF) | *(none in messaging)* | Cedar internal message-body panel. No Figma messaging token; keep. |
| `--cdr-banner-icon-right` = `universal.text-neutral-bold` | *(none)* | Cedar action/icon affordance; keep. |
| `--cdr-banner-info-action-text` = `action.text-trigger` | *(none)* | Action part; keep. |
| Text colors for all statuses | `messaging*.text` | **Gap:** Cedar exposes no banner text-color hooks; Figma defines per-status text tokens. Also installed feedback-text-* values differ from Figma v9 values (system/token drift). Requires design/token follow-up. |

## Rulings / decisions (proposed)

- **Value source of truth = Figma v9**.
- **Applied:** default/info/success/warning icon hooks moved from border-* semantics to icon-* semantics where Figma specifies icon tokens. This fixes default/info value mismatches and aligns semantic naming for success/warning.
- **Not applied:** text-color hooks not added (no existing contract/surface; would be API/design change). Recorded as gap.
- **Token drift noted:** installed `@rei/cdr-tokens` feedback-text-* values differ from Figma v9 messaging text values; component cannot fully align without token update/decision.
- **Dark mode:** web-light v9 only — not validated.

## Evidence / gaps

- Pre/post Playwright captures in `docs/figma/captures/banner/`.
