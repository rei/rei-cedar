import type { ComponentTokenContract } from '../../../build/component-tokens/types';
import { literal, token } from '../../../build/component-tokens/types';

/**
 * CdrInput Token Contract (Control, cutover)
 *
 * Text entry that configures form input in place. Documented overrides keep
 * their names (`--cdr-input-*`), so the generated map is a fallback lookup:
 * every color the module applies resolves through these scopes.
 *
 *   default     → field text, surface, border, icon; focus and disabled states
 *   secondary   → white translucent-on-card variant (`--cdr-input--secondary`)
 *   error       → Feedback intent error surface and border (`--cdr-input--error`)
 *   placeholder → placeholder text, rest and disabled
 *   helper      → helper text under the field
 *   label       → adjacent label buttons (`:global(.cdr-input__button)`)
 *
 * Figma alignment (component-verification-001), checked against the Figma input
 * component export and design's 2026-12-25 semantic-token explorations (primary
 * and secondary backgrounds). Primary: rest is the translucent natural-faint
 * surface (#F4F0E6 at 15%), focus is the selection neutral-subtle surface
 * (#F1F0ED, Figma's --input-surface-active), disabled stays neutral-faint
 * (Figma aliases input/surface-disabled to warm-grey-010, which is #FCFCFB).
 * Secondary: rest neutral-faint, focus neutral-trace. Typed text, borders, icons,
 * placeholder, helper and error colors already matched; disabled value text and
 * disabled placeholder are neutral-subtle (#B4AFA6). Helper text stays neutral
 * (#746E63) when disabled: Figma greys it to #B4AFA6, which is 2.2:1 on white and
 * fails WCAG 1.4.3 for informational text. Gap with no approved Control token,
 * accepted as shipped: the error border (Figma #B33322, ships feedback-border-error
 * #C33122). The in-field buttons (the `control` scope: clear, show or hide, lock)
 * follow design's PrivacyVis_IconButton frames: a boxed button with a 1px border at
 * rest, a 3px bold border on hover and focus, and a filled prominent surface with a
 * light icon when pressed. docs/figma/mapping/input.md records every role and the
 * open design questions.
 *
 * Cutover mode: no `legacy` section. Hooks are generated; the
 * `--cdr-input-*` custom properties replace the legacy `--cdr-input-*`
 * color overrides.
 *
 * To regenerate the SCSS maps from this contract:
 *   npx tsx build/generate-component-maps.ts
 */
const contract: ComponentTokenContract = {
  component: 'cdr-input',
  prefix: '--cdr-input',
  interaction: 'control',
  hooks: true,
  defaultVariant: 'default',

  defaults: {
    radius: token('cdr-radius-softer'),
    padding: token('cdr-space-inset-half-x'),
    // cdr-form-input-height-default (component token, outside the foundation scan)
    height: literal('4rem'),
    'large-height': literal('4.8rem'),
    'icon-offset': token('cdr-space-half-x'),
    'helper-margin-top': token('cdr-space-quarter-x'),
  },

  variants: {
    default: {
      identity: 'neutral',
      element: '',
      rest: {
        surface: 'natural-faint',
        text: 'neutral-bold',
        border: 'neutral',
        icon: 'neutral-prominent',
      },
      'focus-visible': {
        surface: { fullPath: 'selection-surface-neutral-subtle' },
        border: 'neutral-intense',
        icon: 'neutral-intense',
      },
      disabled: { surface: 'neutral-faint', text: 'neutral-subtle', border: 'neutral-faint' },
    },
    secondary: {
      identity: 'neutral',
      rest: { surface: 'neutral-faint' },
      'focus-visible': { surface: 'neutral-trace' },
    },
    error: {
      identity: 'error',
      rest: {
        surface: { fullPath: 'feedback-surface-error-trace' },
        border: { fullPath: 'feedback-border-error' },
      },
    },
    placeholder: {
      identity: 'neutral',
      rest: { text: 'neutral' },
      disabled: { text: 'neutral-subtle' },
    },
    helper: {
      identity: 'neutral',
      rest: { text: 'neutral' },
    },
    label: {
      identity: 'neutral',
      rest: { border: 'neutral' },
    },
    control: {
      identity: 'neutral',
      rest: { surface: 'neutral-subtle', border: 'neutral', icon: 'neutral-prominent' },
      hover: { surface: 'neutral-subtle', border: 'neutral-bold', icon: 'neutral-intense' },
      'focus-visible': {
        surface: 'neutral-subtle',
        border: 'neutral-bold',
        icon: 'neutral-intense',
      },
      active: { surface: 'neutral-prominent', border: 'neutral', icon: 'neutral-subtle' },
    },
  },
};

export default contract;
