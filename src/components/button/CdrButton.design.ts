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
