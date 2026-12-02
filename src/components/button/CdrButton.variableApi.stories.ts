import type { Meta, StoryObj } from '@storybook/vue3';
import CdrButton from './CdrButton.vue';
import {
  docStyles,
  stateToggle,
  renderTable,
  hookTableRows,
  type VarRow,
} from '../../../.storybook/docs/customPropertiesDoc';

/**
 * This is a documentation-only companion to `Components/Button`. It documents the
 * `--cdr-button-*` CSS custom properties that CdrButton exposes, how the cascade
 * resolves a value, and lets you try overrides live.
 */
const meta: Meta<typeof CdrButton> = {
  title: 'Components/Button/Custom properties',
  component: CdrButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
  },
};

export default meta;
type Story = StoryObj<typeof CdrButton>;


// ─── Overview ───────────────────────────────────────────────────────────────

export const Overview: Story = {
  name: 'Overview',
  render: () => ({
    template: `${docStyles}
      <div class="var-api-page">
        <h2>What custom properties are</h2>
        <p>
          CdrButton is styled entirely through a set of <code>--cdr-button-*</code> CSS custom
          properties. The component's own stylesheet never hardcodes a color, so you can re-theme
          a button — or build a brand-new variant — by overriding these variables, without
          forking <code>CdrButton.module.scss</code>.
        </p>
        <p>
          Properties follow the pattern <code>--cdr-button-&lt;property&gt;</code> for the resting
          state, and <code>--cdr-button-&lt;property&gt;-&lt;state&gt;</code> for
          <code>hover</code>, <code>focus</code>, <code>active</code>, and
          <code>disabled</code>. For example: <code>--cdr-button-surface</code> and
          <code>--cdr-button-surface-hover</code>.
        </p>

        <h2>Resolution order (lowest → highest precedence)</h2>
        <div class="cascade-list">
          <div><span class="step-num">1</span>Component defaults — set once on <code>.cdr-button</code> (layout, typography, transitions)</div>
          <div><span class="step-num">2</span>Variant class — <code>.cdr-button--primary</code> / <code>--secondary</code> / <code>--dark</code> / <code>--sale</code> set color + elevation per state</div>
          <div><span class="step-num">3</span>Size class — <code>.cdr-button--small</code> / <code>--medium</code> / <code>--large</code> (and responsive <code>@xs/@sm/@md/@lg</code> variants) set typography + spacing</div>
          <div><span class="step-num">4</span>Pseudo-class state — <code>:hover</code>, <code>:focus-visible</code>, <code>:active</code>, <code>[disabled]</code> read the <code>-hover</code> / <code>-focus</code> / <code>-active</code> / <code>-disabled</code> suffixed variable, falling back to the resting value if unset</div>
          <div><span class="step-num">5</span>Inline style override — anything you set via the <code>style</code> attribute on the rendered element wins over all of the above</div>
        </div>
        <p>
          This means the safest way to customize a button is to override the variable at the
          narrowest scope you need (inline style for a one-off instance, a wrapper class for a
          whole surface) rather than editing generated files — see the
          <code>Reference</code> story below for the full variable list, and
          <code>Live Playground</code> to try it.
        </p>

        <h2>Where variables come from</h2>
        <p>
          Values are not hardcoded hex/px literals — each one resolves to a Cedar semantic color
          or foundation token (e.g. <code>--cdr-button-surface</code> resolves through
          <code>--cdr-action-surface-brand</code>, which itself falls back to a legacy
          token if the semantic layer is unavailable). This file is generated from
          <code>src/components/button/CdrButton.tokens.ts</code> — do not hand-edit
          <code>CdrButton.tokens.css</code> or the <code>vars/</code> SCSS maps; change the
          contract and run <code>pnpm build:maps</code>.
        </p>
      </div>
    `,
  }),
};

// ─── Live Playground ──────────────────────────────────────────────────────

