# Block Quote (CdrQuote) — Figma to Cedar mapping (component-verification-013)

- Component: `CdrQuote` (`rei-cedar/src/components/quote/`)
- Figma source: `/Users/mhewson/Downloads/web-light.tokens 9.json` (web-light, **v9 beta**, approval pending; values may change)
- Figma scope: `quote/*` only
- Cedar sources: `CdrQuote.tokens.ts`, `styles/vars/CdrQuote.vars.scss`, `styles/CdrQuote.module.scss`
- Value source of truth: **Figma**. Cedar naming/contract may differ; differences are recorded as rulings/notes.
- Status: mapping draft for sign-off. No final design sign-off recorded.

## Token mapping (Figma `quote/*`)

| Figma variable | Figma value (web-light v9) | Figma mapped token (alias) | Cedar semantic token / contract | CSS custom prop (hook) | Cedar mapped token (resolved) | Match (name/value) | Notes / ruling |
|---|---|---:|---|---|---|---|---|
| `quote.border` | `#CECAC3` | `Primary/border` | *(none in CdrQuote.tokens.ts; hardcoded fallback in vars)* | `--cdr-quote-pull-container-border-color` | legacy `--cdr-color-border-primary` fallback `#d5cfc3` (intent) / component SCSS fallback `#cec7bc` | name: **different** / value: **MISMATCH (Figma wins)** | Figma alias is Primary/border (#CECAC3). Cedar SCSS fallback is `#cec7bc` (old) and uses legacy `--cdr-color-border-primary`. Applied Figma value to SCSS fallback. Contract has no color token — gap (record). |
| `quote.text` | `#4C473E` | `Primary/text` | *(none in CdrQuote.tokens.ts; hardcoded fallback in vars)* | `--cdr-quote-content-text-color` | legacy `--cdr-color-text-primary` fallback `#4b4a48` (intent) / component SCSS fallback `#4b4a48` | name: **different** / value: **MISMATCH (Figma wins)** | Figma Primary/text is #4C473E (maps to universal text-neutral-prominent in token system). Cedar uses legacy primary text #4b4a48. Applied Figma value to SCSS fallback. |
| `quote.attribution.text` | `#746E63` | `Secondary/text` | *(none in CdrQuote.tokens.ts; hardcoded fallback in vars)* | `--cdr-quote-cite-text-color` | legacy `--cdr-color-text-secondary` fallback `#736e65` (intent) / component SCSS fallback `#736e65` | name: **different** / value: **MISMATCH (Figma wins)** | Figma Secondary/text is #746E63 (maps to universal text-neutral). Cedar uses legacy secondary text #736e65. Applied Figma value to SCSS fallback. |

## Cedar-only / contract gaps

| Cedar hook / contract item | Figma variable | Notes / ruling |
|---|---|---|
| `--cdr-quote-spacing` (prominence-4-x) | *(none)* | Layout spacing; no Figma color/spacing token in export. Keep. |
| `--cdr-quote-padding` (space-inset-one-x-stretch) | *(none)* | Layout. Keep. |
| `--cdr-quote-pull-border-width/style` | *(none)* | Layout. Keep. |
| Color tokens missing from `CdrQuote.tokens.ts` | `quote.border/text/attribution.text` | **Gap:** contract currently only covers prominence/spacing/radius. Color hooks exist only in SCSS vars with legacy fallbacks. Needs follow-up decision: add color variants to contract (preferred for consistency) vs keep SCSS-only hooks. Recorded; not silently normalized. |

## Rulings / decisions (proposed)

- **Value source of truth = Figma v9**. Applied the 3 value mismatches by updating SCSS fallback values to Figma v9 hex values.
- Kept existing custom prop names (`--cdr-quote-*`) and existing legacy CSS var references (`--cdr-color-*`) to avoid breaking consumers; only fallback literals aligned to Figma.
- **Name normalization not applied:** Figma uses `Primary/border`, `Primary/text`, `Secondary/text` aliases; Cedar uses legacy color vars. Needs design/system decision whether to migrate to universal tokens (`--cdr-text-neutral-prominent`, `--cdr-text-neutral`, border neutral) in a follow-up.
- **Dark mode:** web-light v9 only — **dark mode not validated**.

## Evidence / gaps

- Pre/post Playwright captures in `docs/figma/captures/quote/`.
- No disabled/focus states for quote (static content component).
