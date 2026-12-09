# Breadcrumb — Figma to Cedar mapping (component-verification-014)

- Component: `CdrBreadcrumb` (`rei-cedar/src/components/breadcrumb/`)
- Figma source: `/Users/mhewson/Downloads/web-light.tokens 9.json` (web-light, **v9 beta**, approval pending; values may change)
- Figma scope: `breadcrumb/*` only
- Cedar sources: `CdrBreadcrumb.tokens.ts`, `styles/vars/CdrBreadcrumb.maps.scss`, `styles/CdrBreadcrumb.module.scss`
- Value source of truth: **Figma**. Cedar naming/contract may differ; differences are recorded as rulings/notes.
- Status: mapping draft for sign-off. No final design sign-off recorded.

## Token mapping (Figma `breadcrumb/*`)

| Figma variable | Figma value (web-light v9) | Figma mapped token (alias) | Cedar semantic token / contract | CSS custom prop (hook) | Cedar mapped token (resolved) | Match (name/value) | Notes / ruling |
|---|---|---:|---|---|---|---|---|
| `breadcrumb.text` | `#746E63` | `color/text/neutral` (`--cdr-text-neutral`) | *(none)* | *(none; uses `color: inherit` / `fill: inherit`)* | inherits parent color | name: **missing** / value: **cannot verify (inherit)** | Figma defines breadcrumb text as neutral text (#746E63). Cedar breadcrumb has no color contract/hook and inherits color/fill. **Gap/ruling needed:** add explicit text color token/hook (e.g. `--cdr-breadcrumb-text` mapped to neutral/text token) or confirm inheritance is intentional. No code change applied in this pass because there is no existing hook/contract to align without a design/API decision. |

## Cedar-only / contract gaps

| Cedar contract item | Figma variable | Notes / ruling |
|---|---|---|
| Layout/typography defaults only (`delimiter-*`, `link-*`, `ellipses-*`, spacing) | *(none)* | Contract has no color variants. Figma provides only `breadcrumb.text`. |
| `link-highlight-text-decoration: underline` | *(none)* | Behavior/style default; no Figma token. |
| Ellipsis button/link inherit colors | `breadcrumb.text` (related) | Inherits; may resolve to correct neutral in context but not guaranteed. |

## Rulings / decisions (proposed)

- **No Figma-value code change applied** (no existing color hook/contract to update safely). Record as explicit gap.
- Recommended follow-up (needs design ruling): add `text` color to breadcrumb contract mapped to Figma alias target (`color/text/neutral` / `--cdr-text-neutral`, #746E63) and expose `--cdr-breadcrumb-text`.
- **Dark mode:** web-light v9 only — not validated.

## Evidence / gaps

- Pre/post captures taken on same baseline (no visual change expected; confirms no regression).
