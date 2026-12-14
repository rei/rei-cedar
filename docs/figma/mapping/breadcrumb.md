# Breadcrumb — Figma to Cedar mapping (component-verification-014)

- Component: `CdrBreadcrumb` (`rei-cedar/src/components/breadcrumb/`)
- Figma source: `docs/figma/web-light.tokens.9.json` (web-light, **v9 beta**, approval pending; values may change). The file is not on `main` before this PR; it was copied from `chore/agent-guardrails` (mhewson, 2026-12-14).
- Figma scope: `breadcrumb/*` only (a single variable: `breadcrumb/text`)
- Cedar sources: `CdrBreadcrumb.tokens.ts`, `styles/vars/CdrBreadcrumb.hooks.scss` and `CdrBreadcrumb.maps.scss` (generated), `styles/CdrBreadcrumb.module.scss`
- Value source of truth: **Figma**. Cedar naming/contract may differ; differences are recorded below.
- Status: mapping draft for sign-off. No final design sign-off recorded.
- Theme coverage: the export is web-light only; dark is not validated (gap recorded, not a defect).

## Token mapping (Figma `breadcrumb/*`)

| Figma variable    | Figma value (web-light v9) | Figma mapped token (alias) | Cedar semantic token / contract                          | CSS custom property                                               | Cedar mapped token (resolved)                     | Match (name/value)                                            | Notes / ruling                                                                                                                                                                                                         |
| ----------------- | -------------------------- | -------------------------- | -------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `breadcrumb/text` | `#746E63`                  | `color/text/neutral`       | `default.rest.text = "neutral-prominent"` (Action scope) | `--cdr-breadcrumb-default-text`, `--cdr-breadcrumb-ellipsis-text` | `--cdr-action-text-neutral-prominent` (`#746e63`) | name: **different token name, same value** / value: **match** | Figma aliases the Universal `color/text/neutral`; Cedar uses the Action-scoped `neutral-prominent` because breadcrumb items are navigation links. Value is identical. Proposed ruling: keep the Cedar Action semantic. |

Computed rest color in Storybook (`With ellipsis`, 1280px): `oklch(0.54035 0.0183 82.77)` = `#746e63`, matching Figma.

## Cedar-only custom properties (no Figma `breadcrumb/*` token)

| Cedar custom property                                              | Figma variable | Cedar semantic token / contract             | Cedar mapped token (resolved)                                       | Match | Notes / ruling                                                 |
| ------------------------------------------------------------------ | -------------- | ------------------------------------------- | ------------------------------------------------------------------- | ----- | -------------------------------------------------------------- |
| `--cdr-breadcrumb-default-text-hover`                              | _(none)_       | `default.hover.text = "trigger"`            | `--cdr-action-text-trigger` (`#3d6db9`)                             | n/a   | Cedar-only state; computed hover color confirmed in Storybook. |
| `--cdr-breadcrumb-default-text-focus`                              | _(none)_       | `default['focus-visible'].text = "trigger"` | `--cdr-action-text-trigger` (`#3d6db9`)                             | n/a   | Cedar-only state; computed focus color confirmed in Storybook. |
| `--cdr-breadcrumb-default-text-active`                             | _(none)_       | `default.active.text = "trigger"`           | `--cdr-action-text-trigger` (`#3d6db9`)                             | n/a   | Cedar-only state.                                              |
| `--cdr-breadcrumb-ellipsis-text` (+ `-hover`, `-focus`, `-active`) | _(none)_       | `ellipsis.*.text` same as `default`         | `--cdr-action-text-neutral-prominent` / `--cdr-action-text-trigger` | n/a   | Figma has no ellipsis token; Cedar mirrors the default scope.  |

## Rulings / decisions (proposed)

- **Value match:** the only Figma breadcrumb token matches Cedar's resolved rest value. No value change was needed.
- **Name normalization:** keep the Cedar Action semantic (`neutral-prominent`) rather than Figma's Universal alias; recorded, not silently renamed.
- **Legacy overrides retained:** the stylesheet still honors the previous `--cdr-color-breadcrumb-*` overrides as the outermost fallback, so existing consumer overrides keep working. Removing them is a separate, breaking decision.
- **Figma gaps for design:** no hover/focus/active or ellipsis tokens exist in v9; no dark export.

## Captures

`docs/figma/captures/breadcrumb/post/`: `with-ellipsis`, `two-item` and `custom-properties-reference` at 375x812, 768x1024, 1280x800 and 1920x1080, plus hover and focus at 1280x800. `docs/figma/captures/breadcrumb/pre/` (carried over from the superseded draft PR #280, taken on `main` before this change) and the matching `post/` captures of `two-item`, `three-item`, `with-ellipsis` and `longest-breadcrumb` at 1280x800 are byte-identical, so this PR changes no rendered output.
