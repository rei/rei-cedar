import type { Meta, StoryObj } from '@storybook/vue3';
import CdrCheckbox from './CdrCheckbox.vue';
import CustomPropertyPlayground from '../../../.storybook/docs/CustomPropertyPlayground.vue';
import {
  docStyles,
  stateToggle,
  renderTable,
  hookTableRows,
  type VarRow,
} from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

/**
 * This is a documentation-only companion to `Components/Checkbox`. It documents the
 * `--cdr-checkbox-*` custom properties that CdrCheckbox
 * exposes, how the cascade resolves a value, and lets you try overrides live.
 */
const meta: Meta<typeof CdrCheckbox> = {
  title: 'Components/Checkbox/Custom properties',
  component: CdrCheckbox,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: { page: CustomPropertiesDocsPage },
  },
};

export default meta;
type Story = StoryObj<typeof CdrCheckbox>;

// ─── Overview ───────────────────────────────────────────────────────────────
export const Overview: Story = {
  name: 'Overview',
  render: () => ({
    template: `${docStyles}
      <div class="var-api-page">
        <h2>What custom properties are</h2>
        <p>
          CdrCheckbox is styled through two layers of CSS custom properties:
          <code>--cdr-checkbox-*</code> custom properties generated from the token
          contract, and <code>--cdr-checkbox-*</code> base defaults for layout and typography.
          You can re-theme the component by overriding these variables instead of forking
          <code>CdrCheckbox.module.scss</code>.
        </p>
        <p>
          Color hooks follow the pattern
          <code>--cdr-checkbox-{element}-{property}[-{checked}][-{state}]</code>:
          a role of <code>surface</code> (background), <code>text</code>, <code>border</code>,
          or <code>icon</code> (fill), plus an optional <code>hover</code>,
          <code>focus</code>, <code>active</code>, or <code>disabled</code> state suffix.
          Each one falls back to a Cedar semantic token (two <code>var()</code> levels —
          e.g. <code>var(--cdr-checkbox-control-surface-checked, var(--cdr-control-surface-neutral-bold))</code>).
        </p>

        <h2>Resolution order (lowest → highest precedence)</h2>
        <div class="cascade-list">
          <div><span class="step-num">1</span>Cedar semantic color token — the contract's mapped <code>--cdr-control-*</code> value</div>
          <div><span class="step-num">2</span><code>--cdr-checkbox-*</code> custom property — set it anywhere up the tree to retint the component</div>
          <div><span class="step-num">3</span><code>--cdr-checkbox-*</code> base defaults — layout/typography captured from the contract</div>
          <div><span class="step-num">4</span>Inline style override — anything you set via the <code>style</code> attribute wins over all of the above</div>
        </div>

        <h2>When to use</h2>
        <ul>
          <li>Theming a one-off instance (inline style) or a surface section (wrapper class)</li>
          <li>Prototyping a new variant against the semantic palette</li>
          <li>Fine-tuning a single role (e.g. only the focus border) without forking styles</li>
        </ul>

        <h2>When not to use</h2>
        <ul>
          <li>To restyle across an app — prefer the semantic tokens themselves so every component moves together</li>
          <li>To change layout structure or behavior — these properties only cover documented styling values</li>
          <li>To hardcode brand values per page — that bypasses the token system and drifts out of sync</li>
        </ul>

        <p>
          Source of truth: <code>src/components/checkbox/CdrCheckbox.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrCheckbox.maps.scss</code> and
          <code>styles/vars/CdrCheckbox.hooks.scss</code>. Run <code>pnpm build:maps</code> after
          editing the contract.
        </p>
      </div>
    `,
  }),
};

// ─── Live Playground ──────────────────────────────────────────────────────
export const LivePlayground: Story = {
  name: 'Live Playground',
  render: () => ({
    components: { CdrCheckbox, CustomPropertyPlayground },
    data() {
      return {
        scopes: [{ match: 'control', label: 'Control figure' }],
        checked: true,
        unchecked: false,
      };
    },
    template: `
      <CustomPropertyPlayground
        component="checkbox"
        :scopes="scopes"
        description="Override any custom property from the dropdowns. The preview updates live; copy the generated style attribute into your app. Toggle the checkboxes to see the -checked overrides; hover, press, or Tab for -hover, -active, and -focus."
      >
        <template #preview="{ style }">
          <div>
            <CdrCheckbox v-model="checked" :style="style">Checked example</CdrCheckbox>
            <CdrCheckbox v-model="unchecked" :style="style">Unchecked example</CdrCheckbox>
          </div>
        </template>
      </CustomPropertyPlayground>
    `,
  }),
};

// ─── Reference tables ───────────────────────────────────────────────────────
// Hook rows are generated from styles/vars/CdrCheckbox.hooks.scss via
// pnpm storybook:hook-docs; the base defaults below are the only
// hand-authored values on this page.

const baseDefaults: VarRow[] = [
  { name: '--cdr-checkbox-figure-radius', defaultValue: 'cdr-radius-soft' },
  { name: '--cdr-checkbox-svg-box-right', defaultValue: '2.8rem' },
  { name: '--cdr-checkbox-svg-box-top', defaultValue: '2rem' },
  { name: '--cdr-checkbox-svg-width', defaultValue: '1.6rem' },
  { name: '--cdr-checkbox-svg-height', defaultValue: '1.6rem' },
  { name: '--cdr-checkbox-indeterminate-width', defaultValue: '8px' },
  { name: '--cdr-checkbox-indeterminate-height', defaultValue: '2px' },
];

export const Reference: Story = {
  name: 'Reference',
  render: () => ({
    data() {
      return { showStates: true };
    },
    template: `${docStyles}
      <div class="var-api-page">
        ${stateToggle}
        <h2>Public custom properties</h2>
        <p>
          Every public hook, generated from <code>styles/vars/CdrCheckbox.hooks.scss</code> —
          what each one resolves to, its state variants, and what it styles.
        </p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('checkbox'), true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('checkbox'), false)}</div>
        <h2>Base defaults</h2>
        <p>Figure geometry. Token references compile to literal values.</p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, false)}</div>
        <p>
          Source of truth: <code>src/components/checkbox/CdrCheckbox.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrCheckbox.maps.scss</code> and <code>styles/vars/CdrCheckbox.hooks.scss</code>. Run <code>pnpm build:maps</code> after
          editing the contract.
        </p>
      </div>
    `,
  }),
};
