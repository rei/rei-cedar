<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import actionColorCss from '@rei/cdr-tokens/css/color-action?raw';
import borderColorCss from '@rei/cdr-tokens/css/color-border?raw';
import { hookTableRows } from './customPropertiesDoc';

/**
 * Every `--cdr-*` custom property published by the token package. The flat
 * `@rei/cdr-tokens/css` entry only contains `@import`s, so the foundation
 * files that carry the actual declarations are imported directly.
 */
const TOKEN_NAMES = new Set(
  `${actionColorCss}\n${borderColorCss}`.match(/--cdr-[a-z0-9-]+/g) ?? [],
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
  'universal',
]);

/**
 * Shared interactive playground for the "Custom properties" Storybook pages.
 *
 * Renders every public `--cdr-<component>-*` hook as a dropdown of the values
 * that component's contract actually resolves to, plus the layout/token rows the
 * page supplies through `extraRows`. Selected values are emitted as inline
 * custom properties through the `preview` scoped slot so consumers can see the
 * cascade resolve on the real component.
 */

interface PlaygroundRow {
  name: string;
  defaultValue?: string;
  note?: string;
  options?: string[];
}

/** One per-component scope segment, e.g. { match: 'info', label: 'Info' }. */
export interface PlaygroundScope {
  match: string;
  label: string;
}

const props = withDefaults(
  defineProps<{
    component: string;
    /** Hand-authored layout/typography rows (base defaults are not hooks). */
    extraRows?: PlaygroundRow[];
    /** Per-component scope segments; hooks outside every scope group under Base. */
    scopes?: PlaygroundScope[];
    title?: string;
    description?: string;
  }>(),
  {
    extraRows: () => [],
    scopes: () => [],
    title: 'Try overriding custom properties',
    description: '',
  },
);

const filter = ref('');
const showStateRows = ref(true);
const values = reactive<Record<string, string>>({});

const rows = computed<PlaygroundRow[]>(() => [
  ...hookTableRows(props.component),
  ...props.extraRows,
]);

const scopeOrder = computed<string[]>(() => ['base', ...props.scopes.map((s) => s.match)]);

const scopeLabels = computed<Record<string, string>>(() => {
  const labels: Record<string, string> = { base: 'Base' };
  for (const s of props.scopes) labels[s.match] = s.label;
  return labels;
});

const scopePattern = computed(() =>
  props.scopes.length
    ? new RegExp(`^--cdr-${props.component}-(${props.scopes.map((s) => s.match).join('|')})-`)
    : /$^/,
);

function scopeFor(name: string): string {
  const match = name.match(scopePattern.value);
  return match ? match[1] : 'base';
}

function isStateRow(name: string): boolean {
  return /-(hover|focus|active|disabled)$/.test(name) || name.endsWith('-active-inset');
}

/**
 * The token family a hook resolves into, e.g. `--cdr-action-surface-brand`
 * becomes `--cdr-action-surface-`. Swapping within that family keeps the
 * override semantically valid (an action surface for an action surface).
 */
function familyPrefix(value?: string): string | null {
  const match = value?.match(/^var\((--cdr-[a-z0-9-]+)\)$/);
  if (!match) return null;
  const segments = match[1].replace(/^--/, '').split('-');
  if (segments.length < 4 || !SEMANTIC_GROUPS.has(segments[1])) return null;
  return `--${segments.slice(0, 3).join('-')}-`;
}

/**
 * Dropdown options are the other members of the hook's semantic token family,
 * so an action surface hook offers the action surface set, an action text hook
 * offers the action text set, and never a raw hex or an unrelated role.
 */
function optionsFor(row: PlaygroundRow): string[] {
  if (row.options?.length) return row.options;

  const prefix = familyPrefix(row.defaultValue);
  if (!prefix) return [];

  return [...TOKEN_NAMES]
    .filter((token) => token.startsWith(prefix) && `var(${token})` !== row.defaultValue)
    .sort()
    .map((token) => `var(${token})`);
}

const visibleRows = computed<PlaygroundRow[]>(() => {
  const query = filter.value.trim().toLowerCase();
  return rows.value.filter((row) => {
    if (!showStateRows.value && isStateRow(row.name)) return false;
    if (!query) return true;
    return row.name.toLowerCase().includes(query) || (row.note ?? '').toLowerCase().includes(query);
  });
});

