import type { ComponentTokenContract } from '../../../build/component-tokens/types';
import { token } from '../../../build/component-tokens/types';

/**
 * CdrCard Token Contract (Action link, Universal surface and text)
 *
 * The card link is the primary interactive part, so it uses Action tokens. The
 * surface and base text are static content, so they use Universal tokens via
 * fullPath. Hooks are generated; the `--cdr-card-*` custom properties
 * replace the legacy `--cdr-card-*` color overrides.
 */
const contract: ComponentTokenContract = {
  component: 'cdr-card',
  prefix: '--cdr-card',
  interaction: 'action',
  hooks: true,
  defaultVariant: 'base',

  defaults: {
    'border-radius': token('cdr-radius-softer'),
    'box-shadow': token('cdr-prominence-raised'),
    'box-shadow-hover': token('cdr-prominence-floating'),
  },

  variants: {
    base: {
      identity: 'neutral',
      element: '',
      rest: {
        // Figma v9: card.surface = #FFFFFF (Primary/surface) -> neutral-trace
        surface: 'neutral-trace',
        text: { fullPath: 'text-neutral-prominent' },
      },
    },
    link: {
      identity: 'neutral',
      element: 'link',
      rest: { text: 'neutral-bold' },
      hover: { text: 'trigger' },
    },
  },
};

export default contract;
