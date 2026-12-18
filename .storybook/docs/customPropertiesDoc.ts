// Shared doc chrome for the per-component "Custom properties" Storybook pages.
//
// One source for the page CSS, the reference-table renderer, and the
// per-component hook rows generated from styles/vars/Cdr*.hooks.scss
// (scripts/component-hook-docs.ts). The pages import from here instead of
// copy-pasting chrome, so they cannot drift apart.

import { componentHookDocs } from '../generated/component-hook-docs.generated';
import { isStateRow } from './customPropertyOptions';

// The CSS is a real stylesheet so Vite injects it into the preview iframe. A
// <style> element inside a Vue template string is stripped by the runtime
// compiler, which silently dropped the chrome before this module imported it.
import './customPropertiesDoc.css';

export interface VarRow {
  name: string;
  defaultValue: string;
  states?: string[];
  note?: string;
}

/**
 * Renders a reference table. With `showStates` off, the per-state rows are
 * omitted: a base property still lists its state suffixes in the States column,
 * but the table does not triple in length before the reader has asked for the
 * state-by-state detail.
 */
export function renderTable(headers: string[], rows: VarRow[], showStates = false): string {
  const visibleRows = showStates ? rows : rows.filter((row) => !isStateRow(row.name));
  const cell = (header: string, row: VarRow): string => {
    switch (header) {
      case 'Variable':
      case 'Custom property':
        return `<td class="mono">${row.name}</td>`;
      case 'Resolves to':
      case 'Default':
      case 'Default pattern':
        return `<td class="mono">${row.defaultValue}</td>`;
      case 'States':
      case 'Has state variants?':
      case 'State suffixes': {
        const states = row.states?.length
          ? row.states.map((state) => `<span class="state-pill">${state}</span>`).join('')
          : '<span class="hint">—</span>';
        return `<td>${states}</td>`;
      }
      case 'What it styles':
        return `<td>${row.note ?? ''}</td>`;
      default:
        return '<td></td>';
    }
  };
  const headerHtml = headers.map((header) => `<th class="mono">${header}</th>`).join('');
  const rowsHtml = visibleRows
    .map((row) => `<tr>${headers.map((header) => cell(header, row)).join('')}</tr>`)
    .join('');
  return `<table class="var-table"><thead><tr>${headerHtml}</tr></thead><tbody>${rowsHtml}</tbody></table>`;
}

export function hookTableRows(component: string): VarRow[] {
  return (componentHookDocs[component] ?? []).map((hook) => ({
    name: hook.name,
    defaultValue: hook.resolvesTo,
    states: hook.states,
    note: hook.doc,
  }));
}
