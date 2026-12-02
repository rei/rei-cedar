// Shared doc chrome for the per-component "Custom properties" Storybook pages.
//
// One source for the page CSS, the reference-table renderer, and the
// per-component hook rows generated from styles/vars/Cdr*.hooks.scss
// (scripts/component-hook-docs.ts). The pages import from here instead of
// copy-pasting chrome, so they cannot drift apart.

import { componentHookDocs } from '../generated/component-hook-docs.generated';

export const docStyles = `
  <style>
    .var-api-page { max-width: 920px; font-family: inherit; }
    .var-api-page h2 { font-size: 20px; margin: 32px 0 12px; }
    .var-api-page h2:first-child { margin-top: 0; }
    .var-api-page p { font-size: 14px; line-height: 1.6; color: #4b4a48; margin: 0 0 12px; }
    .var-api-page ul { font-size: 14px; line-height: 1.6; color: #4b4a48; margin: 0 0 12px; padding-left: 22px; }
    .var-api-page code { font-family: Menlo, Consolas, monospace; font-size: 12.5px; background: #f1f0ed; padding: 1px 5px; border-radius: 3px; overflow-wrap: anywhere; }
    .cascade-list { font-family: Menlo, Consolas, monospace; font-size: 12.5px; background: #1b1a19; color: #f1f0ed; padding: 16px 20px; border-radius: 8px; line-height: 1.9; margin: 0 0 16px; }
    .cascade-list .step-num { color: #9fd4a3; margin-right: 8px; }
    .var-table { width: 100%; border-collapse: collapse; margin: 0 0 24px; font-size: 13px; }
    .var-table th { text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; color: #736e65; border-bottom: 2px solid #e5e2dc; padding: 6px 10px 8px 0; }
    .var-table td { padding: 7px 10px 7px 0; border-bottom: 1px solid #ece9e3; vertical-align: top; }
    .var-table tr:last-child td { border-bottom: none; }
    .var-table td.mono, .var-table th.mono { font-family: Menlo, Consolas, monospace; font-size: 12px; }
    .state-pill { display: inline-block; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; padding: 2px 6px; border-radius: 4px; background: #ddeafb; color: #1b437e; margin: 0 4px 4px 0; }
    .playground { display: flex; gap: 32px; flex-wrap: wrap; align-items: flex-start; margin-bottom: 8px; }
    .playground-stage { flex: 0 0 auto; display: flex; align-items: center; justify-content: center; min-width: 260px; min-height: 120px; padding: 24px; border-radius: 8px; background: repeating-conic-gradient(#f1f0ed 0% 25%, #fff 0% 50%) 50% / 16px 16px; }
    .playground-stage > * { flex: 1 1 auto; min-width: 200px; }
    .playground-controls { flex: 1 1 260px; display: flex; flex-direction: column; gap: 12px; min-width: 240px; }
    .playground-controls label { font-size: 12px; font-weight: 600; color: #4b4a48; display: flex; flex-direction: column; gap: 4px; }
    .playground-controls input[type='text'], .playground-controls select { font-size: 13px; padding: 6px 8px; border: 1px solid #d7d4ce; border-radius: 4px; font-family: Menlo, Consolas, monospace; }
    .playground-controls .hint { font-weight: 400; font-size: 11px; color: #736e65; }
    .state-toggle { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: #4b4a48; margin: 0 0 12px; }
  </style>
`;

export interface VarRow {
  name: string;
  defaultValue: string;
  states?: string[];
  note?: string;
}

export const stateToggle = `
        <label class="state-toggle">
          <input type="checkbox" v-model="showStates" /> Show state variables
        </label>`;

export function renderTable(headers: string[], rows: VarRow[], showStates = true): string {
  const cols = showStates ? headers : headers.filter((header) => header !== 'States');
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
  const headerHtml = cols.map((header) => `<th class="mono">${header}</th>`).join('');
  const rowsHtml = rows
    .map((row) => `<tr>${cols.map((header) => cell(header, row)).join('')}</tr>`)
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
