// Input custom-property data shared by the Custom properties page and the
// Design panel, so the two cannot drift.
//
// The color properties come from the generated hook rows
// (styles/vars/CdrInput.hooks.scss). The shape rows below are the only
// hand-authored entries: they are contract defaults, not published hooks.
//
// This module is package source, so it cannot import Storybook tooling (see
// CdrButton.design.ts); the row type is declared here and consumed structurally.

export interface CdrDesignRow {
  name: string;
  defaultValue?: string;
  note?: string;
  options?: string[];
}

export const inputLayoutRows: CdrDesignRow[] = [
  {
    name: '--cdr-input-radius',
    defaultValue: 'var(--cdr-radius-softer)',
    note: 'Corner radius of the field.',
    options: [
      'var(--cdr-radius-sharp)',
      'var(--cdr-radius-softest)',
      'var(--cdr-radius-softer)',
      'var(--cdr-radius-soft)',
    ],
  },
  {
    name: '--cdr-input-height',
    defaultValue: '4rem',
    note: 'Height of a single-line field at the default size.',
    options: ['3.2rem', '4rem', '4.8rem'],
  },
  {
    name: '--cdr-input-large-height',
    defaultValue: '4.8rem',
    note: 'Height of a single-line field at the large size.',
    options: ['4rem', '4.8rem', '5.6rem'],
  },
];
