// Banner custom-property data shared by the Custom properties page and the
// Design panel, so the two cannot drift.
//
// The color properties come from the generated hook rows
// (styles/vars/CdrBanner.hooks.scss). The layout rows below are the only
// hand-authored entries: they mirror the contract defaults in
// CdrBanner.tokens.ts, not published color hooks.
//
// This module is package source, so it cannot import Storybook tooling (see
// CdrButton.design.ts); the row type is declared here and consumed
// structurally by .storybook/docs/customPropertyOptions.ts.

export interface CdrDesignRow {
  name: string;
  defaultValue?: string;
  note?: string;
  options?: string[];
}

export const bannerStatusTypes = ['info', 'success', 'warning', 'error'] as const;
export type BannerStatusType = (typeof bannerStatusTypes)[number];

const spaceOptions = [
  'var(--cdr-space-eighth-x)',
  'var(--cdr-space-quarter-x)',
  'var(--cdr-space-half-x)',
  'var(--cdr-space-three-quarter-x)',
  'var(--cdr-space-one-x)',
];

const iconSizeOptions = ['1.6rem', '2rem', '2.4rem', '3.2rem'];

export const bannerLayoutRows: CdrDesignRow[] = [
  {
    name: '--cdr-banner-left-border-width',
    defaultValue: '0.4rem',
    options: ['0', '0.2rem', '0.4rem', '0.8rem'],
  },
  {
    name: '--cdr-banner-left-border-style',
    defaultValue: 'solid',
    options: ['solid', 'dashed', 'none'],
  },
  {
    name: '--cdr-banner-main-min-height',
    defaultValue: '3.2rem',
    options: ['3.2rem', '4rem', '4.8rem'],
  },
  {
    name: '--cdr-banner-message-padding',
    defaultValue: 'var(--cdr-space-half-x)',
    options: spaceOptions,
  },
  {
    name: '--cdr-banner-message-body-padding',
    defaultValue: 'var(--cdr-space-half-x)',
    options: spaceOptions,
  },
  { name: '--cdr-banner-icon-left-size', defaultValue: '2rem', options: iconSizeOptions },
  {
    name: '--cdr-banner-icon-left-margin',
    defaultValue: 'var(--cdr-space-quarter-x)',
    options: spaceOptions,
  },
  {
    name: '--cdr-banner-icon-left-stroke-width',
    defaultValue: '0.4rem',
    options: ['0', '0.2rem', '0.4rem'],
  },
  {
    name: '--cdr-banner-icon-left-paint-order',
    defaultValue: 'stroke fill',
    options: ['stroke fill', 'fill stroke'],
  },
  { name: '--cdr-banner-icon-right-size', defaultValue: '2rem', options: iconSizeOptions },
  {
    name: '--cdr-banner-info-action-max-height',
    defaultValue: '3.2rem',
    options: ['3.2rem', '4rem', '4.8rem'],
  },
  {
    name: '--cdr-banner-info-action-width',
    defaultValue: '4rem',
    options: ['3.2rem', '4rem', '4.8rem'],
  },
  { name: '--cdr-banner-info-action-icon-size', defaultValue: '2rem', options: iconSizeOptions },
  {
    name: '--cdr-banner-prominence',
    defaultValue: 'var(--cdr-prominence-raised)',
    options: [
      'var(--cdr-prominence-flat)',
      'var(--cdr-prominence-raised)',
      'var(--cdr-prominence-floating)',
    ],
  },
];

const roles = 'surface|border|icon|outline|text|icon-left-surface|icon-stroke';
const scopedRole = new RegExp(`^--cdr-banner-(${bannerStatusTypes.join('|')})-(${roles})$`);
const unscopedRole = new RegExp(`^--cdr-banner-(${roles})$`);

/**
 * Banner color hooks are scoped per status type. The panel for a status story
 * lists only the names that story's banner reads: its own scope plus the
 * shared parts. The default story lists the unscoped names; the all-types
 * story keeps every row.
 */
export const bannerRowFilter =
  (type?: BannerStatusType | 'default' | 'all') =>
  ({ name }: { name: string }): boolean => {
    if (type === 'all' || type === undefined) return true;
    const scope = scopedRole.exec(name)?.[1];
    if (scope) return scope === type;
    return type === 'default' || !unscopedRole.test(name);
  };
