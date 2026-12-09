# Card — Figma to Cedar mapping (component-verification-007)

- Component: `CdrCard` (`rei-cedar/src/components/card/`)
- Figma source: `/Users/mhewson/Downloads/web-light.tokens 9.json` (web-light, **v9 beta**, approval pending; values may change)
- Figma scope: `card/*` only
- Cedar sources: `CdrCard.tokens.ts`, `styles/vars/CdrCard.maps.scss`, `styles/vars/CdrCard.hooks.scss`
- Value source of truth: **Figma**. Cedar naming/contract may differ; differences are recorded as rulings/notes.
- Status: mapping draft for sign-off. No final design sign-off recorded.

## Token mapping (Figma `card/*`)

| Figma variable | Figma value (web-light v9) | Figma mapped token (alias) | Cedar semantic token / contract | CSS custom prop (hook) | Cedar mapped token (resolved) | Match (name/value) | Notes / ruling |
|---|---|---:|---|---|---|---|---|
| `card.surface` | `#FFFFFF` | `Primary/surface` | `base.rest.surface = fullPath("surface-natural")` (before) | `--cdr-card-surface` | `--cdr-surface-natural` (#F8F7F2) | name: **different** / value: **MISMATCH (Figma wins)** | Figma maps card surface to Primary/surface (#FFFFFF). Cedar used natural surface (#F8F7F2). **Fixed:** `neutral-trace` / `--cdr-surface-neutral-trace` (#FFFFFF). |

## Cedar-only / gaps

| Cedar hook / item | Figma variable | Notes / ruling |
|---|---|---|
| `--cdr-card-text` = `--cdr-text-neutral-prominent` (#4C473E) | *(none in card scope)* | Cedar base text; no Figma card text token. Kept. |
| `--cdr-card-link-text` / `--cdr-card-link-text-hover` (action tokens) | *(none)* | Link behavior tokens; no Figma card token. Kept. |
| `--cdr-card-border-radius/box-shadow/box-shadow-hover` | *(none)* | Layout/elevation defaults. Kept. |

## Rulings / decisions (proposed)

- **Value source of truth = Figma v9**. Applied card surface mismatch (#F8F7F2 -> #FFFFFF / neutral-trace).
- Link/text/elevation remain Cedar-only (no Figma card tokens).

## Evidence / gaps

- Pre/post captures in `docs/figma/captures/card/`.
- Dark mode not validated (web-light only).
