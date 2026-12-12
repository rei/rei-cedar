import type { ComponentTokenContract } from '../../../build/component-tokens/types';
import { literal, token } from '../../../build/component-tokens/types';

/**
 * CdrAccordion color scopes correspond to its frame, interactive header,
 * and text-bearing content panel.
 *
 * Hooks are generated; the header/content transparent rest surfaces are
 * value-carrying `extras` so their documented hooks keep working.
 */
const contract: ComponentTokenContract = {
  component: 'cdr-accordion',
  prefix: '--cdr-accordion',
  interaction: 'control',
  hooks: true,

  defaults: {
    'container-position': literal('relative'),
    'container-list-style': literal('none'),
    'container-border-width': literal('1px'),
    'container-border-style': literal('solid'),
    'button-border': literal('none'),
    'button-cursor': literal('pointer'),
    'button-display': literal('flex'),
    'button-justify-content': literal('space-between'),
    'button-position': literal('relative'),
    'button-padding': token('cdr-space-inset-one-x'),
    'button-text-align': literal('left'),
    'button-width': literal('100%'),
    'label-margin-bottom': literal('0'),
    'header-margin': literal('0'),
    'header-padding': literal('0'),
    'header-font-weight': literal('unset'),
    'header-font-style': literal('unset'),
    'header-font-size': literal('unset'),
    'unwrapped-header-margin': token('cdr-space-one-x'),
    'icon-margin-left': token('cdr-space-one-x'),
    'icon-transition-duration': token('cdr-duration-3-x'),
    'icon-transition-timing': token('cdr-timing-function-ease-out'),
    'content-container-overflow': literal('hidden'),
    'content-container-transition-duration': token('cdr-duration-3-x'),
    'content-container-transition-property': literal('max-height'),
    'content-container-transition-timing': literal('cubic-bezier(0.15, 0, 0.15, 1)'),
    'content-padding-top': token('cdr-space-half-x'),
    'content-padding-inline': token('cdr-space-one-x'),
    'content-padding-bottom': token('cdr-space-one-x'),
    'content-fade-duration': token('cdr-duration-1-x'),
    'content-fade-timing': literal('linear'),
    'content-opacity': literal('0'),
    'compact-button-padding': token('cdr-space-inset-three-quarter-x'),
    'compact-content-padding-top': token('cdr-space-quarter-x'),
    'compact-content-padding-inline': token('cdr-space-three-quarter-x'),
    'compact-content-padding-bottom': token('cdr-space-three-quarter-x'),
    'border-aligned-margin-inline': token('cdr-space-inset-one-x'),
    'border-aligned-button-offset': token('cdr-space-one-x'),
    'compact-border-aligned-button-offset': token('cdr-space-three-quarter-x'),
  },

  variants: {
    frame: {
      identity: 'neutral',
      element: '',
      rest: { border: 'neutral-faint' },
    },
    header: {
      identity: 'neutral',
      element: 'label',
      // Figma v9 accordion.label.surface is #FFFFFF (Primary/surface). Ruled transparent
      // (mhewson, 2026-12-09): the border-aligned button bleeds past the inset content,
      // so an opaque rest surface renders mismatched widths on non-white pages.
      rest: { text: 'neutral-prominent', icon: 'neutral-prominent' },
      hover: {
        // Figma v9: accordion.label.surface-hover (renamed surface-active) = neutral-subtle
        surface: 'neutral-subtle',
        text: 'neutral-prominent',
        icon: 'neutral-prominent',
      },
      'focus-visible': {
        // No Figma v9 token; use same as hover per design direction
        surface: 'neutral-subtle',
        text: 'neutral-prominent',
        icon: 'neutral-prominent',
      },
      active: {
        // No Figma v9 token; use same as hover per design direction
        surface: 'neutral-subtle',
        text: 'neutral-prominent',
        icon: 'neutral-prominent',
      },
      extras: { surface: literal('transparent') },
    },
    content: {
      identity: 'neutral',
      // Figma v9 accordion.content.surface is #FFFFFF; ruled transparent with the label surface.
      rest: { text: 'neutral-prominent' },
      extras: { surface: literal('transparent') },
    },
  },
};

export default contract;
