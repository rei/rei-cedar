import type { ComponentTokenContract } from '../../../build/component-tokens/types';
import { literal } from '../../../build/component-tokens/types';

/**
 * CdrLink Token Contract (Action, cutover)
 *
 * CdrLink is wholly the 'action' interaction family: a text trigger that
 * navigates or activates. The retired `link` identity is `trigger`, so the
 * default scope carries the trigger text across its states:
 *   - rest          → trigger
 *   - hover         → trigger (the underline carries the change)
 *   - focus-visible → trigger
 *   - active        → trigger-faint
 *
 * There is no approved action-icon-trigger token, so the icon (the element's
 * `fill`, painting icons inside the link) reuses the approved trigger text
 * token via fullPath — declared explicitly, not mirrored.
 *
 * The `neutral` scope is the plain neutral link: neutral-bold at rest,
 * neutral-prominent on hover/focus and neutral when pressed. Both scopes use
 * neutral-subtle when a button-tag link is `disabled`.
 * The `standalone` and `inherit-color` modifiers stay structural (decoration
 * and inherited paint); they carry no palette entries.
 *
 * The layout values previously hardcoded in the vars mixin are captured in
 * `defaults`; the module emits them as `--cdr-link-<key>` on the root class.
 *
 * Cutover mode: no `legacy` section. `hooks: true` makes the generator wrap
 * every entry in its public `--cdr-link-*` override hook; the module iterates
 * the generated maps.
 *
 * To regenerate the SCSS maps from this contract:
 *   npx tsx build/generate-component-maps.ts
 */

const contract: ComponentTokenContract = {
  component: 'cdr-link',
  prefix: '--cdr-link',
  // Keep the link's historical custom hook namespace.
  hookPrefix: '--cdr-link',
  interaction: 'action',
  hooks: true,
  defaultVariant: 'default',

  // Base values captured from the existing stylesheet.
  defaults: {
    'font-family': literal('inherit'),
    'font-size': literal('inherit'),
    'line-height': literal('inherit'),
    'align-items': literal('center'),
    'background-color': literal('transparent'),
    border: literal('0'),
    cursor: literal('pointer'),
    display: literal('inline-flex'),
    margin: literal('0'),
    outline: literal('none'),
    padding: literal('0'),
    'vertical-align': literal('top'),
    'text-decoration': literal('underline'),
    'text-decoration-hover': literal('none'),
  },

  variants: {
    // Figma mapping exercise (CdrLink): hover and focus keep the resting blue
    // (the underline carries the change), pressed lightens to trigger-faint.
    // The icon fill follows the text in every state.
    default: {
      identity: 'trigger',
      rest: { text: 'trigger', icon: { fullPath: 'action-text-trigger' } },
      hover: { text: 'trigger', icon: { fullPath: 'action-text-trigger' } },
      'focus-visible': { text: 'trigger', icon: { fullPath: 'action-text-trigger' } },
      active: { text: 'trigger-faint', icon: { fullPath: 'action-text-trigger-faint' } },
      disabled: { text: 'neutral-subtle', icon: { fullPath: 'action-text-neutral-subtle' } },
    },

    // Neutral link: bold at rest, prominent on hover/focus, neutral when pressed.
    neutral: {
      identity: 'neutral',
      rest: { text: 'neutral-bold', icon: { fullPath: 'action-text-neutral-bold' } },
      hover: { text: 'neutral-prominent', icon: { fullPath: 'action-text-neutral-prominent' } },
      'focus-visible': {
        text: 'neutral-prominent',
        icon: { fullPath: 'action-text-neutral-prominent' },
      },
      active: { text: 'neutral', icon: { fullPath: 'action-text-neutral' } },
      disabled: { text: 'neutral-subtle', icon: { fullPath: 'action-text-neutral-subtle' } },
    },
  },
};

export default contract;
