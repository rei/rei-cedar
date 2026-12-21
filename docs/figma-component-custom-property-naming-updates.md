# Figma component custom property naming updates

Generated: 2026-12-01  
Context: PR #260 (`pr/semantic-token-hooks-batch`, head `9f599f0bf8`) custom property naming review.

This document captures the **approved CSS/custom-property naming direction** and the **Figma variable names that need updating** so Figma follows CSS.

Status values in the tables below are evaluated against the Figma web-light export snapshot in `docs/figma/web-light.tokens.8.json` (copied from the 2026-12-07 design export).

The v8 snapshot renames Figma `block-quote` to `quote`, adds `quote.border` aliased to `Primary/border`, narrows the quote text scopes to `TEXT_FILL`, and binds `accordion` label/content surfaces and text to the `Primary` intent. No color values changed from v7, so the statuses below are unchanged.

- `Migrated` — Figma path and Cedar target are aligned.
- `Figma: Migrated / Cedar: <state>` — the Figma variable name is correct, but the Cedar hook or contract still needs work.
- `Pending` — Figma still needs the rename or addition.
- `Deferred` — Cedar ownership/mapping is unresolved.

## Approved naming rules

- **Public hook shape**: `--cdr-{component}-{element}-{property}[-{state}]`
  - Omit `{element}` when the property applies to the component root/primary target and there is no independent element to style (e.g., input background is `--cdr-input-surface`, not `--cdr-input-field-surface`).
  - Include `{element}` when targeting an independently styled sub-element (`header`/`label`, `content`, `track`, `handle`, `control`, `caret`, `placeholder`, etc.).
- **Property vocabulary**: use `surface` and `icon` (Option A). `surface` is a property segment, not an internal role/scope name.
- **No `color` infix** in public custom properties.
- **No internal scope leakage**: contract scopes such as `frame`, `default`, `checked` must not leak as public element names. States/modifiers belong in the state segment.
- **Flatten `default` to root**: Where Figma has removed a `default` scope and placed the value at the component root, Cedar should emit the hook without a `default` element/scope segment. `error` / `feedback` variants are the likely exception because they carry a distinct semantic identity and should remain a scoped variant.
- **State ordering**: selected/variant state before interaction state: `element-property-checked-hover` (same pattern for `-checked-focus`, `-checked-active`, `-checked-disabled`).
- **Focus naming**: CSS canonical state name is `focus` for these public hooks unless a component explicitly needs `focus-visible`; Figma `focus` should map to CSS `focus`.
- **Missing Figma states**: if Figma has no state defined, do not invent a separate Figma token. The CSS custom property may fall back to `hover` or default as appropriate.
- **Label**: use **Custom properties** (not “Component variables”).
- **Migration**: PR #260 has not released; no backward-compat aliasing required for renamed hooks.

## Element/scope decisions

| Internal/ambiguous name                      | Decision                                      | Public naming                                                                                                                                |
| -------------------------------------------- | --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `accordion.frame`                            | Use root border                               | `--cdr-accordion-border`                                                                                                                     |
| `accordion.header` / Figma `accordion.label` | Use `label`                                   | `--cdr-accordion-label-*`                                                                                                                    |
| `accordion.content` / Figma `accordion.body` | Use `content`                                 | `--cdr-accordion-content-*`                                                                                                                  |
| `accordion.content.surface`                  | Add                                           | `--cdr-accordion-content-surface`                                                                                                            |
| `card.base`                                  | Remove base scope from public naming          | `--cdr-card-surface`, `--cdr-card-text`, `--cdr-card-link-*`                                                                                 |
| `checkbox.control` / `checkbox.default`      | Visual checkbox figure; use `control` element | `--cdr-checkbox-control-*`                                                                                                                   |
| `checkbox.container`                         | Outer label-wrapper container                 | `--cdr-checkbox-container-*` (proposed; currently owned by `CdrLabelWrapper` background hooks)                                               |
| `checkbox.label`                             | Label text/element                            | `--cdr-checkbox-label-text`, `--cdr-checkbox-label-text-disabled` (proposed; currently owned by `--cdr-label-wrapper-text-color[-disabled]`) |
| `checkbox.checked` scope                     | State, not element                            | `--cdr-checkbox-control-*-checked[-state]`                                                                                                   |
| `input.default`                              | Root/primary input target                     | `--cdr-input-*` (no `field` element unless independently targeted)                                                                           |
| `radio.unselected` (Figma)                   | Remove from Figma naming                      | Use base/checked naming like CSS                                                                                                             |
| `radio.label`                                | Label text/element                            | `--cdr-radio-label-text`, `--cdr-radio-label-text-disabled` (proposed; currently owned by `--cdr-label-wrapper-text-color[-disabled]`)       |
| `switch.default`                             | Track/root switch target                      | `--cdr-switch-surface-*` / `--cdr-switch-border-*` / `--cdr-switch-icon-*` as appropriate                                                    |
| `switch.handle-checked` scope                | State, not element                            | `--cdr-switch-handle-*-checked[-state]`                                                                                                      |

