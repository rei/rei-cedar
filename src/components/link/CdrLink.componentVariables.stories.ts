import type { Meta, StoryObj } from '@storybook/vue3';
import CdrLink from './CdrLink.vue';
import CustomPropertiesReference from '../../../.storybook/docs/CustomPropertiesReference.vue';
import type { VarRow } from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

/**
 * Documentation-only companion to `Components/Link`. It documents the
 * `--cdr-link-*` CSS custom properties CdrLink exposes, how the cascade
 * resolves a value. To try overrides live, open the Design tab on any of the
 * component's stories.
 */
const meta: Meta<typeof CdrLink> = {
  title: 'Components/Link/Custom properties',
  component: CdrLink,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      page: CustomPropertiesDocsPage,
      description: {
        component:
          'CdrLink is themed through `--cdr-link-*` CSS custom properties. This page documents the full set, including the variant scopes; the Design tab on any component story lets you try overrides live.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CdrLink>;

// ─── Reference ──────────────────────────────────────────────────────────────
// Color rows are generated from styles/vars/CdrLink.hooks.scss via
// pnpm storybook:hook-docs; the base defaults below are the only
// hand-authored values on this page.

const baseDefaults: VarRow[] = [
  { name: '--cdr-link-padding', defaultValue: '0' },
  { name: '--cdr-link-font-family', defaultValue: 'inherit' },
  { name: '--cdr-link-font-size', defaultValue: 'inherit' },
  { name: '--cdr-link-line-height', defaultValue: 'inherit' },
  { name: '--cdr-link-border', defaultValue: '0' },
  { name: '--cdr-link-align-items', defaultValue: 'center' },
  { name: '--cdr-link-background-color', defaultValue: 'transparent' },
  { name: '--cdr-link-cursor', defaultValue: 'pointer' },
  { name: '--cdr-link-display', defaultValue: 'inline-flex' },
  { name: '--cdr-link-margin', defaultValue: '0' },
  { name: '--cdr-link-outline', defaultValue: 'none' },
  { name: '--cdr-link-vertical-align', defaultValue: 'top' },
  { name: '--cdr-link-text-decoration', defaultValue: 'underline' },
  { name: '--cdr-link-text-decoration-hover', defaultValue: 'none' },
];

export const Reference: Story = {
  name: 'Reference',
  render: () => ({
    components: { CustomPropertiesReference },
    setup: () => ({ baseDefaults }),
    template: `
      <CustomPropertiesReference
        component="link"
        :base-defaults="baseDefaults"
        base-description="Layout and affordance values declared once on the link root."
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
          CdrLink is styled through <code>--cdr-link-*</code> CSS custom properties. The
          default link exposes <code>--cdr-link-text</code>, <code>--cdr-link-icon</code>,
          and the <code>hover</code>/<code>focus</code>/<code>active</code> text variants.
          Neutral links use the <code>--cdr-link-neutral-*</code> scope. You can re-theme a
          link by overriding these custom properties instead of forking
          <code>CdrLink.module.scss</code>.
        </p>
        <p>
          Every property falls back to a Cedar semantic action token, e.g.
          <code>var(--cdr-link-text, var(--cdr-action-text-trigger))</code>. The
          <code>--cdr-link-display</code>, <code>--cdr-link-cursor</code>, and
          <code>--cdr-link-text-decoration*</code> defaults cover layout and affordance.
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
          <li>Placing a link on a colored surface that needs a different resting or hover color</li>
          <li>Matching inline links to a one-off editorial treatment</li>
          <li>Removing or restoring the underline without forking the component</li>
        </ul>

        <h4>When not to use</h4>
        <ul>
          <li>To restyle every link in an app — prefer the semantic action tokens so all components move together</li>
          <li>To change href, target, or behavior — these properties only cover documented styling values</li>
          <li>To hardcode brand values per page — that bypasses the token system and drifts out of sync</li>
        </ul>
      </div>
    `,
  }),
};
