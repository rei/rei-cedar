// Card custom-property data shared by the Custom properties page and the
// Design panel, so the two cannot drift.
//
// The color properties come from the generated hook rows
// (styles/vars/CdrCard.hooks.scss). The layout rows below are the only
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

const prominenceOptions = [
  'var(--cdr-prominence-flat)',
  'var(--cdr-prominence-raised)',
  'var(--cdr-prominence-floating)',
  'var(--cdr-prominence-lifted)',
  'var(--cdr-prominence-elevated)',
];

export const cardLayoutRows: CdrDesignRow[] = [
  {
    name: '--cdr-card-border-radius',
    defaultValue: 'var(--cdr-radius-softer)',
    note: 'Corner radius of the card.',
    options: [
      'var(--cdr-radius-sharp)',
      'var(--cdr-radius-softest)',
      'var(--cdr-radius-softer)',
      'var(--cdr-radius-soft)',
      'var(--cdr-radius-round)',
    ],
  },
  {
    name: '--cdr-card-box-shadow',
    defaultValue: 'var(--cdr-prominence-elevated)',
    note: 'Resting elevation.',
    options: prominenceOptions,
  },
  {
    name: '--cdr-card-box-shadow-hover',
    defaultValue: 'var(--cdr-prominence-floating)',
    note: 'Elevation on hover and active.',
    options: prominenceOptions,
  },
];
