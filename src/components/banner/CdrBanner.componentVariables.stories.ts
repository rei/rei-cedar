import type { Meta, StoryObj } from '@storybook/vue3';
import CdrBanner from './CdrBanner.vue';
import CustomPropertiesReference from '../../../.storybook/docs/CustomPropertiesReference.vue';
import type { VarRow } from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

/**
 * Documentation-only companion to `Components/Banner`. It documents the
 * `--cdr-banner-*` CSS custom properties CdrBanner exposes, how the cascade
 * resolves a value. To try overrides live, open the Design tab on any of the
 * component's stories.
 */
const meta: Meta<typeof CdrBanner> = {
  title: 'Components/Banner/Custom properties',
  component: CdrBanner,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      page: CustomPropertiesDocsPage,
      description: {
        component:
          'CdrBanner is themed through `--cdr-banner-*` CSS custom properties, with one scope per status type. This page documents the full set; the Design tab on any component story lets you try overrides live.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CdrBanner>;

// ─── Reference ──────────────────────────────────────────────────────────────
// Color rows are generated from styles/vars/CdrBanner.hooks.scss via
// pnpm storybook:hook-docs; the base defaults below are the only
// hand-authored values on this page.

const baseDefaults: VarRow[] = [
  { name: '--cdr-banner-left-border-width', defaultValue: '0.4rem' },
  { name: '--cdr-banner-left-border-style', defaultValue: 'solid' },
  { name: '--cdr-banner-main-min-height', defaultValue: '3.2rem' },
  { name: '--cdr-banner-message-padding', defaultValue: 'cdr-space-half-x' },
  { name: '--cdr-banner-message-body-padding', defaultValue: 'cdr-space-half-x' },
  { name: '--cdr-banner-icon-left-size', defaultValue: '2.2rem' },
  { name: '--cdr-banner-icon-left-margin', defaultValue: 'cdr-space-quarter-x' },
  { name: '--cdr-banner-icon-left-stroke-width', defaultValue: '0.4rem' },
  { name: '--cdr-banner-icon-left-paint-order', defaultValue: 'stroke fill' },
  { name: '--cdr-banner-icon-right-size', defaultValue: '2rem' },
  { name: '--cdr-banner-info-action-max-height', defaultValue: '3.2rem' },
  { name: '--cdr-banner-info-action-width', defaultValue: '4rem' },
  { name: '--cdr-banner-info-action-icon-size', defaultValue: '2.2rem' },
  { name: '--cdr-banner-prominence', defaultValue: 'cdr-prominence-raised' },
];

export const Reference: Story = {
  name: 'Reference',
  render: () => ({
    components: { CustomPropertiesReference },
    setup: () => ({ baseDefaults }),
    template: `
      <CustomPropertiesReference
        component="banner"
        :base-defaults="baseDefaults"
        base-description="Layout, spacing, and stroke values for the banner shell and its icon slots."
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
          CdrBanner is styled through <code>--cdr-banner-*</code> CSS custom properties.
          The default type uses the unscoped names (<code>--cdr-banner-surface</code>),
          and each status type adds its own scope
          (<code>--cdr-banner-info-surface</code>, <code>--cdr-banner-success-surface</code>,
          and so on). Re-theme a banner by overriding these custom properties instead of forking
          <code>CdrBanner.module.scss</code>.
        </p>
        <p>
          Each status scope exposes the same roles: <code>surface</code> (background),
          <code>border</code> (left rule), <code>icon</code> (fill), <code>outline</code>,
          <code>icon-left-surface</code>, and <code>icon-stroke</code>. Every property falls back
          to a Cedar semantic token, e.g.
          <code>var(--cdr-banner-info-surface, var(--cdr-feedback-surface-info-faint))</code>.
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
          <li>Theming banners for a surface or a one-off message</li>
          <li>Trying a new status treatment against the semantic palette</li>
          <li>Adjusting a single role (for example, only the icon fill) without forking styles</li>
        </ul>

        <h4>When not to use</h4>
        <ul>
          <li>To restyle every status at once — prefer the semantic feedback tokens so all components move together</li>
          <li>To change layout or behavior — these properties only cover documented styling values</li>
          <li>To hardcode brand values per page — that bypasses the token system and drifts out of sync</li>
        </ul>
      </div>
    `,
  }),
};