const groupedRows = computed<Array<[string, PlaygroundRow[]]>>(() => {
  const groups = new Map<string, PlaygroundRow[]>();
  for (const row of visibleRows.value) {
    const scope = scopeFor(row.name);
    if (!groups.has(scope)) groups.set(scope, []);
    groups.get(scope)!.push(row);
  }
  return [...groups.entries()].sort(([a], [b]) => {
    const ai = scopeOrder.value.indexOf(a);
    const bi = scopeOrder.value.indexOf(b);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });
});

const overrides = computed<Record<string, string>>(() => {
  const style: Record<string, string> = {};
  for (const [name, value] of Object.entries(values)) {
    if (value && value !== 'unset') style[name] = value;
  }
  return style;
});

const applied = computed<Array<[string, string]>>(() => Object.entries(overrides.value));

/**
 * The playground applies overrides inline, and inline is the only mechanism
 * that wins for both the inherited color hooks and the element-declared base
 * defaults. Show the actual `style` attribute rather than a class selector:
 * component classes are CSS-module hashed and cannot be targeted by consumers.
 */
const cssSnippet = computed<string>(() => {
  const entries = Object.entries(overrides.value);
  if (!entries.length) return '';
  return `style="${entries.map(([name, value]) => `${name}: ${value};`).join(' ')}"`;
});

function onChange(name: string, event: Event): void {
  const value = (event.target as HTMLSelectElement).value;
  if (value) values[name] = value;
  else delete values[name];
}

function clear(name: string): void {
  delete values[name];
}

async function copySnippet(): Promise<void> {
  if (!cssSnippet.value) return;
  try {
    await navigator.clipboard.writeText(cssSnippet.value);
  } catch {
    // Clipboard access can be denied; the snippet stays selectable.
  }
}

function reset(): void {
  for (const name of Object.keys(values)) delete values[name];
}
</script>

<template>
  <div class="cpp">
    <h2>{{ title }}</h2>
    <p v-if="description">{{ description }}</p>
    <p>
      These controls set inline
      <code>--cdr-{{ component }}-*</code>
      custom properties on the component element itself — the same mechanism you would use in app
      code to theme a single instance. Each dropdown offers the other members of the property's
      semantic token family (an action surface property offers the action surface set, an action
      text property offers the action text set), so every option is a legal substitute for the value
      the component ships with.
    </p>

    <div class="cpp__layout">
      <div class="cpp__preview">
        <div class="cpp__stage">
          <slot
            name="preview"
            :style="overrides"
            :values="values"
          />
        </div>
        <div
          v-if="cssSnippet"
          class="cpp__snippet-block"
        >
          <button
            type="button"
            class="cpp__copy"
            @click="copySnippet"
          >
            Copy inline style
          </button>
          <pre class="cpp__snippet">{{ cssSnippet }}</pre>
        </div>
      </div>

      <div class="cpp__panel">
        <slot
          name="controls-before"
          :values="values"
        />

        <div class="cpp__toolbar">
          <input
            v-model="filter"
            type="search"
            placeholder="Filter properties…"
            aria-label="Filter custom properties"
          />
          <label class="state-toggle">
            <input
              v-model="showStateRows"
              type="checkbox"
            />
            Show state variables
          </label>
          <button
            type="button"
            class="cpp__reset"
            @click="reset"
          >
            Reset{{ applied.length ? ` (${applied.length})` : '' }}
          </button>
        </div>

        <div
          v-if="applied.length"
          class="cpp__applied"
        >
          <span class="cpp__applied-label">Applied</span>
          <button
            v-for="[name, value] in applied"
            :key="name"
            type="button"
            class="cpp__chip"
            :title="`Remove ${name}`"
            @click="clear(name)"
          >
            {{ name }}: {{ value }}
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <section
          v-for="[scope, scopeRows] in groupedRows"
          :key="scope"
          class="cpp__group"
        >
          <h3>{{ scopeLabels[scope] ?? scope }}</h3>
          <label
            v-for="row in scopeRows"
            :key="row.name"
            class="cpp__control"
          >
            <span class="cpp__name">{{ row.name }}</span>
            <select
              :value="values[row.name] ?? ''"
              @change="onChange(row.name, $event)"
            >
              <option value="">
                Default{{ row.defaultValue ? ` — ${row.defaultValue}` : '' }}
              </option>
              <option
                v-for="option in optionsFor(row)"
                :key="option"
                :value="option"
              >
                {{ option }}
              </option>
            </select>
            <span
              v-if="row.note"
              class="hint"
            >
              {{ row.note }}
            </span>
          </label>
        </section>

        <p
          v-if="!groupedRows.length"
          class="hint"
        >
          No custom properties match “{{ filter }}”.
        </p>
      </div>
    </div>
  </div>
</template>
