import type { Meta, StoryObj } from '@storybook/vue3';
import CdrToast from './CdrToast.vue';
import CustomPropertiesReference from '../../../.storybook/docs/CustomPropertiesReference.vue';
import type { VarRow } from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

/**
 * Documentation-only companion to `Components/Toast`. It documents the
 * `--cdr-toast-*` CSS custom properties CdrToast exposes, how the cascade
 * resolves a value. To try overrides live, open the Design tab on any of the
 * component's stories.
 */
const meta: Meta<typeof CdrToast> = {
  title: 'Components/Toast/Custom properties',
  component: CdrToast,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      page: CustomPropertiesDocsPage,
      description: {
        component:
          'CdrToast is themed through `--cdr-toast-*` CSS custom properties, with one scope per status type plus the close button. This page documents the full set; the Design tab on any component story lets you try overrides live.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CdrToast>;

// ─── Reference ──────────────────────────────────────────────────────────────
// Color rows are generated from styles/vars/CdrToast.hooks.scss via
// pnpm storybook:hook-docs; the base defaults below are the only
// hand-authored values on this page.

const baseDefaults: VarRow[] = [
  { name: '--cdr-toast-left-border-width', defaultValue: '0.4rem' },
  { name: '--cdr-toast-left-border-style', defaultValue: 'solid' },
  { name: '--cdr-toast-margin-bottom', defaultValue: 'cdr-space-one-x' },
  { name: '--cdr-toast-main-min-height', defaultValue: '3.2rem' },
  { name: '--cdr-toast-message-padding', defaultValue: '0.7rem' },
  { name: '--cdr-toast-icon-left-width', defaultValue: '3.2rem' },
  { name: '--cdr-toast-icon-left-size', defaultValue: '2.2rem' },
  { name: '--cdr-toast-icon-left-margin', defaultValue: 'cdr-space-quarter-x' },
  { name: '--cdr-toast-icon-left-stroke-width', defaultValue: '0.4rem' },
  { name: '--cdr-toast-icon-left-paint-order', defaultValue: 'stroke fill' },
  { name: '--cdr-toast-close-button-max-height', defaultValue: '3.2rem' },
  { name: '--cdr-toast-close-button-icon-size', defaultValue: '2.2rem' },
  { name: '--cdr-toast-prominence', defaultValue: 'cdr-prominence-floating' },
];

export const Reference: Story = {
  name: 'Reference',
  render: () => ({
    components: { CustomPropertiesReference },
    setup: () => ({ baseDefaults }),
    template: `
      <CustomPropertiesReference
        component="toast"
        :base-defaults="baseDefaults"
        base-description="Layout, spacing, and stroke values for the toast shell, icon slot, and close button."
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
          CdrToast is styled through <code>--cdr-toast-*</code> CSS custom properties. The
          default type uses the unscoped names (<code>--cdr-toast-surface</code>), and each
          status type adds its own scope (<code>--cdr-toast-info-surface</code>,
          <code>--cdr-toast-success-surface</code>, and so on). There is also a
          <code>--cdr-toast-close-button-*</code> scope for the dismiss control. Re-theme a
          toast by overriding these custom properties instead of forking
          <code>CdrToast.module.scss</code>.
        </p>
        <p>
          Each status scope exposes the same roles: <code>surface</code> (background),
          <code>border</code> (left rule), <code>icon</code> (fill), <code>outline</code>,
          <code>icon-left-surface</code>, and <code>icon-stroke</code>. Every property falls back
          to a Cedar semantic feedback token, e.g.
          <code>var(--cdr-toast-info-surface, var(--cdr-feedback-surface-info-faint))</code>.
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
          <li>Theming toasts for a surface or a one-off message</li>
          <li>Trying a new status treatment against the semantic palette</li>
          <li>Adjusting a single role (for example, only the close-button icon) without forking styles</li>
        </ul>

        <h4>When not to use</h4>
        <ul>
          <li>To restyle every status at once — prefer the semantic feedback tokens so all components move together</li>
          <li>To change layout or timing behavior — these properties only cover documented styling values</li>
          <li>To hardcode brand values per page — that bypasses the token system and drifts out of sync</li>
        </ul>
      </div>
    `,
  }),
};
