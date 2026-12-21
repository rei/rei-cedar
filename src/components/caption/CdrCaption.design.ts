// Caption custom-property data shared by the Custom properties page and the
// Design panel, so the two cannot drift.
//
// The two color properties come from the generated hook rows
// (styles/vars/CdrCaption.hooks.scss). The layout/typography rows below are the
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

const spaceOptions = [
  'var(--cdr-space-quarter-x)',
  'var(--cdr-space-half-x)',
  'var(--cdr-space-three-quarter-x)',
  'var(--cdr-space-one-x)',
];

export const captionLayoutRows: CdrDesignRow[] = [
  {
    name: '--cdr-caption-max-width',
    defaultValue: '530px',
    note: 'Maximum width of the caption.',
    options: ['320px', '530px', '640px', 'none'],
  },
  {
    name: '--cdr-caption-padding-block',
    defaultValue: 'var(--cdr-space-half-x)',
    note: 'Vertical padding around the caption.',
    options: spaceOptions,
  },
  {
    name: '--cdr-caption-summary-font-size',
    defaultValue: '1.4rem',
    options: ['1.2rem', '1.4rem', '1.6rem'],
  },
  {
    name: '--cdr-caption-summary-line-height',
    defaultValue: '2.2rem',
    options: ['1.8rem', '2.2rem', '2.4rem'],
  },
  {
    name: '--cdr-caption-summary-font-weight',
    defaultValue: '400',
    options: ['400', '500', '600'],
  },
  {
    name: '--cdr-caption-summary-letter-spacing',
    defaultValue: '0.08px',
    options: ['normal', '0.08px', '0.16px', '0.02em'],
  },
  {
    name: '--cdr-caption-summary-cite-margin-top',
    defaultValue: 'var(--cdr-space-half-x)',
    note: 'Space between the summary and the credit line.',
    options: spaceOptions,
  },
  {
    name: '--cdr-caption-cite-font-size',
    defaultValue: '1.2rem',
    options: ['1.2rem', '1.4rem'],
  },
  {
    name: '--cdr-caption-cite-line-height',
    defaultValue: '1.8rem',
    options: ['1.6rem', '1.8rem', '2.2rem'],
  },
  {
    name: '--cdr-caption-cite-font-weight',
    defaultValue: '400',
    options: ['400', '500', '600'],
  },
  {
    name: '--cdr-caption-cite-letter-spacing',
    defaultValue: '0.16px',
    options: ['normal', '0.16px', '0.02em'],
  },
  {
    name: '--cdr-caption-cite-font-style',
    defaultValue: 'normal',
    options: ['normal', 'italic'],
  },
];
