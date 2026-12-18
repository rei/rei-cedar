# Caption — Figma to Cedar mapping (component-verification-024)

- Component: `CdrCaption` (`rei-cedar/src/components/caption/`)
- Figma source: `docs/figma/web-light.tokens.9.json` (web-light, **v9 beta**, approval pending; values may change)
- Figma scope: `caption/*` only (2 variables)
- Cedar sources: `CdrCaption.tokens.ts`, `styles/vars/CdrCaption.hooks.scss` (generated), `CdrCaption.design.ts`
- Value source of truth: **Figma**. Cedar naming/contract may differ; differences are recorded as rulings/notes.
- Status: mapping draft for engineering review. No design sign-off recorded; that happens in the follow-up design-review story.

## Token mapping (Figma `caption/*`)

| Figma variable             | Figma value (web-light v9) | Figma alias                             | Cedar semantic token / contract         | CSS custom prop (hook)    | Cedar resolved token (value)             | Match (name/value)            | Notes / ruling                                                                                                                              |
| -------------------------- | -------------------------- | --------------------------------------- | --------------------------------------- | ------------------------- | ---------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `caption/summary/text`     | `#4C473E`                  | `composite.UI.intents` `Primary/text`   | `summary.rest.text="neutral-prominent"` | `--cdr-caption-text`      | `--cdr-text-neutral-prominent` (#4c473e) | value **match**; name differs | Figma carries no `codeSyntax`; Cedar hook name follows the PR #260 grammar (`--cdr-caption-text`). Figma-side deferral recorded in PR #269. |
| `caption/attribution/text` | `#746E63`                  | `composite.UI.intents` `Secondary/text` | `cite.rest.text="neutral"`              | `--cdr-caption-cite-text` | `--cdr-text-neutral` (#746e63)           | value **match**; name differs | Ruling: Figma "attribution" is Cedar's `cite` (the `credit` prop renders a `<cite>`); Cedar name kept, no rename.                           |

## Rulings

1. **Names:** `summary` maps 1:1; Figma `attribution` ↔ Cedar `cite`. Kept as-is; revisit only if Figma `codeSyntax` is added.
2. **Out of Figma scope:** Figma defines no layout or typography variables for Caption. The 17 base properties (max-width, padding, summary/cite font and spacing values) are Cedar contract defaults, exposed on the Custom properties page and the Design panel; they are not verified against Figma.
3. **Interaction states:** Caption is static text with no interaction family, so there are no hover/focus/active/disabled values to verify. The PR #260 hook rename was rest-state rendering-neutral (`audits/verification/pr-260-visual-diff/` in rei-cedar-ops: zero pixel change across all 102 stories at 375/768/1280/1920).
4. **Dark mode:** the export is web-light only; no dark-mode comparison was possible.

## Verification

- Computed colors in Storybook (`Components/Caption/Default`) at 375/768/1280/1920: summary `oklch(0.39995 0.0161 82.35)` = `#4C473E`; cite `oklch(0.54035 0.0183 82.77)` = `#746E63`. No horizontal overflow and no console errors at any viewport.
- Captures: `docs/figma/captures/caption/{default,credit-only,long-content}-{375,768,1280,1920}.png`.
- Design panel: `test/playwright/custom-properties/design-panel.spec.ts` (Caption cases) pins 14 rows (2 color + 12 layout), the starting values and a live override.
- The live `figma:check` adapter was not run (Caption has no adapter and needs `FIGMA_ACCESS_TOKEN`); the comparison is against the saved v9 export.
