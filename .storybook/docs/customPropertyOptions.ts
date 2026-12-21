// Shared mechanics for the per-component "Custom properties" Storybook pages and
// the Design panel.
//
// The pages and the panel must offer the same rows and the same semantic-family
// options, so every one of those rules lives here instead of being re-implemented
// in the reference tables and again in the manager panel.

import actionColorCss from '@rei/cdr-tokens/css/color-action?raw';
import borderColorCss from '@rei/cdr-tokens/css/color-border?raw';
import controlColorCss from '@rei/cdr-tokens/css/color-control?raw';
import universalColorCss from '@rei/cdr-tokens/css/color-universal?raw';

/**
 * Every `--cdr-*` custom property published by the token package. The flat
 * `@rei/cdr-tokens/css` entry only contains `@import`s, so the foundation
 * files that carry the actual declarations are imported directly.
 */
const TOKEN_NAMES = new Set(
  `${actionColorCss}\n${borderColorCss}\n${controlColorCss}\n${universalColorCss}`.match(
    /--cdr-[a-z0-9-]+/g,
  ) ?? [],
);

/** Token groups whose members are valid substitutes for one another. */
const SEMANTIC_GROUPS = new Set([
  'action',
  'border',
  'color',
  'control',
  'feedback',
  'graphic',
  'selection',
  'surface',
  'text',
  'universal',
]);

export interface CustomPropertyRow {
  name: string;
  defaultValue?: string;
  note?: string;
  options?: string[];
}

/**
 * The token family a property resolves into, e.g. `--cdr-action-surface-brand`
 * becomes `--cdr-action-surface-`. Swapping within that family keeps the
 * override semantically valid (an action surface for an action surface).
 * Universal surfaces swap across the whole `--cdr-surface-` set, so a card or
 * page surface can be explored across every surface color.
 */
function familyPrefix(value?: string): string | null {
  const match = value?.match(/^var\((--cdr-[a-z0-9-]+)\)$/);
  if (!match) return null;
  const segments = match[1].replace(/^--/, '').split('-');
  if (segments.length < 4 || !SEMANTIC_GROUPS.has(segments[1])) return null;
  return `--${segments.slice(0, segments[1] === 'surface' ? 2 : 3).join('-')}-`;
}

/**
 * The values a property may be set to. An explicit `options` list wins; otherwise
 * the options are the other members of the property's semantic token family, so
 * an action surface property offers the action surface set, an action text
 * property offers the action text set, and never a raw hex or an unrelated role.
 */
export function optionsFor(row: CustomPropertyRow): string[] {
  if (row.options?.length) return row.options;

  const prefix = familyPrefix(row.defaultValue);
  if (!prefix) return [];

  return [...TOKEN_NAMES]
    .filter((token) => token.startsWith(prefix) && `var(${token})` !== row.defaultValue)
    .sort()
    .map((token) => `var(${token})`);
}

export function isStateRow(name: string): boolean {
  return /-(hover|focus|active|disabled)$/.test(name) || name.endsWith('-active-inset');
}
