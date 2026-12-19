# Card — Figma to Cedar mapping (component-verification-007)

- Component: `CdrCard` (`rei-cedar/src/components/card/`)
- Figma source: `docs/figma/web-light.tokens.9.json` (web-light, **v9 beta**, approval pending; values may change)
- Figma scope: `card/*` (a single variable, `card.surface`)
- Cedar sources: `CdrCard.tokens.ts`, `styles/vars/CdrCard.maps.scss` (generated), `styles/vars/CdrCard.hooks.scss` (generated), `styles/vars/CdrCard.vars.scss` (generated)
- Value source of truth: **Figma**. Cedar naming/contract may differ; differences are recorded as rulings/notes.
- Status: mapping for design review. No final design sign-off recorded.

## Re-verified evidence

- PR #260 is merged (`1a833d41d`); `CdrCard.hooks.scss` emits `--cdr-card-{surface,text,link-text,link-text-hover}`; legacy `--cdr-card-link-color` is gone.
- `CdrCard.tokens.ts` mappings (surface `surface-natural`, text `text-neutral-prominent`, link `neutral-bold`, link hover `trigger`) are **identical to the pre-#260 contract** (`59f345f7c^`). The PR renamed hooks (`--cdr-card-link-color` to `--cdr-card-link-text`, `--cdr-card-link-hover-color` to `--cdr-card-link-text-hover`, `--cdr-card-base-background-color` to `--cdr-card-surface`, `--cdr-card-base-color` to `--cdr-card-text`); it did not change any resolved color.
- Rendered values were read with `getComputedStyle` in Storybook (`components-card--product-card`, `components-card--article-card`) at 375/768/1280/1920 and match the table below. Captures and `computed-styles.json` are in `docs/figma/captures/card/post/`.

## Token mapping

| Figma variable        | Figma value (v9) | Figma alias                   | Cedar contract target                             | Cedar hook                   | Cedar resolved token (value)               | Match                                 | Notes                                                                                                                                                                |
| --------------------- | ---------------- | ----------------------------- | ------------------------------------------------- | ---------------------------- | ------------------------------------------ | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `card.surface`        | `#FFFFFF`        | `color/surface/neutral-trace` | `base.surface={"fullPath":"surface-natural"}`     | `--cdr-card-surface`         | `--cdr-surface-natural` (#f8f7f2)          | **mismatch** (name ok, value differs) | Figma aliases `neutral-trace`; Cedar ships `surface-natural`. Ruling needed: accept as shipped or change to `neutral-trace`. This also changes rest-state rendering. |
| — (no Figma variable) | —                | —                             | `base.text={"fullPath":"text-neutral-prominent"}` | `--cdr-card-text`            | `--cdr-text-neutral-prominent` (#4c473e)   | n/a                                   | Cedar-only hook. No per-component Figma spec exists.                                                                                                                 |
| — (no Figma variable) | —                | —                             | `link.rest.text="neutral-bold"`                   | `--cdr-card-link-text`       | `--cdr-action-text-neutral-bold` (#4c473e) | n/a                                   | Cedar-only hook. Rendered rest color on `.cdr-card__link` is #4c473e.                                                                                                |
| — (no Figma variable) | —                | —                             | `link.hover.text="trigger"`                       | `--cdr-card-link-text-hover` | `--cdr-action-text-trigger` (#3d6db9)      | n/a                                   | Cedar-only hook. Value unchanged by PR #260. Hover also adds `text-decoration: underline`. The link text hover is the only behavior the designer must confirm.       |

Not hooks (unchanged defaults): `border-radius` `cdr-radius-softer`, `box-shadow` `cdr-prominence-raised`, `box-shadow-hover` `cdr-prominence-floating`.

## Findings

1. **Surface mismatch (open ruling):** `--cdr-card-surface` falls back to #f8f7f2 while Figma v9 says #FFFFFF. Not changed here pending the designer's decision.
2. **No link border hook exists.** The story text mentions link border hover; the generated surface has only `link-text` and `link-text-hover`. There is no border mapping to review.
3. **Link hooks were not exercised by Card stories:** the Product and Article stories now render a single `a.cdr-card__link` title (whole card clickable via its `::before`, no secondary links or buttons), so the link text and hover hooks apply for real. The default story has no link, so the capture script still adds the class to the first `a` when one exists.
4. **No pre/post rendering delta:** because the contract values are unchanged, a main-vs-#260 diff of Card is expected to be empty. The existing `audits/verification/pr-260-visual-diff` run already records identical rest-state rendering.
