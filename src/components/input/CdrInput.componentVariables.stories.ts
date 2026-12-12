import type { Meta, StoryObj } from '@storybook/vue3';
import CdrInput from './CdrInput.vue';
import {
  docStyles,
  stateToggle,
  renderTable,
  hookTableRows,
  type VarRow,
} from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

/**
 * This is a documentation-only companion to `Components/Input`. It documents the
 * `--cdr-input-*` custom properties that CdrInput
 * exposes, how the cascade resolves a value, and lets you try overrides live.
 */
const meta: Meta<typeof CdrInput> = {
  title: 'Components/Input/Custom properties',
  component: CdrInput,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: { page: CustomPropertiesDocsPage },
  },
};

export default meta;
type Story = StoryObj<typeof CdrInput>;

// ─── Overview ───────────────────────────────────────────────────────────────
export const Overview: Story = {
  name: 'Overview',
  render: () => ({
    template: `${docStyles}
      <div class="var-api-page">
        <h2>What custom properties are</h2>
        <p>
          CdrInput is styled through two layers of CSS custom properties:
          <code>--cdr-input-*</code> custom properties generated from the token
          contract, and <code>--cdr-input-*</code> base defaults for layout and typography.
          You can re-theme the component by overriding these variables instead of forking
          <code>CdrInput.module.scss</code>.
        </p>
        <p>
          Color hooks follow the pattern
          <code>--cdr-input-{element}-{property}[-{state}]</code>:
          a role of <code>surface</code> (background), <code>text</code>, <code>border</code>,
          or <code>icon</code> (fill), plus an optional <code>hover</code>,
          <code>focus</code>, <code>active</code>, or <code>disabled</code> state suffix.
          Each one falls back to a Cedar semantic token (two <code>var()</code> levels —
          e.g. <code>var(--cdr-input-border-focus, var(--cdr-control-border-neutral-intense))</code>).
        </p>

        <h2>Resolution order (lowest → highest precedence)</h2>
        <div class="cascade-list">
          <div><span class="step-num">1</span>Cedar semantic color token — the contract's mapped <code>--cdr-control-*</code> value</div>
          <div><span class="step-num">2</span><code>--cdr-input-*</code> custom property — set it anywhere up the tree to retint the component</div>
          <div><span class="step-num">3</span><code>--cdr-input-*</code> base defaults — layout/typography captured from the contract</div>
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
          Source of truth: <code>src/components/input/CdrInput.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrInput.maps.scss</code> and
          <code>styles/vars/CdrInput.hooks.scss</code>. Run <code>pnpm build:maps</code> after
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
    components: { CdrInput },
    data() {
      return {
        model: '',
        surface: '',
        text: '',
        border: '',
        iconFill: '',
        errorSurface: '',
        placeholderText: '',
        radius: '',
      };
    },
    computed: {
      overrideStyle(): Record<string, string> {
        const style: Record<string, string> = {};
        if (this.surface) style['--cdr-input-surface'] = this.surface;
        if (this.text) style['--cdr-input-text'] = this.text;
        if (this.border) style['--cdr-input-border'] = this.border;
        if (this.iconFill) style['--cdr-input-icon'] = this.iconFill;
        if (this.errorSurface) style['--cdr-input-error-surface'] = this.errorSurface;
        if (this.placeholderText) style['--cdr-input-placeholder-text'] = this.placeholderText;
        if (this.radius) style['--cdr-input-radius'] = this.radius;
        return style;
      },
    },
    template: `${docStyles}
      <div class="var-api-page">
        <h2>Try overriding custom properties</h2>
        <p>
          These inputs set <code>--cdr-input-*</code> custom properties
          on a wrapper element — the same mechanism you'd use in app code
          to theme a section or a one-off instance. Leave a field blank to fall back to the
          contract default.
        </p>
        <div class="playground">
          <div class="playground-stage" :style="overrideStyle">
            <CdrInput v-model="model" label="Trail name" placeholder="e.g. Rattlesnake Ledge" />
          </div>
          <div class="playground-controls">
            <label>
              --cdr-input-surface
              <input type="text" v-model="surface" placeholder="e.g. #143528 or revert" />
              <span class="hint">field background</span>
            </label>
            <label>
              --cdr-input-text
              <input type="text" v-model="text" placeholder="e.g. #143528 or revert" />
            </label>
            <label>
              --cdr-input-border
              <input type="text" v-model="border" placeholder="e.g. #143528 or revert" />
              <span class="hint">rendered as the inset box-shadow</span>
            </label>
            <label>
              --cdr-input-icon
              <input type="text" v-model="iconFill" placeholder="e.g. #143528 or revert" />
            </label>
            <label>
              --cdr-input-error-surface
              <input type="text" v-model="errorSurface" placeholder="e.g. #143528 or revert" />
              <span class="hint">only visible on --error variant</span>
            </label>
            <label>
              --cdr-input-placeholder-text
              <input type="text" v-model="placeholderText" placeholder="e.g. #143528 or revert" />
            </label>
            <label>
              --cdr-input-radius
              <input type="text" v-model="radius" placeholder="e.g. #143528 or revert" />
              <span class="hint">a base default, not a color hook — try 0 or 999px</span>
            </label>
          </div>
        </div>
      </div>
    `,
  }),
};

// ─── Reference tables ───────────────────────────────────────────────────────
// Hook rows are generated from styles/vars/CdrInput.hooks.scss via
// pnpm storybook:hook-docs; the base defaults below are the only
// hand-authored values on this page.

const baseDefaults: VarRow[] = [
  { name: '--cdr-input-radius', defaultValue: 'cdr-radius-softer' },
  { name: '--cdr-input-padding', defaultValue: 'cdr-space-inset-half-x' },
  { name: '--cdr-input-height', defaultValue: '4rem' },
  { name: '--cdr-input-large-height', defaultValue: '4.8rem' },
  { name: '--cdr-input-icon-offset', defaultValue: 'cdr-space-half-x' },
  { name: '--cdr-input-helper-margin-top', defaultValue: 'cdr-space-quarter-x' },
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
          Every public hook, generated from <code>styles/vars/CdrInput.hooks.scss</code> —
          what each one resolves to, its state variants, and what it styles.
        </p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('input'), true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('input'), false)}</div>
        <h2>Base defaults</h2>
        <p>Layout values declared once on <code>.cdr-input</code> and siblings. Token references compile to literal values.</p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, false)}</div>
        <p>
          Source of truth: <code>src/components/input/CdrInput.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrInput.maps.scss</code> and <code>styles/vars/CdrInput.hooks.scss</code>. Run <code>pnpm build:maps</code> after
          editing the contract.
        </p>
      </div>
    `,
  }),
};