## Figma updates needed

This section lists Figma variable paths that need to change, be added, or be deferred, and tracks them against the latest export.

### Accordion

| Current Figma path    | Proposed Figma path         | Cedar custom property target      | Status   |
| --------------------- | --------------------------- | --------------------------------- | -------- |
| `accordion.body.text` | `accordion.content.text`    | `--cdr-accordion-content-text`    | Migrated |
| —                     | `accordion.content.surface` | `--cdr-accordion-content-surface` | Migrated |

> `accordion.border`, `accordion.label.{surface,icon,text,surface-hover}`, and `accordion.content.text` are already aligned; no further Figma changes needed.

### Card

| Current Figma path                         | Proposed Figma path | Cedar custom property target | Status   |
| ------------------------------------------ | ------------------- | ---------------------------- | -------- |
| `card.base.surface` (removed `base` scope) | `card.surface`      | `--cdr-card-surface`         | Migrated |

> Card text and link roles continue to use Cedar semantic tokens; no additional component variable changes are needed. Figma web-light v9 defines only `card.surface`; the text and link hooks are Cedar-only (no Figma variable). See `docs/figma/mapping/card.md`.

### Checkbox

The new Figma export already uses the element names `control`, `label`, and `container`. The `control` tokens match the Cedar contract. The `label` and `container` hooks are now wired as `--cdr-checkbox-label-text[-disabled]` and `--cdr-checkbox-container-*` (see `docs/figma/mapping/checkbox.md`).

| Current Figma path                                                                                   | Proposed Figma path                                           | Cedar custom property target                                                                                     | Status                                                                                                     |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `checkbox/control/{surface,border,icon}/{unchecked-rest, active, checked-rest, checked-active, ...}` | `checkbox.control.{surface,border,icon}[-checked][-state]`    | `--cdr-checkbox-control-{property}[-checked][-state]`                                                            | Migrated (rest surface aligned to natural-faint; alpha vs Figma solid, see docs/figma/mapping/checkbox.md) |
| `checkbox/container/{surface,border}/{hover, focus, hover-pressed, focus-pressed}`                   | `checkbox.container.{surface,border}[-checked]-{hover,focus}` | `--cdr-checkbox-container-{property}[-checked][-state]` (proposed; currently `CdrLabelWrapper` background hooks) | Figma: Migrated / Cedar: Migrated                                                                          |
| `checkbox.label.text`                                                                                | `checkbox.label.text`                                         | `--cdr-checkbox-label-text` (proposed; currently `--cdr-label-wrapper-text-color`)                               | Figma: Migrated / Cedar: Migrated                                                                          |
| `checkbox.label.text-disabled`                                                                       | `checkbox.label.text-disabled`                                | `--cdr-checkbox-label-text-disabled` (proposed; currently `--cdr-label-wrapper-text-color-disabled`)             | Figma: Migrated / Cedar: Migrated                                                                          |

> In the rendered component, `control` is the visible checkbox figure (`cdr-label-wrapper__figure`), `label` is the label text/content, and `container` is the outer `cdr-label-wrapper__container`.

### Input

