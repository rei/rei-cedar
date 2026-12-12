import type { Meta, StoryObj } from '@storybook/vue3';
import CdrCheckbox from './CdrCheckbox.vue';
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
    components: { CdrCheckbox },
    data() {
      return {
        checked: true,
        unchecked: false,
        surface: '',
        border: '',
        checkedSurface: '',
        checkedBorder: '',
        checkedIcon: '',
        figureRadius: '',
      };
    },
    computed: {
      overrideStyle(): Record<string, string> {
        const style: Record<string, string> = {};
        if (this.surface) style['--cdr-checkbox-control-surface'] = this.surface;
        if (this.border) style['--cdr-checkbox-control-border'] = this.border;
        if (this.checkedSurface)
          style['--cdr-checkbox-control-surface-checked'] = this.checkedSurface;
        if (this.checkedBorder) style['--cdr-checkbox-control-border-checked'] = this.checkedBorder;
        if (this.checkedIcon) style['--cdr-checkbox-control-icon-checked'] = this.checkedIcon;
        if (this.figureRadius) style['--cdr-checkbox-figure-radius'] = this.figureRadius;
        return style;
      },
    },
    template: `${docStyles}
      <div class="var-api-page">
        <h2>Try overriding custom properties</h2>
        <p>
          These inputs set <code>--cdr-checkbox-*</code> custom properties
          on a wrapper element — the same mechanism you'd use in app code
          to theme a section or a one-off instance. Leave a field blank to fall back to the
          contract default.
        </p>
        <div class="playground">
          <div class="playground-stage" :style="overrideStyle">
            <div>
              <CdrCheckbox v-model="checked">Checked example</CdrCheckbox>
              <CdrCheckbox v-model="unchecked">Unchecked example</CdrCheckbox>
            </div>
          </div>
          <div class="playground-controls">
            <label>
              --cdr-checkbox-control-surface
              <input type="text" v-model="surface" placeholder="e.g. #143528 or revert" />
              <span class="hint">unchecked figure background</span>
            </label>
            <label>
              --cdr-checkbox-control-border
              <input type="text" v-model="border" placeholder="e.g. #143528 or revert" />
              <span class="hint">unchecked outline (box-shadow)</span>
            </label>
            <label>
              --cdr-checkbox-control-surface-checked
              <input type="text" v-model="checkedSurface" placeholder="e.g. #143528 or revert" />
            </label>
            <label>
              --cdr-checkbox-control-border-checked
              <input type="text" v-model="checkedBorder" placeholder="e.g. #143528 or revert" />
            </label>
            <label>
              --cdr-checkbox-control-icon-checked
              <input type="text" v-model="checkedIcon" placeholder="e.g. #143528 or revert" />
              <span class="hint">the check mark fill</span>
            </label>
            <label>
              --cdr-checkbox-figure-radius
              <input type="text" v-model="figureRadius" placeholder="e.g. #143528 or revert" />
              <span class="hint">a base default — try 0 or 50%</span>
            </label>
          </div>
        </div>
      </div>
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
