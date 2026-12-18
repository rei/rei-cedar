// Chip custom-property data shared by the Custom properties page and the
// Design panel, so the two cannot drift.
//
// The color properties come from the generated hook rows
// (styles/vars/CdrChip.hooks.scss). The typography rows below are the only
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

export const chipLayoutRows: CdrDesignRow[] = [
  {
    name: '--cdr-chip-border-radius',
    defaultValue: '30px',
    note: 'Border radius of the chip.',
    options: ['4px', '8px', '16px', '30px'],
  },
  {
    name: '--cdr-chip-font-size',
    defaultValue: '14px',
    options: ['12px', '14px', '16px'],
  },
  {
    name: '--cdr-chip-font-weight',
    defaultValue: '400',
    note: 'A selected chip renders at 500.',
    options: ['400', '500', '600'],
  },
  {
    name: '--cdr-chip-letter-spacing',
    defaultValue: '-0.08px',
    options: ['normal', '-0.08px', '0.02em'],
  },
  {
    name: '--cdr-chip-line-height',
    defaultValue: '15px',
    options: ['15px', '18px', '22px'],
  },
];
