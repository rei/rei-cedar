import type { Meta, StoryObj } from '@storybook/vue3';
import CdrCaption from './CdrCaption.vue';
import {
  docStyles,
  stateToggle,
  renderTable,
  hookTableRows,
  type VarRow,
} from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

/**
 * This is a documentation-only companion to `Components/Caption`. It documents the
 * `--cdr-caption-*` custom properties that CdrCaption exposes, how the cascade resolves
 * a value, and lets you try overrides live.
 */
const meta: Meta<typeof CdrCaption> = {
  title: 'Components/Caption/Custom properties',
  component: CdrCaption,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: { page: CustomPropertiesDocsPage },
  },
};

export default meta;
type Story = StoryObj<typeof CdrCaption>;

// ─── Overview ───────────────────────────────────────────────────────────────
export const Overview: Story = {
  name: 'Overview',
  render: () => ({
    template: `${docStyles}
      <div class="var-api-page">
        <h2>What custom properties are</h2>
        <p>
          CdrCaption is styled through two color hooks: <code>--cdr-caption-text</code> for
          the summary and <code>--cdr-caption-cite-text</code> for the credit line. The
          remaining <code>--cdr-caption-*</code> properties cover layout and typography.
          You can re-theme a caption by overriding these variables instead of forking
          <code>CdrCaption.module.scss</code>.
        </p>
        <p>
          Each color hook falls back to a Cedar semantic token, e.g.
          <code>var(--cdr-caption-text, var(--cdr-text-neutral-prominent))</code>. The
          typography hooks resolve to foundation values such as
          <code>--cdr-font-family-sans</code> and the space scale.
        </p>

        <h2>Resolution order (lowest → highest precedence)</h2>
        <div class="cascade-list">
          <div><span class="step-num">1</span>Cedar semantic text token — the contract's mapped <code>--cdr-text-*</code> value</div>
          <div><span class="step-num">2</span><code>--cdr-caption-*</code> custom property — set it anywhere up the tree to retint every caption</div>
          <div><span class="step-num">3</span><code>--cdr-caption-*</code> base defaults — layout, spacing, and typography from the contract</div>
          <div><span class="step-num">4</span>Inline style override — anything you set via the <code>style</code> attribute wins over all of the above</div>
        </div>

        <h2>When to use</h2>
        <ul>
          <li>Placing captions on a tinted or photographic surface that needs different contrast</li>
          <li>Matching a caption to a one-off editorial treatment</li>
          <li>Tightening the credit line without forking the component</li>
        </ul>

        <h2>When not to use</h2>
        <ul>
          <li>To restyle every caption in an app — prefer the semantic text tokens so type stays consistent</li>
          <li>To change content structure — these properties only cover documented styling values</li>
          <li>To hardcode brand values per page — that bypasses the token system and drifts out of sync</li>
        </ul>

        <p>
          Source of truth: <code>src/components/caption/CdrCaption.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrCaption.maps.scss</code> and
          <code>styles/vars/CdrCaption.hooks.scss</code>. Run <code>pnpm build:maps</code> after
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
    components: { CdrCaption },
    data() {
      return {
        summary:
          'Lorem ipsum dolor sit amet consectetur adipisicing elit. At perferendis reiciendis sapiente delectus commodi eaque sunt aperiam ex aliquam.',
        credit: 'Photo by John Doe',
        text: '',
        citeText: '',
        maxWidth: '',
      };
    },
    computed: {
      overrideStyle(): Record<string, string> {
        const style: Record<string, string> = {};
        if (this.text) style['--cdr-caption-text'] = this.text;
        if (this.citeText) style['--cdr-caption-cite-text'] = this.citeText;
        if (this.maxWidth) style['--cdr-caption-max-width'] = this.maxWidth;
        return style;
      },
    },
    template: `${docStyles}
      <div class="var-api-page">
        <h2>Try overriding custom properties</h2>
        <p>
          These inputs set <code>--cdr-caption-*</code> custom properties on a wrapper
          element — the same mechanism you'd use in app code to theme a section or a one-off
          instance. Leave a field blank to fall back to the contract default.
        </p>
        <div class="playground">
          <div class="playground-stage" :style="overrideStyle">
            <CdrCaption :summary="summary" :credit="credit" />
          </div>
          <div class="playground-controls">
            <label>
              Summary
              <input type="text" v-model="summary" />
            </label>
            <label>
              Credit
              <input type="text" v-model="credit" />
            </label>
            <label>
              --cdr-caption-text
              <input type="text" v-model="text" placeholder="e.g. #143528 or revert" />
              <span class="hint">summary color</span>
            </label>
            <label>
              --cdr-caption-cite-text
              <input type="text" v-model="citeText" placeholder="e.g. #736e65 or revert" />
              <span class="hint">credit color</span>
            </label>
            <label>
              --cdr-caption-max-width
              <input type="text" v-model="maxWidth" placeholder="e.g. 320px or revert" />
            </label>
          </div>
        </div>
      </div>
    `,
  }),
};

// ─── Reference tables ───────────────────────────────────────────────────────
// Hook rows are generated from styles/vars/CdrCaption.hooks.scss via
// pnpm storybook:hook-docs; the base defaults below are the only
// hand-authored values on this page.

const baseDefaults: VarRow[] = [
  { name: '--cdr-caption-line-height', defaultValue: '1' },
  { name: '--cdr-caption-max-width', defaultValue: '530px' },
  { name: '--cdr-caption-padding-block', defaultValue: 'cdr-space-half-x' },
  { name: '--cdr-caption-padding-inline', defaultValue: '0' },
  { name: '--cdr-caption-summary-font-family', defaultValue: 'cdr-font-family-sans' },
  { name: '--cdr-caption-summary-font-size', defaultValue: '1.4rem' },
  { name: '--cdr-caption-summary-font-weight', defaultValue: '400' },
  { name: '--cdr-caption-summary-letter-spacing', defaultValue: '0.08px' },
  { name: '--cdr-caption-summary-line-height', defaultValue: '2.2rem' },
  { name: '--cdr-caption-summary-margin', defaultValue: '0' },
  { name: '--cdr-caption-summary-cite-margin-top', defaultValue: 'cdr-space-half-x' },
  { name: '--cdr-caption-cite-font-family', defaultValue: 'cdr-font-family-sans' },
  { name: '--cdr-caption-cite-font-size', defaultValue: '1.2rem' },
  { name: '--cdr-caption-cite-font-weight', defaultValue: '400' },
  { name: '--cdr-caption-cite-letter-spacing', defaultValue: '0.16px' },
  { name: '--cdr-caption-cite-line-height', defaultValue: '1.8rem' },
  { name: '--cdr-caption-cite-font-style', defaultValue: 'normal' },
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
          Every public hook, generated from <code>styles/vars/CdrCaption.hooks.scss</code> —
          what each one resolves to, its state variants, and what it styles.
        </p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('caption'), true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('caption'), false)}</div>
        <h2>Base defaults</h2>
        <p>Layout, spacing, and typography values declared once on <code>.cdr-caption</code>. Token references compile to literal values.</p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, false)}</div>
        <p>
          Source of truth: <code>src/components/caption/CdrCaption.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrCaption.maps.scss</code> and
          <code>styles/vars/CdrCaption.hooks.scss</code>. Run <code>pnpm build:maps</code> after
          editing the contract.
        </p>
      </div>
    `,
  }),
};
