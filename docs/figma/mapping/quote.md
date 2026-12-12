# Block Quote (CdrQuote) — Figma to Cedar mapping (component-verification-013)

- Component: `CdrQuote` (`src/components/quote/`)
- Figma source: `/Users/mhewson/Downloads/web-light.tokens 9.json` (web-light, **v9 beta**, approval pending; values may change)
- Figma scope: `quote/*` only
- Cedar sources: `styles/vars/CdrQuote.vars.scss`, `styles/CdrQuote.module.scss`
- Value source of truth: **Figma**. Cedar naming differs; the mappings are explicit below.
- Status: implementation validated in local Storybook; formal design sign-off and merge remain pending.

## Token mapping (Figma `quote/*`)

| Figma variable           | Figma value (web-light v9) | Figma alias      | Cedar semantic token           | Component override                        | Resolved light value | Match                       | Notes                                                                                                                                                                                     |
| ------------------------ | -------------------------- | ---------------- | ------------------------------ | ----------------------------------------- | -------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quote.border`           | `#CECAC3`                  | `Primary/border` | `--cdr-border-neutral`         | `--cdr-quote-pull-container-border-color` | `#cecac3`            | Value matches; name differs | Pull-quote border. Component override precedes the semantic token, legacy token, and literal fallback.                                                                                    |
| `quote.text`             | `#4C473E`                  | `Primary/text`   | `--cdr-text-neutral-prominent` | `--cdr-quote-content-text-color`          | `#4c473e`            | Value matches; name differs | Summary text. Component override precedes the semantic token, legacy token, and literal fallback. No additional Figma text variable is needed: `quote.text` already represents this role. |
| `quote.attribution.text` | `#746E63`                  | `Secondary/text` | `--cdr-text-neutral`           | `--cdr-quote-cite-text-color`             | `#746e63`            | Value matches; name differs | Citation text. Component override precedes the semantic token, legacy token, and literal fallback.                                                                                        |

## Cedar-only / contract gaps

- `CdrQuote.tokens.ts`, generated quote hooks/maps, and a component-variables Storybook page are absent on this branch. They remain acceptance gaps for component-verification-013, not Figma follow-ups.
- Existing component-scoped CSS overrides remain available through SCSS. This change does not rename them or claim a generated contract exists.
- Spacing, typography, and pull-border dimensions retain the existing Cedar mixins; this mapping covers the three exported Figma colors only.

## Rulings / decisions

- The component override remains first in every color fallback chain, followed by the corresponding semantic token, legacy token, and Figma literal.
- Quote body text previously retained v17's `#4b4a48` because the legacy token won over the Figma fallback. The semantic token now takes precedence and resolves to `#4c473e`.
- Inline quotes (`tag="q"`) use a span summary and inherit surrounding typography, with inline attribution and no block padding. Block and pull quotes retain their existing layout.
- **Dark mode:** the source export is web-light only; dark mode is not validated.

## Evidence / gaps

- Initial pre/post captures: `docs/figma/captures/quote/`. These predate the inline rendering and semantic summary-color fixes and are not evidence of the final state.
- Regression coverage: `src/components/quote/__tests__/CdrQuote.spec.js` and `test/playwright/quote.spec.ts`.
- Run the browser suite with `pnpm exec playwright test --config playwright.quote.config.ts` (it starts its own Storybook). Local result: 18/18 passed — inline rendering at 320/375/768/1280/1920px, axe accessibility checks, semantic summary text, and component override precedence across Chromium, Firefox, and WebKit.
- Static quote content has no disabled, hover, or focus interaction states.
- Remaining engineering acceptance gaps and formal sign-off belong to the ops story; no additional Figma variable was identified by this comparison.
