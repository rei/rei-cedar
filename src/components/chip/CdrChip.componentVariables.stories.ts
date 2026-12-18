import type { Meta, StoryObj } from '@storybook/vue3';
import CdrChip from './CdrChip.vue';
import CustomPropertiesReference from '../../../.storybook/docs/CustomPropertiesReference.vue';
import type { VarRow } from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

/**
 * Documentation-only companion to `Components/Chip`. It documents the
 * `--cdr-chip-*` CSS custom properties CdrChip exposes, how the cascade
 * resolves a value. To try overrides live, open the Design tab on any of the
 * component's stories.
 */
const meta: Meta<typeof CdrChip> = {
  title: 'Components/Chip/Custom properties',
  component: CdrChip,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      page: CustomPropertiesDocsPage,
      description: {
        component:
          'CdrChip is themed through `--cdr-chip-*` CSS custom properties for the chip surface, text, border, and icon across its resting, hover, focus, active, disabled, and selected states. This page documents the full set; the Design tab on any component story lets you try overrides live.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CdrChip>;

// ─── Reference ──────────────────────────────────────────────────────────────
// Color rows are generated from styles/vars/CdrChip.hooks.scss via
// pnpm storybook:hook-docs; the base defaults below are the only
// hand-authored values on this page.

const baseDefaults: VarRow[] = [
  { name: '--cdr-chip-border-radius', defaultValue: '30px' },
  { name: '--cdr-chip-font-family', defaultValue: 'cdr-font-family-sans' },
  { name: '--cdr-chip-font-size', defaultValue: '14px' },
  { name: '--cdr-chip-font-weight', defaultValue: '400', note: 'A selected chip renders at 500.' },
  { name: '--cdr-chip-letter-spacing', defaultValue: '-0.08px' },
  { name: '--cdr-chip-line-height', defaultValue: '15px' },
];

export const Reference: Story = {
  name: 'Reference',
  render: () => ({
    components: { CustomPropertiesReference },
    setup: () => ({ baseDefaults }),
    template: `
      <CustomPropertiesReference
        component="chip"
        :base-defaults="baseDefaults"
        base-description="Typography and shape values for the chip; the color properties are listed by state below."
      />
    `,
  }),
};

// ─── How it works ───────────────────────────────────────────────────────────

export const HowItWorks: Story = {
  name: 'How it works',
  render: () => ({
    template: `
      <div class="var-api-page">
        <h4>What custom properties are</h4>
        <p>
          CdrChip is styled through flat color properties: <code>--cdr-chip-surface</code>,
          <code>--cdr-chip-text</code>, <code>--cdr-chip-border</code> and
          <code>--cdr-chip-icon</code>, each with <code>-hover</code>, <code>-focus</code>,
          <code>-active</code> and <code>-disabled</code> state variants where the chip has that
          state. A selected chip (<code>aria-pressed</code> or <code>aria-checked</code>) reads
          the <code>--cdr-chip-selected-*</code> set. The remaining <code>--cdr-chip-*</code>
          properties cover shape and typography. You can re-theme a chip by overriding these
          custom properties instead of forking <code>CdrChip.module.scss</code>.
        </p>
        <p>
          Each color property falls back to a Cedar semantic token, e.g.
          <code>var(--cdr-chip-surface, var(--cdr-surface-neutral-trace))</code>. The
          typography properties resolve to foundation values such as
          <code>--cdr-font-family-sans</code>.
        </p>

        <h4>Resolution order (lowest → highest precedence)</h4>
        <div class="cascade-list">
          <div><span class="step-num">1</span>Component defaults — set on the component element, including each scope's resting color values</div>
          <div><span class="step-num">2</span>State pseudo-class — <code>:hover</code>, <code>:focus-visible</code>, <code>:active</code>, or <code>[disabled]</code> reads the <code>-hover</code> / <code>-focus</code> / <code>-active</code> / <code>-disabled</code> property, which falls back to that state's Cedar semantic token — not the resting value</div>
          <div><span class="step-num">3</span>Your override — the same property set on the component element wins over every value above</div>
        </div>
        <p>
          Override the property on the component element itself: inline style for a single
          instance, or a rule that targets the component element for a whole surface. A value
          inherited from an ancestor does not reach the component, because each property is
          declared on the element with its own fallback. Overriding a resting property never
          changes its hover, focus, active, or disabled appearance — each state has its own
          property.
        </p>

        <h4>When to use</h4>
        <ul>
          <li>Placing chips on a tinted or photographic surface that needs different contrast</li>
          <li>Matching a chip to a one-off editorial treatment</li>
          <li>Tightening the credit line without forking the component</li>
        </ul>

        <h4>When not to use</h4>
        <ul>
          <li>To restyle every chip in an app — prefer the semantic text tokens so type stays consistent</li>
          <li>To change content structure — these properties only cover documented styling values</li>
          <li>To hardcode brand values per page — that bypasses the token system and drifts out of sync</li>
        </ul>
      </div>
    `,
  }),
};
