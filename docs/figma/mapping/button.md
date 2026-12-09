# Button — Figma to Cedar mapping (component-verification-008 / CANDIDATE-008)

- Component: `CdrButton` (`rei-cedar/src/components/button/`)
- Figma source: `/Users/mhewson/Downloads/web-light.tokens 9.json` (web-light, **v9 beta**, approval pending; values may change)
- Figma scope: `button/*` and `button-surface` (button-surface present in v9)
- Cedar sources: `CdrButton.tokens.ts`, `styles/vars/CdrButton.maps.scss` (generated), `styles/vars/CdrButton.hooks.scss` (generated), `styles/CdrButton.module.scss`
- Value source of truth: **Figma**. Cedar naming/contract may differ; differences are recorded as rulings/notes.
- Status: mapping draft for sign-off. No final design sign-off recorded.

## Token mapping (Figma `button/*`)

| Figma variable | Figma value (web-light v9) | Figma mapped token (alias) | Cedar semantic token / contract | CSS custom prop (hook) | Cedar mapped token (resolved) | Match (name/value) | Notes / ruling |
|---|---|---:|---|---|---|---|---|
| `button/primary/surface` | `#143528` | `color/action/surface/brand` | `primary.rest.surface="brand"` | `--cdr-button-surface` | `--cdr-action-surface-brand` (#143528) | **match** | |
| `button/primary/surface-hover` | `#BFDDCA` | `color/action/surface/brand-faint` | `primary.hover.surface="brand-faint"` | `--cdr-button-surface-hover` | `--cdr-action-surface-brand-faint` (#BFDDCA) | **match** | |
| `button/primary/text` | `#F7F7F5` | `color/action/text/neutral-faint` | `primary.rest.text="neutral-faint"` | `--cdr-button-text` | `--cdr-action-text-neutral-faint` (#F7F7F5) | **match** | |
| `button/primary/text-hover` | `#143528` | `color/action/text/brand` | `primary.hover.text="brand"` | `--cdr-button-text-hover` | `--cdr-action-text-brand` (#143528) | **match** | |
| `button/primary/border` | `#143528` | `color/action/border/brand` | `primary.rest.border="brand"` | `--cdr-button-border` | `--cdr-action-border-brand` (#143528) | **match** | |
| `button/secondary/surface` | `#F7F7F5` | `color/action/surface/neutral-faint` | `secondary.rest.surface="neutral-faint"` | `--cdr-button-secondary-surface` | `--cdr-action-surface-neutral-faint` (#F7F7F5) | **match** | |
| `button/secondary/surface-active` | `#8E887D` | `color/action/icon/neutral` (Figma alias) | `secondary.active.surface="neutral-bold"` | `--cdr-button-secondary-surface-active` | `--cdr-action-surface-neutral-bold` (#8E887D) | value **match** / name differs | Figma aliases to icon token; Cedar uses surface-neutral-bold. Same value; record naming difference. |
| `button/secondary/surface-disabled` | `#FCFCFB` | `color/action/surface/neutral-trace` | `secondary.disabled.surface="neutral-trace"` | `--cdr-button-secondary-surface-disabled` | `--cdr-action-surface-neutral-trace` (#FCFCFB) | **match** | |
| `button/secondary/text` | `#4C473E` | `color/action/text/neutral-bold` | `secondary.rest.text="neutral-bold"` | `--cdr-button-secondary-text` | `--cdr-action-text-neutral-bold` (#4C473E) | **match** | |
| `button/secondary/text-active` | `#F7F7F5` | `color/action/text/neutral-faint` | `secondary.active.text="neutral-faint"` | `--cdr-button-secondary-text-active` | `--cdr-action-text-neutral-faint` (#F7F7F5) | **match** | |
| `button/secondary/text-disabled` | `#CECAC3` | `color/action/text/neutral-subtle` | `secondary.disabled.text="neutral-subtle"` | `--cdr-button-secondary-text-disabled` | `--cdr-action-text-neutral-subtle` (#CECAC3) | **match** | |
| `button/secondary/border` | `#8E887D` | `color/action/border/neutral` | `secondary.rest.border="neutral"` | `--cdr-button-secondary-border` | `--cdr-action-border-neutral` (#8E887D) | **match** | |
| `button/dark/surface` | `#4C473E` | `color/action/surface/neutral-intense` | `dark.rest.surface="neutral-intense"` | `--cdr-button-dark-surface` | `--cdr-action-surface-neutral-intense` (#4C473E) | **match** | |
| `button/dark/border` | `#4C473E` | `color/action/border/neutral-bold` | `dark.rest.border="neutral-bold"` | `--cdr-button-dark-border` | `--cdr-action-border-neutral-bold` (#4C473E) | **match** | |
| `button/dark/text` | `#F7F7F5` | `color/action/text/neutral-faint` | `dark.rest.text="neutral-faint"` | `--cdr-button-dark-text` | `--cdr-action-text-neutral-faint` (#F7F7F5) | **match** | |
| `button/dark/surface-hover` | `#EAE7E4` | `color/action/surface/neutral` | `dark.hover.surface="neutral"` | `--cdr-button-dark-surface-hover` | `--cdr-action-surface-neutral` (#EAE7E4) | **match** | |
| `button/dark/text-hover` | `#4C473E` | `color/action/text/neutral-bold` | `dark.hover.text="neutral-bold"` | `--cdr-button-dark-text-hover` | `--cdr-action-text-neutral-bold` (#4C473E) | **match** | |
| `button/dark/border-active-inset` | `#EAE7E4` | `color/action/surface/neutral` | `dark.active.extras.border-active-inset` -> `--cdr-action-surface-neutral` | `--cdr-button-dark-border-active-inset` | `--cdr-action-surface-neutral` (#EAE7E4) | **match** | |
| `button/sale/surface` | `#D93F00` | `color/action/surface/sale` | `sale.rest.surface="sale"` | `--cdr-button-sale-surface` | `--cdr-action-surface-sale` (#D93F00) | **match** | |
| `button/sale/surface-hover` | `#FFE9DF` | `color/action/surface/sale-faint` | `sale.hover.surface="sale-faint"` | `--cdr-button-sale-surface-hover` | `--cdr-action-surface-sale-faint` (#FFE9DF) | **match** | |
| `button/sale/text` | `#FFFFFF` | `color/action/text/neutral-trace` | `sale.rest.text="neutral-trace"` | `--cdr-button-sale-text` | `--cdr-action-text-neutral-trace` (#FFFFFF) | **match** | |
| `button/sale/text-hover` | `#D93F00` | `color/action/text/sale` | `sale.hover.text="sale"` | `--cdr-button-sale-text-hover` | `--cdr-action-text-sale` (#D93F00) | **match** | |
| `button/sale/border` | `#D93F00` | `color/action/border/sale` | `sale.rest.border="sale"` | `--cdr-button-sale-border` | `--cdr-action-border-sale` (#D93F00) | **match** | |
| `button/sale/border-active-inset` | `#FCFCFB` | `color/action/surface/neutral-trace` | `sale.active.extras.border-active-inset` | `--cdr-button-sale-border-active-inset` | `--cdr-action-surface-neutral-trace` (#FCFCFB) | **match** | name differs (uses surface token) but value matches |
| `button/icon-only/surface-active` | `#F7F5F3` | `color/warm-grey-025` | `icon-only.active.surface = literal(--cdr-warm-grey-025,#f7f5f3)` | `--cdr-button-icon-only-surface-active` | literal warm-grey-025 (#F7F5F3) | **match** | |
| `button/icon-only/border-active` | `#958E83` | `color/warm-grey-600` | `icon-only.active.border = literal(#958e83)` | `--cdr-button-icon-only-border-active` | literal #958e83 | **match** | Figma alias is warm-grey-600; Cedar literal. Value matches. |
| `button/disabled/primary/surface-disabled` | `#D7D4CE` | `color/action/surface/neutral-prominent` | `primary.disabled.surface="neutral-prominent"` | `--cdr-button-surface-disabled` | `--cdr-action-surface-neutral-prominent` (#D7D4CE) | **match** | |
| `button/disabled/primary/border-disabled` | `#D7D4CE` | `color/action/border/neutral-faint` | `primary.disabled.border="neutral-faint"` | `--cdr-button-border-disabled` | `--cdr-action-border-neutral-faint` (#D7D4CE) | value **match** / name differs | Figma alias names surface token; Cedar uses border-neutral-faint. Same hex. |
| `button/disabled/secondary/border-disabled` | `#D7D4CE` | `color/action/border/neutral-faint` | `secondary.disabled.border="neutral-faint"` | `--cdr-button-secondary-border-disabled` | `--cdr-action-border-neutral-faint` (#D7D4CE) | **match** | |
| `button/surface-disabled` | `#D7D4CE` | `color/action/surface/neutral-prominent` | represented by primary disabled surface | `--cdr-button-surface-disabled` | `--cdr-action-surface-neutral-prominent` (#D7D4CE) | **match** | Generic Figma token maps to primary disabled in Cedar. |
| `button/text-disabled` | `#FFFFFF` | `color/action/text/neutral-trace` | primary/sale disabled text `"neutral-trace"` | `--cdr-button-text-disabled` / `--cdr-button-sale-text-disabled` | `--cdr-action-text-neutral-trace` (#FFFFFF) | **match** | |
| `button/border-disabled` | `#D7D4CE` | `color/action/border/neutral-faint` | disabled border tokens | `--cdr-button-border-disabled` etc. | `--cdr-action-border-neutral-faint` (#D7D4CE) | **match** | |
| `button/shadow-raised` | `#4E4D49` | `color/shadow-raised-legacy` | elevation/prominence system (`--cdr-prominence-raised` / vars) | *(not a CdrButton color hook)* | prominence token system | **gap (indirect)** | Cedar models raised shadow via prominence/elevation tokens, not a button color hook. No button contract change. |
| `button/primary/surface-icon-alt-hover` | `#FFFFFF` | `color/action/text/neutral-trace` | *(none explicit)* | *(none)* | n/a | **gap** | Figma-only token; no Cedar hook. |
| `button/primary/surround-surface-active` | `#BFDDCA` | `color/action/surface/brand-faint` | *(none explicit)* | *(none)* | n/a | **gap** | Figma-only token; Cedar active uses inset border approach. |
| `button/secondary/surround-surface-active` | `#F1F0ED` | `color/action/surface/neutral-subtle` | *(none explicit)* | *(none)* | n/a | **gap** | |
| `button/sale/surround-surface-active` | `#FFE9DF` | `color/action/surface/sale-faint` | `sale.active.extras.surround-surface-active` | `--cdr-button-sale-surround-surface-active` | `--cdr-action-surface-sale-faint` (#FFE9DF) | **match** | |
| `button-surface` | `#FAFBF9` | `color/warm-grey-010` | *(none)* | *(none)* | n/a | **gap** | Figma token exists; no Cedar button hook/contract entry. |

## Rulings / decisions (proposed)

- **No Figma-value code changes applied.** All Cedar button color values that map to existing hooks match Figma v9 values.
- Name/semantic differences recorded (e.g. secondary active surface uses surface-neutral-bold vs Figma alias to icon-neutral; same value). No silent rename.
- Figma-only tokens (`surface-icon-alt-hover`, surround-surface-active for primary/secondary, `button-surface`, shadow-raised) have no direct Cedar hook; recorded as gaps.
- Cedar has additional states/hooks (focus, icon-only radius/layout hooks, link variant etc.) not represented in Figma button token list.

## Evidence / gaps

- Pre/post captures in `docs/figma/captures/button/` (no code changes expected; captures confirm baseline/no regression).
- Dark mode not validated (web-light only).
