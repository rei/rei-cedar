// Button custom-property data shared by the Custom properties page and the
// Design panel, so the two cannot drift.
//
// The color properties come from the generated hook rows
// (styles/vars/CdrButton.hooks.scss). The layout/typography rows below are the
// only hand-authored entries: they are contract defaults, not published hooks.
//
// This module is package source, so it cannot import Storybook tooling: a
// single src -> .storybook import pulls the tooling into the build's TypeScript
// program, which moves vite-plugin-dts' entryRoot from `src` to the workspace
// root and silently redirects every emitted declaration to `dist/src/**`.
// The row type is therefore declared here and consumed structurally by
// .storybook/docs/customPropertyOptions.ts.

export interface CdrDesignRow {
  name: string;
  defaultValue?: string;
  note?: string;
  options?: string[];
}

export const buttonLayoutRows: CdrDesignRow[] = [
  {
    name: '--cdr-button-radius',
    defaultValue: 'var(--cdr-radius-softer)',
    note: 'Resting border radius.',
    options: [
      'var(--cdr-radius-sharp)',
      'var(--cdr-radius-softest)',
      'var(--cdr-radius-softer)',
      'var(--cdr-radius-soft)',
      'var(--cdr-radius-round)',
    ],
  },
  {
    name: '--cdr-button-padding',
    defaultValue: 'var(--cdr-space-inset-one-x-squish)',
    note: 'Resting padding.',
    options: [
      'var(--cdr-space-inset-half-x)',
      'var(--cdr-space-inset-three-quarter-x-squish)',
      'var(--cdr-space-inset-one-x-squish)',
      'var(--cdr-space-inset-one-and-a-half-x-squish)',
      'var(--cdr-space-inset-two-x-squish)',
    ],
  },
  {
    name: '--cdr-button-font-size',
    defaultValue: '1.6rem',
    options: ['1.4rem', '1.6rem'],
  },
  {
    name: '--cdr-button-font-weight',
    defaultValue: '500',
    options: ['400', '500', '600', '700'],
  },
  {
    name: '--cdr-button-letter-spacing',
    defaultValue: '-0.008rem',
    options: ['normal', '-0.008rem', '0.02em', '0.04em'],
  },
  {
    name: '--cdr-button-icon-size',
    defaultValue: 'var(--cdr-icon-size)',
    options: ['var(--cdr-icon-size-sm)', 'var(--cdr-icon-size)', 'var(--cdr-icon-size-lg)'],
  },
  {
    name: '--cdr-button-icon-gap',
    defaultValue: 'var(--cdr-space-quarter-x)',
    note: 'Space between an icon and the label.',
    options: [
      'var(--cdr-space-eighth-x)',
      'var(--cdr-space-quarter-x)',
      'var(--cdr-space-half-x)',
      'var(--cdr-space-three-quarter-x)',
      'var(--cdr-space-one-x)',
    ],
  },
  {
    name: '--cdr-button-icon-only-radius',
    defaultValue: 'var(--cdr-radius-soft)',
    note: 'Border radius for icon-only buttons.',
    options: [
      'var(--cdr-radius-sharp)',
      'var(--cdr-radius-softest)',
      'var(--cdr-radius-softer)',
      'var(--cdr-radius-soft)',
      'var(--cdr-radius-round)',
    ],
  },
  {
    name: '--cdr-button-icon-only-padding',
    defaultValue: 'var(--cdr-space-inset-half-x)',
    note: 'Padding for icon-only buttons.',
    options: [
      'var(--cdr-space-inset-quarter-x)',
      'var(--cdr-space-inset-half-x)',
      'var(--cdr-space-inset-three-quarter-x)',
      'var(--cdr-space-inset-one-x)',
    ],
  },
];

/**
 * Cedar fallback each color variant supplies for the root names. The public API
 * is one name per role per state, so a variant story passes its map as the
 * Design panel `defaults` — the panel's selects then start on the story's own
 * token mapping instead of the primary fallbacks. These mirror the generated
 * `CdrButton.maps.scss` values; regenerate with the maps when a contract value
 * changes.
 */