| Current Figma path                                                                                   | Proposed Figma path                                                                          | Cedar custom property target           | Status                            |
| ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------- | --------------------------------- |
| `input.default.surface`                                                                              | `input.surface`                                                                              | `--cdr-input-surface`                  | Migrated                          |
| `input.default.surface-disabled`                                                                     | `input.surface-disabled`                                                                     | `--cdr-input-surface-disabled`         | Migrated                          |
| `input.default.text`                                                                                 | `input.text`                                                                                 | `--cdr-input-text`                     | Migrated                          |
| `input.default.text-disabled`                                                                        | `input.text-disabled`                                                                        | `--cdr-input-text-disabled`            | Migrated                          |
| `input.default.border`                                                                               | `input.border`                                                                               | `--cdr-input-border`                   | Migrated                          |
| `input.default.border-focus`                                                                         | `input.border-focus`                                                                         | `--cdr-input-border-focus`             | Migrated                          |
| `input.default.border-disabled`                                                                      | `input.border-disabled`                                                                      | `--cdr-input-border-disabled`          | Migrated                          |
| `input.border-active`                                                                                | — (active border not exposed in Cedar; active uses focus border)                             | —                                      | Figma: Migrated / Cedar: N/A      |
| `input.default.placeholder-text`                                                                     | `input.placeholder-text`                                                                     | `--cdr-input-placeholder-text`         | Migrated                          |
| `input.helper-text`                                                                                  | `input.helper-text`                                                                          | `--cdr-input-helper-text`              | Migrated                          |
| `input.border-selected`                                                                              | — (use semantic selection token; remove from component variables)                            | —                                      | Figma: Pending / Cedar: Remove    |
| `input.default.{icon-action*, icon-trigger, label-text*, optional-text, required-text, filled-text}` | `input.{icon-action*, icon-trigger, label-text*, optional-text, required-text, filled-text}` | — (deferred / no Cedar component hook) | Figma: Migrated / Cedar: Deferred |