export const LivePlayground: Story = {
  name: 'Live Playground',
  render: () => ({
    components: { CdrButton },
    data() {
      return {
        variant: 'primary',
        background: '',
        text: '',
        border: '',
        radius: '',
      };
    },
    computed: {
      overrideStyle(): Record<string, string> {
        const style: Record<string, string> = {};
        if (this.background) style['--cdr-button-surface'] = this.background;
        if (this.text) style['--cdr-button-text'] = this.text;
        if (this.border) style['--cdr-button-border'] = this.border;
        if (this.radius) style['--cdr-button-radius'] = this.radius;
        return style;
      },
    },
    template: `${docStyles}
      <div class="var-api-page">
        <h2>Try overriding custom properties</h2>
        <p>
          These inputs set inline <code>--cdr-button-*</code> custom properties on the button
          element itself — the same mechanism you'd use in app code to theme a single instance.
          Leave a field blank to fall back to the variant's default.
        </p>
        <div class="playground">
          <div class="playground-stage">
            <CdrButton :modifier="variant" :style="overrideStyle">Add to Cart</CdrButton>
          </div>
          <div class="playground-controls">
            <label>
              Variant
              <select v-model="variant">
                <option value="primary">primary</option>
                <option value="secondary">secondary</option>
                <option value="dark">dark</option>
                <option value="sale">sale</option>
              </select>
            </label>
            <label>
              --cdr-button-surface
              <input type="text" v-model="background" placeholder="e.g. #0b2d60 or oklch(45% 0.12 266)" />
              <span class="hint">Overrides the resting background color</span>
            </label>
            <label>
              --cdr-button-text
              <input type="text" v-model="text" placeholder="e.g. #ffffff" />
            </label>
            <label>
              --cdr-button-border
              <input type="text" v-model="border" placeholder="e.g. transparent" />
            </label>
            <label>
              --cdr-button-radius
              <input type="text" v-model="radius" placeholder="e.g. 999px" />
              <span class="hint">Try 0 (square) or 999px (pill)</span>
            </label>
          </div>
        </div>
      </div>
    `,
  }),
};

// ─── Reference tables ───────────────────────────────────────────────────────
// Hook rows are generated from styles/vars/CdrButton.hooks.scss via
// pnpm storybook:hook-docs; the base defaults below are the only
// hand-authored values on this page.

const baseDefaults: VarRow[] = [
  { name: '--cdr-button-radius', defaultValue: 'var(--cdr-radius-softer)' },
  { name: '--cdr-button-padding', defaultValue: 'var(--cdr-space-inset-one-x-squish)' },
  { name: '--cdr-button-font-family', defaultValue: 'var(--cdr-font-family-sans)' },
  { name: '--cdr-button-font-weight', defaultValue: '500' },
  { name: '--cdr-button-letter-spacing', defaultValue: '-0.008rem' },
  { name: '--cdr-button-font-size', defaultValue: '1.6rem (size-dependent)' },
  { name: '--cdr-button-line-height', defaultValue: '2.2rem (size-dependent)' },
  { name: '--cdr-button-icon-size', defaultValue: 'var(--cdr-icon-size) (size-dependent)' },
  { name: '--cdr-button-icon-padding', defaultValue: 'var(--cdr-space-one-x) (size-dependent)' },
  { name: '--cdr-button-icon-gap', defaultValue: 'var(--cdr-space-quarter-x)' },
  { name: '--cdr-button-transition-duration', defaultValue: 'var(--cdr-duration-2-x)' },
  { name: '--cdr-button-transition-timing', defaultValue: 'var(--cdr-timing-function-ease)' },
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
          Every public hook, generated from <code>styles/vars/CdrButton.hooks.scss</code> —
          what each one resolves to, its state variants, and what it styles.
        </p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('button'), true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('button'), false)}</div>
        <h2>Base defaults</h2>
        <p>Set once on <code>.cdr-button</code>; most are also redeclared per size class.</p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, false)}</div>
        <p>
          Source of truth: <code>src/components/button/CdrButton.tokens.ts</code> (contract) →
          generated <code>styles/CdrButton.tokens.css</code> and <code>styles/vars/CdrButton.maps.scss</code>. Run <code>pnpm build:maps</code> after
          editing the contract.
        </p>
      </div>
    `,
  }),
};
