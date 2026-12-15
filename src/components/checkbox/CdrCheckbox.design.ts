// Checkbox custom-property data shared by the Custom properties page and the
// Design panel, so the two cannot drift.
//
// The color properties come from the generated hook rows
// (styles/vars/CdrCheckbox.hooks.scss). The layout rows below are the only
// hand-authored entries: they are contract defaults, not published hooks.
//
// This module is package source, so it cannot import Storybook tooling (see
// CdrButton.design.ts); the row type is declared here and consumed
// structurally by .storybook/docs/customPropertyOptions.ts.

export interface CdrDesignRow {
  name: string;
  defaultValue: string;
  note?: string;
  options?: string[];
}

export const checkboxLayoutRows: CdrDesignRow[] = [
  {
    name: '--cdr-checkbox-figure-radius',
    defaultValue: 'var(--cdr-radius-softer)',
    note: 'Border radius of the checkbox figure and its indeterminate mark.',
    options: [
      'var(--cdr-radius-sharp)',
      'var(--cdr-radius-softest)',
      'var(--cdr-radius-softer)',
      'var(--cdr-radius-soft)',
      'var(--cdr-radius-round)',
    ],
  },
  {
    name: '--cdr-checkbox-svg-width',
    defaultValue: '1.6rem',
    note: 'Width of the check mark. Defaults to the figure size (1.6rem small and medium, 2rem large); the mark stays centered.',
    options: ['1.2rem', '1.4rem', '1.6rem', '1.8rem'],
  },
  {
    name: '--cdr-checkbox-svg-height',
    defaultValue: '1.6rem',
    note: 'Height of the check mark. Defaults to the figure size (1.6rem small and medium, 2rem large); the mark stays centered.',
    options: ['1.2rem', '1.4rem', '1.6rem', '1.8rem'],
  },
  {
    name: '--cdr-checkbox-indeterminate-width',
    defaultValue: '8px',
    note: 'Width of the indeterminate mark.',
    options: ['6px', '8px', '10px', '12px'],
  },
  {
    name: '--cdr-checkbox-indeterminate-height',
    defaultValue: '2px',
    note: 'Height of the indeterminate mark.',
    options: ['2px', '3px', '4px'],
  },
];
