import type { ComponentTokenContract } from '../../../build/component-tokens/types';
import { literal, token } from '../../../build/component-tokens/types';

/**
 * CdrCheckbox Token Contract (Control, cutover)
 *
 * Checkboxes configure form input in place. Unchecked rest is rendered by
 * CdrLabelWrapper's figure base (unmigrated); `default.rest` documents that
 * effective inherited appearance so the contract shape stays honest. The
 * indeterminate figure reuses the checked-scope values. Checked gets a
 * dedicated disabled treatment (muted but visibly checked) rather than
 * collapsing into the unchecked-disabled look.
 *
 * Cutover mode: no `legacy` section. Hooks are generated; the
 * `--cdr-checkbox-*` custom properties replace the legacy
 * `--cdr-form-figure-checkbox-*` color overrides.
 *
 * Palette gap: no approved Control border matches the hover outline
 * (#2e2e2b); it maps to control-border-neutral-intense (#171613), which
 * renders visibly darker (dRGB 41). All other slots are within dRGB 11.
 *
 * To regenerate the SCSS maps from this contract:
 *   npx tsx build/generate-component-maps.ts
 */
const contract: ComponentTokenContract = {
  component: 'cdr-checkbox',
  prefix: '--cdr-checkbox',
  interaction: 'control',
  hooks: true,
  defaultVariant: 'default',

  defaults: {
    'figure-radius': token('cdr-radius-softer'),
    'svg-box-right': literal('2.8rem'),
    'svg-box-top': literal('2rem'),
    'svg-top': literal('-1.7rem'),
    'svg-left': literal('0.35rem'),
    'svg-width': literal('1.6rem'),
    'svg-height': literal('1.6rem'),
    'indeterminate-width': literal('8px'),
    'indeterminate-height': literal('2px'),
  },

  variants: {
    default: {
      identity: 'neutral',
      element: 'control',
      rest: { surface: 'natural-faint', border: 'neutral' },
      hover: { surface: 'neutral-subtle', border: 'neutral-intense' },
      'focus-visible': { surface: 'neutral-subtle', border: 'neutral-intense' },
      active: { surface: 'neutral-subtle', border: 'neutral-intense' },
      disabled: { surface: 'neutral-faint', border: 'neutral-faint' },
    },
    checked: {
      identity: 'neutral',
      element: 'control',
      stateModifier: 'checked',
      rest: { surface: 'neutral-bold', border: 'neutral', icon: 'neutral-faint' },
      hover: {
        surface: 'neutral-prominent',
        border: 'neutral-bold',
        icon: 'neutral-faint',
      },
      'focus-visible': {
        surface: 'neutral-prominent',
        border: 'neutral-bold',
        icon: 'neutral-faint',
      },
      active: {
        surface: 'neutral-prominent',
        border: 'neutral-bold',
        icon: 'neutral-bold',
      },
      disabled: {
        surface: 'neutral-prominent',
        border: 'neutral-faint',
        icon: 'neutral',
      },
    },
    label: {
      identity: 'neutral',
      element: 'label',
      rest: { text: 'neutral-prominent' },
      disabled: { text: 'neutral-subtle' },
    },
    container: {
      identity: 'neutral',
      element: 'container',
      rest: { surface: 'natural-faint' },
      hover: { surface: 'neutral-subtle' },
      'focus-visible': { surface: 'neutral-subtle', border: 'neutral-intense' },
      active: { surface: 'neutral' },
    },
  },
};

export default contract;
