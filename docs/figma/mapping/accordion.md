# Accordion Figma → Cedar crosswalk

Generated for `component-verification-006` against Figma web-light export
`docs/figma/web-light.tokens.8.json` and Cedar `src/components/accordion/CdrAccordion.tokens.ts`
(post-edit). Values are taken from the v8 export where available.

## Figma variables

| Figma variable                  | Figma value (web-light v8) | Figma alias                            | Cedar contract         | Cedar CSS custom property             | Match        | Notes                                                         |
| ------------------------------- | -------------------------- | -------------------------------------- | ---------------------- | ------------------------------------- | ------------ | ------------------------------------------------------------- |
| `accordion.border`              | `#CECAC3`                  | `color/control/border/neutral-faint`   | `border` rest          | `--cdr-accordion-border`              | Name & value | emitted as `--cdr-control-border-neutral-faint`               |
| `accordion.label.surface`       | `#FFFFFF`                  | `Primary/surface`                      | `header.rest.surface`  | `--cdr-accordion-label-surface`       | Name & value | added in this change; was transparent in generated hooks      |
| `accordion.label.surface-hover` | `#EAE7E4`                  | `color/control/surface/neutral`        | `header.hover.surface` | `--cdr-accordion-label-surface-hover` | Name & value | changed from `neutral-faint` (#F7F7F5) to `neutral` (#EAE7E4) |
| `accordion.label.icon`          | `#8E887D`                  | `color/control/icon/neutral-prominent` | `header.rest.icon`     | `--cdr-accordion-label-icon`          | Name & value | unchanged                                                     |
| `accordion.label.text`          | `#4C473E`                  | `Primary/text`                         | `header.rest.text`     | `--cdr-accordion-label-text`          | Name & value | unchanged                                                     |
| `accordion.content.surface`     | `#FFFFFF`                  | `Primary/surface`                      | `content.rest.surface` | `--cdr-accordion-content-surface`     | Name & value | moved from `content.extras` to `content.rest` in this change  |
| `accordion.content.text`        | `#4C473E`                  | `Primary/text`                         | `content.rest.text`    | `--cdr-accordion-content-text`        | Name & value | unchanged                                                     |

## Cedar-only states (not present in Figma export)

| Cedar state                                   | Cedar custom property                  | Used value                                        | Rationale                                                                               |
| --------------------------------------------- | -------------------------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `header.focus.surface`                        | `--cdr-accordion-label-surface-focus`  | `--cdr-control-surface-neutral-faint` (`#FCFCFB`) | No Figma `surface-focus` variable; Cedar retains existing focus treatment               |
| `header.active.surface`                       | `--cdr-accordion-label-surface-active` | `--cdr-control-surface-neutral-faint` (`#FCFCFB`) | No Figma `surface-active` variable; Cedar retains existing active treatment             |
| `content.rest.surface` (previous transparent) | `--cdr-accordion-content-surface`      | `--cdr-control-surface-neutral-trace` (`#FFFFFF`) | This is the new explicit mapping; transparent removed because Figma specifies a surface |

## Conclusion

All Figma-exported Accordion variables are now represented by Cedar hooks.
Two states (focus/active) remain `neutral-faint` because the Figma export does not
define separate `surface-focus` or `surface-active` Accordion variables; this is
captured as a design verdict in the associated review artifact.
