# Caption — Figma to Cedar mapping (CANDIDATE-010 / component-verification caption)

- Component: `CdrCaption` (`rei-cedar/src/components/caption/`)
- Figma source: `/Users/mhewson/Downloads/web-light.tokens 9.json` (web-light, **v9 beta**, approval pending; values may change)
- Figma scope: `caption/*` only
- Cedar sources: `CdrCaption.tokens.ts`, `styles/vars/CdrCaption.maps.scss`, `styles/vars/CdrCaption.hooks.scss`, `styles/CdrCaption.module.scss`
- Value source of truth: **Figma**. Cedar naming/contract may differ; differences are recorded as rulings/notes.
- Status: mapping draft for sign-off. No final design sign-off recorded.

## Token mapping (Figma `caption/*`)

| Figma variable | Figma value (web-light v9) | Figma mapped token (alias) | Cedar semantic token / contract | CSS custom prop (hook) | Cedar mapped token (resolved) | Match (name/value) | Notes / ruling |
|---|---|---:|---|---|---|---|---|
| `caption.summary.text` | `#4C473E` | `Primary/text` | `summary.rest.text = "neutral-prominent"` | `--cdr-caption-text` | `--cdr-text-neutral-prominent` (#4C473E) | name differs, value **match** | Figma alias is Primary/text; Cedar uses universal neutral-prominent. Same value. |
| `caption.attribution.text` | `#746E63` | `Secondary/text` | `cite.rest.text = "neutral"` | `--cdr-caption-cite-text` | `--cdr-text-neutral` (#746E63) | name differs, value **match** | Figma alias is Secondary/text; Cedar uses universal neutral. Same value. |

## Cedar-only / gaps

| Cedar item | Figma variable | Notes / ruling |
|---|---|---|
| `--cdr-caption-max-width/padding/typography` defaults | *(none)* | Layout/typography only; no Figma token. |
| Hook naming (`--cdr-caption-text` / `--cdr-caption-cite-text`) | Figma uses caption.summary/attribution naming | Naming differs but maps cleanly; no change. |

## Rulings / decisions (proposed)

- **No code changes.** Both Figma values match Cedar resolved values.
- Keep Cedar semantic tokens/hooks; record Figma alias names in mapping table.

## Evidence / gaps

- Pre/post captures in `docs/figma/captures/caption/` (baseline-identical; no code change).
- Dark mode not validated (web-light only).
