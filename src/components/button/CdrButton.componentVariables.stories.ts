import type { Meta, StoryObj } from '@storybook/vue3';
import CdrButton from './CdrButton.vue';
import CustomPropertiesReference from '../../../.storybook/docs/CustomPropertiesReference.vue';
import type { VarRow } from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

/**
 * Documentation-only companion to `Components/Button`. It documents the
 * `--cdr-button-*` CSS custom properties CdrButton exposes and how the cascade
 * resolves a value. To try overrides live, open the Design tab on any of the
 * component's stories.
 */
const meta: Meta<typeof CdrButton> = {
  title: 'Components/Button/Custom properties',
  component: CdrButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      page: CustomPropertiesDocsPage,
      description: {
        component:
          'CdrButton is themed through `--cdr-button-*` CSS custom properties. This page documents the full set; the Design tab on any component story lets you try overrides live.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CdrButton>;

// ─── Reference ──────────────────────────────────────────────────────────────
// Color rows are generated from styles/vars/CdrButton.hooks.scss via
// pnpm storybook:hook-docs; the base defaults below are the only
// hand-authored values on this page.

const baseDefaults: VarRow[] = [
  { name: '--cdr-button-radius', defaultValue: 'var(--cdr-radius-softer)' },
  { name: '--cdr-button-padding', defaultValue: 'var(--cdr-space-inset-one-x-squish)' },
  { name: '--cdr-button-font-family', defaultValue: 'var(--cdr-font-family-sans)' },
  { name: '--cdr-button-font-weight', defaultValue: '500' },
  { name: '--cdr-button-letter-spacing', defaultValue: '-0.008rem' },
  {
    name: '--cdr-button-font-size',
    defaultValue: '1.6rem',
    note: 'Default for medium; each size re-declares it.',
  },
  {
    name: '--cdr-button-line-height',
    defaultValue: '2.2rem',
    note: 'Default for medium; each size re-declares it.',
  },
  {
    name: '--cdr-button-icon-size',
    defaultValue: 'var(--cdr-icon-size)',
    note: 'Default for medium; each size re-declares it.',
  },
  {
    name: '--cdr-button-icon-padding',
    defaultValue: 'var(--cdr-space-one-x)',
    note: 'Default for medium; each size re-declares it.',
  },
  { name: '--cdr-button-icon-gap', defaultValue: 'var(--cdr-space-quarter-x)' },
  { name: '--cdr-button-transition-duration', defaultValue: 'var(--cdr-duration-2-x)' },
  { name: '--cdr-button-transition-timing', defaultValue: 'var(--cdr-timing-function-ease)' },
];

export const Reference: Story = {
  name: 'Reference',
  render: () => ({
    components: { CustomPropertiesReference },
    setup: () => ({ baseDefaults }),
    template: `
      <CustomPropertiesReference
        component="button"
        :base-defaults="baseDefaults"
        base-description="Declared once on the base button; the size classes re-declare the spacing and type values."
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
          CdrButton's colors, spacing, and typography are driven by a set of
          <code>--cdr-button-*</code> CSS custom properties — its stylesheet contains no brand
          color values, so you can re-theme a button, or build a variant, without forking Cedar.
        </p>
        <p>
          Every color variant — primary, secondary, dark, sale, link, icon-only, with-background —
          reads the same root names: <code>--cdr-button-&lt;role&gt;</code> for the resting state
          and <code>--cdr-button-&lt;role&gt;-&lt;state&gt;</code> for <code>hover</code>,
          <code>focus</code>, <code>active</code>, and <code>disabled</code>. That is the whole
          public API: 20 color names, one per role per state. Set a name once and every variant
          reads your value; leave it unset and each variant falls back to its own Cedar semantic
          token (the reference table shows the primary fallbacks, and the Design tab starts each
          variant's story on that variant's values). Variant-scoped names were retired with this
          contract.
        </p>

        <h4>Resolution order (lowest → highest precedence)</h4>
        <div class="cascade-list">
          <div><span class="step-num">1</span>Component defaults — set once on <code>.cdr-button</code> (layout, typography, transitions)</div>
          <div><span class="step-num">2</span>Variant class — <code>.cdr-button--primary</code> / <code>--secondary</code> / <code>--dark</code> / <code>--sale</code> supply each state's semantic-token fallback; every variant reads the same root properties</div>
          <div><span class="step-num">3</span>Size class — <code>.cdr-button--small</code> / <code>--medium</code> / <code>--large</code> (and responsive <code>@xs/@sm/@md/@lg</code> variants) set typography + spacing</div>
          <div><span class="step-num">4</span>State pseudo-class — <code>:hover</code>, <code>:focus-visible</code>, <code>:active</code>, <code>[disabled]</code> read the <code>-hover</code> / <code>-focus</code> / <code>-active</code> / <code>-disabled</code> suffixed property, which falls back to that state's Cedar semantic token — not the resting value</div>
          <div><span class="step-num">5</span>Your override — the same property set on the component element wins over every value above</div>
        </div>
        <p>
          Override the property on the component element itself: inline style for a single
          instance, or a rule that targets the component element for a whole surface. A value
          inherited from an ancestor does not reach the component, because each property is
          declared on the element with its own fallback. Overriding a resting property never
          changes its hover, focus, active, or disabled appearance — each state has its own
          property. The reference table above lists every property; try them from the Design
          tab on any Button story.
        </p>

        <h4>Where values come from</h4>
        <p>
          Every property's built-in fallback is a Cedar semantic token — for example,
          <code>--cdr-button-surface</code> falls back to
          <code>--cdr-action-surface-brand</code> on a primary button and to
          <code>--cdr-action-surface-neutral-faint</code> on a secondary one. Set the property to
          override the token for every variant at once; leave it unset to inherit each variant's
          Cedar default.
        </p>
      </div>
    `,
  }),
};