export const buttonVariantDefaults: Record<string, Record<string, string>> = {
  secondary: {
    '--cdr-button-surface': 'var(--cdr-action-surface-neutral-faint)',
    '--cdr-button-text': 'var(--cdr-action-text-neutral-bold)',
    '--cdr-button-border': 'var(--cdr-action-border-neutral)',
    '--cdr-button-icon': 'var(--cdr-action-icon-neutral)',
    '--cdr-button-surface-hover': 'var(--cdr-action-surface-neutral-subtle)',
    '--cdr-button-text-hover': 'var(--cdr-action-text-neutral-bold)',
    '--cdr-button-border-hover': 'var(--cdr-action-border-neutral-bold)',
    '--cdr-button-icon-hover': 'var(--cdr-action-icon-neutral-bold)',
    '--cdr-button-surface-focus': 'var(--cdr-action-surface-neutral-subtle)',
    '--cdr-button-text-focus': 'var(--cdr-action-text-neutral-bold)',
    '--cdr-button-border-focus': 'var(--cdr-action-border-neutral-bold)',
    '--cdr-button-icon-focus': 'var(--cdr-action-icon-neutral-bold)',
    '--cdr-button-surface-active': 'var(--cdr-action-icon-neutral)',
    '--cdr-button-text-active': 'var(--cdr-action-text-neutral-faint)',
    '--cdr-button-border-active': 'var(--cdr-action-border-neutral)',
    '--cdr-button-icon-active': 'var(--cdr-action-icon-neutral-faint)',
    '--cdr-button-surface-disabled': 'var(--cdr-action-surface-neutral-trace)',
    '--cdr-button-text-disabled': 'var(--cdr-action-text-neutral-subtle)',
    '--cdr-button-border-disabled': 'var(--cdr-action-border-neutral-faint)',
    '--cdr-button-icon-disabled': 'var(--cdr-action-icon-neutral-subtle)',
  },
  dark: {
    '--cdr-button-surface': 'var(--cdr-action-surface-neutral-intense)',
    '--cdr-button-text': 'var(--cdr-action-text-neutral-faint)',
    '--cdr-button-border': 'var(--cdr-action-border-neutral-bold)',
    '--cdr-button-icon': 'var(--cdr-action-icon-neutral-faint)',
    '--cdr-button-surface-hover': 'var(--cdr-action-surface-neutral)',
    '--cdr-button-text-hover': 'var(--cdr-action-text-neutral-bold)',
    '--cdr-button-border-hover': 'var(--cdr-action-border-neutral-bold)',
    '--cdr-button-icon-hover': 'var(--cdr-action-icon-neutral-bold)',
    '--cdr-button-surface-focus': 'var(--cdr-action-surface-neutral)',
    '--cdr-button-text-focus': 'var(--cdr-action-text-neutral-bold)',
    '--cdr-button-border-focus': 'var(--cdr-action-border-neutral-bold)',
    '--cdr-button-icon-focus': 'var(--cdr-action-icon-neutral-bold)',
    '--cdr-button-surface-active': 'var(--cdr-action-surface-neutral-intense)',
    '--cdr-button-text-active': 'var(--cdr-action-text-neutral-faint)',
    '--cdr-button-border-active': 'var(--cdr-action-border-neutral-bold)',
    '--cdr-button-icon-active': 'var(--cdr-action-icon-neutral-faint)',
    '--cdr-button-surface-disabled': 'var(--cdr-action-surface-neutral-prominent)',
    '--cdr-button-text-disabled': 'var(--cdr-action-text-neutral-trace)',
    '--cdr-button-border-disabled': 'var(--cdr-action-border-neutral-faint)',
    '--cdr-button-icon-disabled': 'var(--cdr-action-icon-neutral-trace)',
  },
  sale: {
    '--cdr-button-surface': 'var(--cdr-action-surface-sale)',
    '--cdr-button-text': 'var(--cdr-action-text-neutral-trace)',
    '--cdr-button-border': 'var(--cdr-action-border-sale)',
    '--cdr-button-icon': 'var(--cdr-action-icon-neutral-trace)',
    '--cdr-button-surface-hover': 'var(--cdr-action-surface-sale-faint)',
    '--cdr-button-text-hover': 'var(--cdr-action-text-sale)',
    '--cdr-button-border-hover': 'var(--cdr-action-border-sale)',
    '--cdr-button-icon-hover': 'var(--cdr-action-icon-sale)',
    '--cdr-button-surface-focus': 'var(--cdr-action-surface-sale-faint)',
    '--cdr-button-text-focus': 'var(--cdr-action-text-sale)',
    '--cdr-button-border-focus': 'var(--cdr-action-border-sale)',
    '--cdr-button-icon-focus': 'var(--cdr-action-icon-sale)',
    '--cdr-button-surface-active': 'var(--cdr-action-surface-sale)',
    '--cdr-button-text-active': 'var(--cdr-action-text-neutral-trace)',
    '--cdr-button-border-active': 'var(--cdr-action-border-sale)',
    '--cdr-button-icon-active': 'var(--cdr-action-icon-neutral-trace)',
    '--cdr-button-surface-disabled': 'var(--cdr-action-surface-neutral-prominent)',
    '--cdr-button-text-disabled': 'var(--cdr-action-text-neutral-trace)',
    '--cdr-button-border-disabled': 'var(--cdr-action-border-neutral-faint)',
    '--cdr-button-icon-disabled': 'var(--cdr-action-icon-neutral-trace)',
  },
  link: {
    '--cdr-button-text': 'var(--cdr-action-text-trigger)',
    '--cdr-button-icon': 'var(--cdr-action-text-trigger)',
    '--cdr-button-text-hover': 'var(--cdr-action-text-trigger)',
    '--cdr-button-text-focus': 'var(--cdr-action-text-trigger-bold)',
    '--cdr-button-text-active': 'var(--cdr-action-text-trigger-bold)',
    '--cdr-button-text-disabled': 'var(--cdr-action-text-neutral-subtle)',
    '--cdr-button-icon-disabled': 'var(--cdr-action-icon-neutral-subtle)',
  },
};
