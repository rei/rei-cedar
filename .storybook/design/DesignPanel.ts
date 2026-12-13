// Design panel — exposes a component's documented CSS custom properties beside
// Controls.
//
// Controls edits Vue props; the custom properties that actually drive Cedar's
// colors, spacing, and type live outside the props table. Storybook 10 does not
// mount the addons panel on Docs pages, so this panel is the only way to reach
// those properties from the story a developer is already looking at.
//
// The rows are rendered by the same ArgsTable the Controls tab uses
// (`compact`, `inAddonPanel`), so the two panels look and behave identically;
// ArgsTable even supplies the reset button. The list is flat — every public
// custom property of the component, one row each — because that flat CSS API
// is what consumers override. A variant story declares `parameters.design`
// with `defaults` for any property the variant re-declares, so the selects
// start on the story's own values.
//
// A component opts in by declaring `parameters.design` (see
// `.storybook/docs/designParameters.ts`). The panel then injects the current
// values into the preview as an element-level rule (see designPreview.ts).

import React from 'react';
import { CURRENT_STORY_WAS_SET, STORY_PREPARED } from 'storybook/internal/core-events';
import { addons, types, useParameter, useStorybookState } from 'storybook/manager-api';
// `PureArgsTable` is the context-free ArgsTable implementation the built-in
// Controls panel renders; it is not part of the public blocks API surface, but
// it is the only way to make this panel byte-identical to Controls.
import { PureArgsTable as ArgsTable } from '@storybook/addon-docs/blocks';
import { Button } from 'storybook/internal/components';
import { useTheme } from 'storybook/theming';
import type { DesignParameter, DesignRow } from '../docs/designParameters';

const ADDON_ID = 'cedar/design';
export const PANEL_ID = `${ADDON_ID}/panel`;
export const DESIGN_EVENT = 'cedar/design/set';

const e = React.createElement;

/**
 * Values survive switching panel tabs (the panel unmounts when another tab is
 * selected) but not a story change, which starts from the shipped values.
 */
const valuesByStory = new Map<string, Record<string, string>>();

function styleSnippet(values: Record<string, string>): string {
  const entries = Object.entries(values);
  if (!entries.length) return '';
  return `style="${entries.map(([name, value]) => `${name}: ${value};`).join(' ')}"`;
}

/** ArgsTable row (argType shape) for one custom property. */
function argRow(row: DesignRow): Record<string, unknown> {
  return {
    name: row.name,
    description: row.note,
    // OptionsControl reads `argType.options`, per the CSF argType contract;
    // `control.options` alone is ignored.
    options: row.options.length ? row.options : undefined,
    control: row.options.length ? { type: 'select' } : { type: 'text' },
    table: row.defaultValue ? { defaultValue: { summary: row.defaultValue } } : {},
  };
}

function DesignPanel() {
  const theme = useTheme();
  const design = useParameter<DesignParameter | undefined>('design');
  const { storyId } = useStorybookState();
  const storyKey = storyId ?? '';

  // Overrides only; a row without an entry starts on its default.
  const [values, setValues] = React.useState<Record<string, string>>(
    () => valuesByStory.get(storyKey) ?? {},
  );

  React.useEffect(() => {
    setValues(valuesByStory.get(storyKey) ?? {});
  }, [storyKey]);

  // Push the current overrides into the preview; an empty object clears them.
  React.useEffect(() => {
    if (!design?.selector) return;
    addons.getChannel().emit(DESIGN_EVENT, {
      selector: design.selector,
      values,
    });
  }, [design?.selector, values, storyKey]);

  if (!design) return null;

  // Every select starts on the story's own value, so the panel reads as "the
  // CSS as shipped", and a change is unambiguously an override.
  const defaults: Record<string, string> = {};
  const rows: Record<string, Record<string, unknown>> = {};
  for (const row of design.rows) {
    if (row.defaultValue) defaults[row.name] = row.defaultValue;
    rows[row.name] = argRow(row);
  }
  const args = { ...defaults, ...values };

  const updateArgs = React.useCallback(
    (delta: Record<string, unknown>) => {
      setValues((current) => {
        const next = { ...current };
        for (const [name, raw] of Object.entries(delta)) {
          const value = raw == null ? '' : String(raw);
          if (value && value !== defaults[name]) next[name] = value;
          else delete next[name];
        }
        if (Object.keys(next).length) valuesByStory.set(storyKey, next);
        else valuesByStory.delete(storyKey);
        return next;
      });
    },
    // `defaults` is rebuilt per render from the same design object; storyKey
    // is the only input that changes behavior.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [storyKey],
  );

  const resetArgs = React.useCallback(
    (argNames?: string[]) => {
      setValues((current) => {
        const next = { ...current };
        for (const name of argNames ?? Object.keys(next)) delete next[name];
        if (Object.keys(next).length) valuesByStory.set(storyKey, next);
        else valuesByStory.delete(storyKey);
        return next;
      });
    },
    [storyKey],
  );

  const applied = Object.entries(values);

  return e(
    'div',
    {
      style: {
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: theme.background.content,
      },
    },
    e(
      'div',
      {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 10px 0 20px',
          fontFamily: theme.fontBase,
          fontSize: theme.typography.size.s1,
          color: theme.color.defaultText,
        },
      },
      e('span', { style: { fontWeight: theme.typography.weight.bold } }, design.label),
      e(
        'span',
        { style: { color: theme.color.mediumdark } },
        applied.length
          ? `${applied.length} custom propert${applied.length === 1 ? 'y' : 'ies'} overridden`
          : 'flat CSS API — pick a value to override it in the preview',
      ),
      e('span', { style: { flex: 1 } }),
      applied.length
        ? e(
            Button,
            {
              key: 'copy',
              variant: 'ghost',
              padding: 'small',
              onClick: () => {
                navigator.clipboard?.writeText(styleSnippet(values)).catch(() => {
                  // Clipboard access can be denied; the snippet is still in the panel.
                });
              },
            },
            'Copy style',
          )
        : null,
    ),
    e(
      'div',
      { style: { flex: 1, minHeight: 0, overflow: 'auto', paddingBottom: 10 } },
      e(ArgsTable, {
        key: storyKey,
        compact: true,
        inAddonPanel: true,
        rows,
        args,
        updateArgs,
        resetArgs,
        isLoading: false,
        sort: 'none',
      }),
    ),
  );
}

addons.register(ADDON_ID, (api) => {
  let current: DesignParameter | undefined;
  let initialized = false;

  // A panel with no `parameters.design` has nothing to edit, so the tab is
  // removed rather than rendered empty. `paramKey` only understands
  // `parameters.design.disable`, so the addon store entry is re-added on story
  // changes with `disabled` flipped. `addons.add` replaces by id.
  const sync = () => {
    const design = api.getCurrentParameter<DesignParameter | undefined>('design');
    if (initialized && design === current) return;
    initialized = true;
    current = design;

    addons.add(PANEL_ID, {
      type: types.PANEL,
      title: 'Design',
      paramKey: 'design',
      disabled: !design,
      render: ({ active }) => (active ? e(DesignPanel) : null),
    });
  };

  sync();
  api.on(STORY_PREPARED, sync);
  api.on(CURRENT_STORY_WAS_SET, sync);
});