> `input.error.surface`, `input.error.border`, and `input.error.text` already align with Cedar and require no rename.
> `input.border-selected` currently matches `input.border-active` (#4C473E); it should be handled by a semantic selection token rather than a component variable.

### Radio

| Current Figma path                | Proposed Figma path                      | Cedar custom property target                                                                      | Status                           |
| --------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------- | -------------------------------- |
| `radio.surface-unselected`        | `radio.control.surface`                  | `--cdr-radio-control-surface`                                                                     | Migrated                         |
| `radio.surface-unselected-hover`  | `radio.control.surface-hover`            | `--cdr-radio-control-surface-hover`                                                               | Migrated                         |
| `radio.border`                    | `radio.control.border`                   | `--cdr-radio-control-border`                                                                      | Migrated                         |
| `radio.border-hover`              | `radio.control.border-hover`             | `--cdr-radio-control-border-hover`                                                                | Migrated                         |
| `radio.surface-selected`          | `radio.control.surface-checked`          | `--cdr-radio-control-surface-checked`                                                             | Migrated                         |
| `radio.surface-selected-hover`    | `radio.control.surface-checked-hover`    | `--cdr-radio-control-surface-checked-hover`                                                       | Migrated                         |
| `radio.surface-selected-disabled` | `radio.control.surface-checked-disabled` | `--cdr-radio-control-surface-checked-disabled`                                                    | Migrated                         |
| `radio.border-selected-hover`     | `radio.control.border-checked-hover`     | `--cdr-radio-control-border-checked-hover`                                                        | Migrated                         |
| `radio.icon-selected`             | `radio.control.icon-checked`             | `--cdr-radio-control-icon-checked`                                                                | Migrated                         |
| `radio.icon-pressed`              | `radio.control.icon-checked-active`      | `--cdr-radio-control-icon-checked-active`                                                         | Migrated                         |
| `radio.icon-disabled`             | `radio.control.icon-checked-disabled`    | `--cdr-radio-control-icon-checked-disabled`                                                       | Migrated                         |
| `radio.surface-disabled`          | `radio.control.surface-disabled`         | `--cdr-radio-control-surface-disabled`                                                            | Migrated                         |
| `radio.border-disabled`           | `radio.control.border-disabled`          | `--cdr-radio-control-border-disabled`                                                             | Migrated                         |
| `radio.label.text`                | `radio.label.text`                       | `--cdr-radio-label-text` (proposed; currently `--cdr-label-wrapper-text-color`)                   | Figma: Migrated / Cedar: Pending |
| `radio.label.text-disabled`       | `radio.label.text-disabled`              | `--cdr-radio-label-text-disabled` (proposed; currently `--cdr-label-wrapper-text-color-disabled`) | Figma: Migrated / Cedar: Pending |

> All `radio.control.*` tokens have been renamed to the `control` element and the `checked-before-interaction` state order. `radio.label.*` Figma names are already correct; Cedar should expose `--cdr-radio-label-text` and `--cdr-radio-label-text-disabled` (currently owned by `--cdr-label-wrapper-text-color[-disabled]`).

### Select

No `select` tokens are present in the export.

| Current Figma path | Proposed Figma path                | Cedar custom property target    | Status  |
| ------------------ | ---------------------------------- | ------------------------------- | ------- |
| —                  | `select.surface`                   | `--cdr-select-surface`          | Pending |
| —                  | `select.text`                      | `--cdr-select-text`             | Pending |
| —                  | `select.border`                    | `--cdr-select-border`           | Pending |
| —                  | `select.caret-icon`                | `--cdr-select-caret-icon`       | Pending |
| —                  | `select.placeholder-text`          | `--cdr-select-placeholder-text` | Pending |
| —                  | `select.error.surface` (if needed) | `--cdr-select-error-surface`    | Pending |
| —                  | `select.error.border` (if needed)  | `--cdr-select-error-border`     | Pending |

### Switch

All `switch.*` renames are now migrated. `surface` lives at the component root (default/checked variants), and `handle` remains the only element.

| Current Figma path                         | Proposed Figma path                  | Cedar custom property target               | Status   |
| ------------------------------------------ | ------------------------------------ | ------------------------------------------ | -------- |
| `switch.surface-color`                     | `switch.surface`                     | `--cdr-switch-surface`                     | Migrated |
| `switch.surface-color-hover`               | `switch.surface-hover`               | `--cdr-switch-surface-hover`               | Migrated |
| `switch.surface-color-focus`               | `switch.surface-focus`               | `--cdr-switch-surface-focus`               | Migrated |
| `switch.surface-color-checked`             | `switch.surface-checked`             | `--cdr-switch-surface-checked`             | Migrated |
| `switch.surface-color-checked-hover`       | `switch.surface-checked-hover`       | `--cdr-switch-surface-checked-hover`       | Migrated |
| `switch.border-color`                      | `switch.border`                      | `--cdr-switch-border`                      | Migrated |
| `switch.hover-border-color`                | `switch.border-hover`                | `--cdr-switch-border-hover`                | Migrated |
| `switch.border-color-checked-hover`        | `switch.border-checked-hover`        | `--cdr-switch-border-checked-hover`        | Migrated |
| `switch.icon-fill`                         | `switch.icon`                        | `--cdr-switch-icon`                        | Migrated |
| `switch.icon-fill-hover`                   | `switch.icon-hover`                  | `--cdr-switch-icon-hover`                  | Migrated |
| `switch.icon-fill-focus`                   | `switch.icon-focus`                  | `--cdr-switch-icon-focus`                  | Migrated |
| `switch.icon-fill-checked`                 | `switch.icon-checked`                | `--cdr-switch-icon-checked`                | Migrated |
| `switch.icon-fill-checked-hover`           | `switch.icon-checked-hover`          | `--cdr-switch-icon-checked-hover`          | Migrated |
| `switch.handle-surface-color-rest`         | `switch.handle.surface`              | `--cdr-switch-handle-surface`              | Migrated |
| `switch.handle-surface-color-focus`        | `switch.handle.surface-focus`        | `--cdr-switch-handle-surface-focus`        | Migrated |
| `switch.handle-surface-color-checked`      | `switch.handle.surface-checked`      | `--cdr-switch-handle-surface-checked`      | Migrated |
| `switch.handle-border`                     | `switch.handle.border`               | `--cdr-switch-handle-border`               | Migrated |
| `switch.handle-border-color-hover`         | `switch.handle.border-hover`         | `--cdr-switch-handle-border-hover`         | Migrated |
| `switch.handle-border-color-checked-hover` | `switch.handle.border-checked-hover` | `--cdr-switch-handle-border-checked-hover` | Migrated |

> If `switch.handle-*-checked-focus` tokens are present, keep the checked-before-interaction order (`switch.handle.border-checked-focus` / `switch.handle.surface-checked-focus`).

## Cedar updates needed

These are the Cedar contract/style changes identified to match the now-correct Figma names, with their current status.

### Checkbox

| Current Cedar hook / contract                                                            | Proposed Cedar hook / contract                                                                                                                               | Files to update                                                                                                                                                                | Status                                                      |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| `CdrCheckbox.tokens.ts` emits only `control` hooks                                       | Add `label` and `container` element variants; emit `--cdr-checkbox-label-text`, `--cdr-checkbox-label-text-disabled`, and `--cdr-checkbox-container-*` hooks | `src/components/checkbox/CdrCheckbox.tokens.ts`, `src/components/checkbox/styles/CdrCheckbox.module.scss`, `src/components/checkbox/CdrCheckbox.vue`, generated maps/hooks     | Migrated (2026-12-14), see `docs/figma/mapping/checkbox.md` |
| Label text color currently owned by `CdrLabelWrapper` (`--cdr-label-wrapper-text-color`) | Proxy label text through `--cdr-checkbox-label-text` / `--cdr-checkbox-label-text-disabled` so the public hook name does not leak `label-wrapper`            | `src/components/labelWrapper/styles/vars/CdrLabelWrapper.vars.scss` or `src/components/checkbox/styles/CdrCheckbox.module.scss`                                                | Migrated (2026-12-14), see `docs/figma/mapping/checkbox.md` |
| Container (outer `cdr-label-wrapper__container`) surfaces/borders not exposed            | Add `--cdr-checkbox-container-*` hooks and apply to the outer container; can proxy existing `CdrLabelWrapper` background hooks during migration              | `src/components/checkbox/CdrCheckbox.tokens.ts`, `src/components/checkbox/styles/CdrCheckbox.module.scss`, `src/components/labelWrapper/styles/vars/CdrLabelWrapper.vars.scss` | Migrated (2026-12-14), see `docs/figma/mapping/checkbox.md` |

### Radio

| Current Cedar hook / contract                                                            | Proposed Cedar hook / contract                                                                                                              | Files to update                                                                                                                                          | Status  |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `CdrRadio.tokens.ts` emits only `control` hooks                                          | Add `label` element variant; emit `--cdr-radio-label-text` and `--cdr-radio-label-text-disabled`                                            | `src/components/radio/CdrRadio.tokens.ts`, `src/components/radio/styles/CdrRadio.module.scss`, `src/components/radio/CdrRadio.vue`, generated maps/hooks | Pending |
| Label text color currently owned by `CdrLabelWrapper` (`--cdr-label-wrapper-text-color`) | Proxy label text through `--cdr-radio-label-text` / `--cdr-radio-label-text-disabled` so the public hook name does not leak `label-wrapper` | `src/components/labelWrapper/styles/vars/CdrLabelWrapper.vars.scss` or `src/components/radio/styles/CdrRadio.module.scss`                                | Pending |

### Input

| Current Cedar hook / contract                                                                                                     | Proposed Cedar hook / contract                                                                                 | Files to update                                    | Status   |
| --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | -------- |
| `input.border-selected` does not exist in the contract                                                                            | Keep `border-selected` out of component variables; rely on a semantic selection token or `input.border-active` | `src/components/input/CdrInput.tokens.ts`          | Migrated |
| `input.border-active` exists in Figma but no Cedar component hook                                                                 | No public `--cdr-input-border-active` hook; `:active` continues to use `--cdr-input-border-focus`              | `src/components/input/styles/CdrInput.module.scss` | N/A      |
| `input.{icon-action*, icon-trigger, label-text*, optional-text, required-text, filled-text}` are in Figma but not in the contract | Decide per token whether to expose as public component hooks or leave as semantic-only                         | `src/components/input/CdrInput.tokens.ts`          | Deferred |
| Public hooks already root-level (`--cdr-input-*`)                                                                                 | No public `default` scope; internal `default` variant stays as a contract implementation detail                | `src/components/input/CdrInput.tokens.ts`          | Migrated |

### Switch

| Current Cedar hook / contract                                                                                                                                            | Proposed Cedar hook / contract                                               | Files to update                             | Status        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- | ------------------------------------------- | ------------- |
| `CdrSwitch.tokens.ts` already emits `--cdr-switch-surface`, `--cdr-switch-border`, `--cdr-switch-icon`, and `--cdr-switch-handle-*` with the correct element/state order | No naming changes needed; Figma paths now match Cedar hooks                  | —                                           | Migrated      |
| `surface` and `surface-hover` fallbacks use `neutral-faint` (#FCFCFB)                                                                                                    | Verify/update to `neutral-subtle` (#F7F7F5) per Figma if values should match | `src/components/switch/CdrSwitch.tokens.ts` | Verify values |

### Accordion

| Current Cedar hook / contract                                               | Proposed Cedar hook / contract                                                                                | Files to update                                                         | Status  |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------- |
| `accordion.content.surface` exists but falls back to `transparent`          | Move `surface` from `content.extras` to `content.rest.surface` and map to `neutral-trace` (#FFFFFF) per Figma | `src/components/accordion/CdrAccordion.tokens.ts`, generated maps/hooks | Pending |
| `accordion.label.surface` not emitted (transparent `header.extras.surface`) | Add `surface` to `header.rest` and map to `neutral-trace` (#FFFFFF) per Figma                                 | `src/components/accordion/CdrAccordion.tokens.ts`, generated maps/hooks | Pending |
| `accordion.label.surface-hover` fallback is `neutral-faint` (#F7F7F5)       | Update to `neutral` (#EAE7E4) per Figma alias `color/control/surface/neutral`                                 | `src/components/accordion/CdrAccordion.tokens.ts`                       | Pending |

### Card

| Current Cedar hook / contract                                 | Proposed Cedar hook / contract                 | Files to update                                          | Status   |
| ------------------------------------------------------------- | ---------------------------------------------- | -------------------------------------------------------- | -------- |
| `--cdr-card-surface` fallback was `surface-natural` (#f8f7f2) | Updated to `neutral-trace` (#FFFFFF) per Figma | `src/components/card/CdrCard.tokens.ts`, generated hooks | Migrated |

### Select

| Current Cedar hook / contract                                                                                                                                                                | Proposed Cedar hook / contract                      | Files to update | Status   |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | --------------- | -------- |
| `CdrSelect.tokens.ts` already has `--cdr-select-surface`, `--cdr-select-text`, `--cdr-select-border`, `--cdr-select-caret-icon`, `--cdr-select-placeholder-text`, and `--cdr-select-error-*` | Await Figma `select` export; no Cedar rename needed | —               | Deferred |

## Implementation notes for PR #260

When implementing the rename in code, update the full chain:

1. `src/components/*/Cdr*.tokens.ts` contract scope/variant naming where needed (internal contract can stay organized, but emitted hook names must follow public rules). Checkbox label/container hooks are wired (see `docs/figma/mapping/checkbox.md`).
2. `build/component-tokens/naming.ts` `hookVar()`/`hookScope()` to emit `--cdr-{component}-{element}-{property}[-{state}]` (no `color` infix, no default-scope leakage, checked-before-interaction ordering as decided).
3. `build/generate-component-maps.ts` and generated outputs: hooks SCSS, maps, CSS, docs.
4. Component SCSS/TS consuming old hook names.
5. Stories/docs: use **Custom properties** label; remove “variable API” jargon; avoid hand-authored hook tables where generated source exists.
6. Regenerate and verify build-storybook/validate-storybook/lint/types/tests.

## Open items

- Confirm Figma `select` component export; `surface-selection` is not select.
- Confirm whether any missing Figma focus/active states need distinct values or should inherit hover/default in CSS.
- Resolve label/container naming for radio (`--cdr-radio-label-*`). Checkbox label/container hooks are wired (see `docs/figma/mapping/checkbox.md`). Input label/validation/trigger/icon-action tokens remain deferred (`input.helper-text` is now aligned).
- Apply checkbox `control`, `label` and `container` naming to the Cedar token contract and generated hooks (done).
- Remove `input.border-selected` from component variables (it currently duplicates `input.border-active`, #4C473E).
- `input.helper-text` Figma rename is done; verify no remaining `input.help-text` references.
- Confirm whether `error` / `feedback` variants should be flattened to root or remain a distinct scoped variant.
