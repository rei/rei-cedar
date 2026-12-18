import type { Meta, StoryObj } from '@storybook/vue3';
import CdrCaption from './CdrCaption.vue';
import CustomPropertiesReference from '../../../.storybook/docs/CustomPropertiesReference.vue';
import type { VarRow } from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

/**
 * Documentation-only companion to `Components/Caption`. It documents the
 * `--cdr-caption-*` CSS custom properties CdrCaption exposes, how the cascade
 * resolves a value. To try overrides live, open the Design tab on any of the
 * component's stories.
 */
const meta: Meta<typeof CdrCaption> = {
  title: 'Components/Caption/Custom properties',
  component: CdrCaption,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      page: CustomPropertiesDocsPage,
      description: {
        component:
          'CdrCaption is themed through `--cdr-caption-*` CSS custom properties for the caption, its summary, and its cite. This page documents the full set; the Design tab on any component story lets you try overrides live.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CdrCaption>;

// ─── Reference ──────────────────────────────────────────────────────────────
// Color rows are generated from styles/vars/CdrCaption.hooks.scss via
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
    components: { CustomPropertiesReference },
    setup: () => ({ baseDefaults }),
    template: `
      <CustomPropertiesReference
        component="caption"
        :base-defaults="baseDefaults"
        base-description="Layout, spacing, and typography values for the caption root, summary, and cite."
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
          CdrCaption is styled through two color properties: <code>--cdr-caption-text</code> for
          the summary and <code>--cdr-caption-cite-text</code> for the credit line. The
          remaining <code>--cdr-caption-*</code> properties cover layout and typography.
          You can re-theme a caption by overriding these custom properties instead of forking
          <code>CdrCaption.module.scss</code>.
        </p>
        <p>
          Each color property falls back to a Cedar semantic token, e.g.
          <code>var(--cdr-caption-text, var(--cdr-text-neutral-prominent))</code>. The
          typography properties resolve to foundation values such as
          <code>--cdr-font-family-sans</code> and the space scale.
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
          <li>Placing captions on a tinted or photographic surface that needs different contrast</li>
          <li>Matching a caption to a one-off editorial treatment</li>
          <li>Tightening the credit line without forking the component</li>
        </ul>

        <h4>When not to use</h4>
        <ul>
          <li>To restyle every caption in an app — prefer the semantic text tokens so type stays consistent</li>
          <li>To change content structure — these properties only cover documented styling values</li>
          <li>To hardcode brand values per page — that bypasses the token system and drifts out of sync</li>
        </ul>
      </div>
    `,
  }),
};
