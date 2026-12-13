// Data builder for the Design panel.
//
// Storybook 10 only mounts the addons panel for `viewMode === 'story'`, so the
// docs page cannot expose custom properties beside Controls. Each component's
// stories can instead declare `parameters.design`, built here from the same
// generated rows the Custom properties page uses.
//
// The panel deliberately has no concept of variants: it lists the component's
// flat public CSS API, one row per property, exactly as the Reference table
// documents them. A story can pass `defaults` when a variant re-declares a
// property with a different value, so the panel's starting values always match
// the story being viewed.
//
// The result must be serialisable: the manager panel receives it over the
// postMessage boundary, so options are precomputed rather than discovered on
// the other side.

import { hookTableRows } from './customPropertiesDoc';
import { isStateRow, optionsFor, type CustomPropertyRow } from './customPropertyOptions';

export interface DesignRow {
  name: string;
  defaultValue?: string;
  note?: string;
  options: string[];
  state: boolean;
}

export interface DesignParameter {
  /** Human label for the component, shown in the panel. */
  label: string;
  /**
   * Selector the overrides target in the preview iframe. Component classes are
   * CSS-module hashed (`cdr-button_0-0-0`), so this is usually an attribute
   * prefix selector such as `[class^="cdr-button_"], [class*=" cdr-button_"]`.
   */
  selector: string;
  rows: DesignRow[];
}

export interface DesignParameterOptions {
  label: string;
  selector: string;
  /** Hand-authored layout/typography rows that are not published properties. */
  extraRows?: CustomPropertyRow[];
  /**
   * Values a variant re-declares on the same property names, keyed by property;
   * they replace the row's default so the panel starts aligned to the story.
   */
  defaults?: Record<string, string>;
}

/**
 * Puts the effective default first and keeps every option unique, so the
 * panel's selects can always show the starting value as a chosen option.
 */
function optionsWithDefault(options: string[], defaultValue?: string): string[] {
  if (!defaultValue || options.includes(defaultValue)) return options;
  return [defaultValue, ...options];
}

export function designParameters(
  component: string,
  { label, selector, extraRows = [], defaults = {} }: DesignParameterOptions,
): DesignParameter {
  // Layout rows first: they are the values most surfaces actually override,
  // so they lead the flat list rather than sitting under 100+ color rows.
  const rows: DesignRow[] = [...extraRows, ...hookTableRows(component)].map((row) => {
    const defaultValue = defaults[row.name] ?? row.defaultValue;
    return {
      name: row.name,
      defaultValue,
      note: row.note,
      options: optionsWithDefault(optionsFor(row), defaultValue),
      state: isStateRow(row.name),
    };
  });

  return { label, selector, rows };
}
