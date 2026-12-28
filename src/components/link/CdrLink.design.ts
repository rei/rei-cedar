// Link custom-property data shared by the Custom properties page and the
// Design panel, so the two cannot drift.
//
// The color properties come from the generated hook rows
// (styles/vars/CdrLink.hooks.scss). The layout/affordance rows below are the
// only hand-authored entries: they are contract defaults, not published hooks.
//
// This module is package source, so it cannot import Storybook tooling (see
// CdrButton.design.ts); the row type is declared here and consumed structurally.

export interface CdrDesignRow {
  name: string;
  defaultValue?: string;
  note?: string;
  options?: string[];
}

export const linkLayoutRows: CdrDesignRow[] = [
  {
    name: '--cdr-link-text-decoration',
    defaultValue: 'underline',
    note: 'Resting text decoration.',
    options: ['none', 'underline'],
  },
  {
    name: '--cdr-link-text-decoration-hover',
    defaultValue: 'none',
    note: 'Text decoration on hover.',
    options: ['none', 'underline'],
  },
  {
    name: '--cdr-link-padding',
    defaultValue: '0',
    options: ['0', 'var(--cdr-space-quarter-x)', 'var(--cdr-space-half-x)'],
  },
  { name: '--cdr-link-margin', defaultValue: '0', options: ['0', 'var(--cdr-space-quarter-x)'] },
  {
    name: '--cdr-link-font-family',
    defaultValue: 'inherit',
    options: ['inherit', 'var(--cdr-font-family-sans)'],
  },
  {
    name: '--cdr-link-font-size',
    defaultValue: 'inherit',
    options: ['inherit', '1.4rem', '1.6rem'],
  },
  {
    name: '--cdr-link-line-height',
    defaultValue: 'inherit',
    options: ['inherit', '1.8rem', '2.4rem'],
  },
  { name: '--cdr-link-border', defaultValue: '0', options: ['0', '1px solid currentColor'] },
  {
    name: '--cdr-link-align-items',
    defaultValue: 'center',
    options: ['flex-start', 'center', 'flex-end', 'baseline'],
  },
  {
    name: '--cdr-link-background-color',
    defaultValue: 'transparent',
    options: ['transparent', 'var(--cdr-surface-neutral-faint)'],
  },
  {
    name: '--cdr-link-cursor',
    defaultValue: 'pointer',
    options: ['pointer', 'default', 'text'],
  },
  {
    name: '--cdr-link-display',
    defaultValue: 'inline-flex',
    options: ['inline-flex', 'inline', 'inline-block', 'flex'],
  },
  {
    name: '--cdr-link-outline',
    defaultValue: 'none',
    options: ['none', '2px solid var(--cdr-color-outline, Highlight)'],
  },
  {
    name: '--cdr-link-vertical-align',
    defaultValue: 'top',
    options: ['top', 'baseline', 'middle', 'bottom'],
  },
];

/** Standalone links invert the decoration: none at rest, underline on hover. */
export const linkStandaloneDefaults: Record<string, string> = {
  '--cdr-link-text-decoration': 'none',
  '--cdr-link-text-decoration-hover': 'underline',
};
