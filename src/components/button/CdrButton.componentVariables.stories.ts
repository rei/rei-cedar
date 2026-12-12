import type { Meta, StoryObj } from '@storybook/vue3';
import { computed, ref } from 'vue';
import CdrButton from './CdrButton.vue';
import CustomPropertyPlayground from '../../../.storybook/docs/CustomPropertyPlayground.vue';
import {
  renderTable,
  hookTableRows,
  type VarRow,
} from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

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
    docs: { page: CustomPropertiesDocsPage },
  },
};

export default meta;
type Story = StoryObj<typeof CdrButton>;

// ─── Overview ───────────────────────────────────────────────────────────────

export const Overview: Story = {
  name: 'Overview',
  render: () => ({
    template: `
      <div class="var-api-page">
        <h2>What custom properties are</h2>
        <p>
          CdrButton's colors, spacing, and typography are driven by a set of
          <code>--cdr-button-*</code> CSS custom properties — its stylesheet contains no brand
          color values, so you can re-theme a button, or build a variant, without forking Cedar.
        </p>
        <p>
          Primary buttons read the unscoped properties: <code>--cdr-button-&lt;role&gt;</code> for
          the resting state and <code>--cdr-button-&lt;role&gt;-&lt;state&gt;</code> for
          <code>hover</code>, <code>focus</code>, <code>active</code>, and <code>disabled</code>
          — for example, <code>--cdr-button-surface</code> and
          <code>--cdr-button-surface-hover</code>. Each other variant reads its own scope:
          <code>--cdr-button-secondary-*</code>, <code>--cdr-button-dark-*</code>,
          <code>--cdr-button-sale-*</code>, <code>--cdr-button-link-*</code>,
          <code>--cdr-button-icon-only-*</code>, and
          <code>--cdr-button-with-background-*</code>. The reference table below lists every
          name.
        </p>

        <h2>Resolution order (lowest → highest precedence)</h2>
        <div class="cascade-list">
          <div><span class="step-num">1</span>Component defaults — set once on <code>.cdr-button</code> (layout, typography, transitions)</div>
          <div><span class="step-num">2</span>Variant class — <code>.cdr-button--primary</code> / <code>--secondary</code> / <code>--dark</code> / <code>--sale</code> set color + elevation per state</div>
          <div><span class="step-num">3</span>Size class — <code>.cdr-button--small</code> / <code>--medium</code> / <code>--large</code> (and responsive <code>@xs/@sm/@md/@lg</code> variants) set typography + spacing</div>
          <div><span class="step-num">4</span>State pseudo-class — <code>:hover</code>, <code>:focus-visible</code>, <code>:active</code>, <code>[disabled]</code> read the <code>-hover</code> / <code>-focus</code> / <code>-active</code> / <code>-disabled</code> suffixed property, which falls back to that state's Cedar semantic token — not the resting value</div>
          <div><span class="step-num">5</span>Inline style override — anything you set via the <code>style</code> attribute on the rendered element wins over all of the above</div>
        </div>
        <p>
          This means the safest way to customize a button is to override the property at the
          narrowest scope you need (inline style for a one-off instance, a wrapper class for a
          whole surface). Overriding a resting property never changes its hover, focus, active,
          or disabled appearance — each state has its own property. The reference table below
          lists every property; try them in the playground.
        </p>

        <h2>Where values come from</h2>
        <p>
          Every property's built-in fallback is a Cedar semantic token — for example,
          <code>--cdr-button-surface</code> falls back to
          <code>--cdr-action-surface-brand</code>. Set the property to override the token;
          leave it unset to inherit Cedar's default.
        </p>
      </div>
    `,
  }),
};

// ─── Live Playground ──────────────────────────────────────────────────────
// Layout/typography defaults are not hooks, so the page supplies their options
// here. Color hooks and their state variants come from the generated hook data.

const layoutRows = [
  {
    name: '--cdr-button-radius',
    defaultValue: 'var(--cdr-radius-softer)',
    note: 'Resting border radius.',
    options: [
      'var(--cdr-radius-sharp)',
      'var(--cdr-radius-softest)',
      'var(--cdr-radius-softer)',
      'var(--cdr-radius-soft)',
      'var(--cdr-radius-round)',
    ],
  },
  {
    name: '--cdr-button-padding',
    defaultValue: 'var(--cdr-space-inset-one-x-squish)',
    note: 'Resting padding.',
    options: [
      'var(--cdr-space-inset-half-x)',
      'var(--cdr-space-inset-three-quarter-x-squish)',
      'var(--cdr-space-inset-one-x-squish)',
      'var(--cdr-space-inset-one-and-a-half-x-squish)',
      'var(--cdr-space-inset-two-x-squish)',
    ],
  },
  {
    name: '--cdr-button-font-size',
    defaultValue: '1.6rem',
    options: ['1.4rem', '1.6rem'],
  },
  {
    name: '--cdr-button-font-weight',
    defaultValue: '500',
    options: ['400', '500', '600', '700'],
  },
  {
    name: '--cdr-button-letter-spacing',
    defaultValue: '-0.008rem',
    options: ['normal', '-0.008rem', '0.02em', '0.04em'],
  },
  {
    name: '--cdr-button-icon-size',
    defaultValue: 'var(--cdr-icon-size)',
    options: ['var(--cdr-icon-size-sm)', 'var(--cdr-icon-size)', 'var(--cdr-icon-size-lg)'],
  },
  {
    name: '--cdr-button-icon-gap',
    defaultValue: 'var(--cdr-space-quarter-x)',
    note: 'Space between an icon and the label.',
    options: [
      'var(--cdr-space-eighth-x)',
      'var(--cdr-space-quarter-x)',
      'var(--cdr-space-half-x)',
      'var(--cdr-space-three-quarter-x)',
      'var(--cdr-space-one-x)',
    ],
  },
  {
    name: '--cdr-button-icon-only-radius',
    defaultValue: 'var(--cdr-radius-soft)',
    note: 'Border radius for icon-only buttons.',
    options: [
      'var(--cdr-radius-sharp)',
      'var(--cdr-radius-softest)',
      'var(--cdr-radius-softer)',
      'var(--cdr-radius-soft)',
      'var(--cdr-radius-round)',
    ],
  },
  {
    name: '--cdr-button-icon-only-padding',
    defaultValue: 'var(--cdr-space-inset-half-x)',
    note: 'Padding for icon-only buttons.',
    options: [
      'var(--cdr-space-inset-quarter-x)',
      'var(--cdr-space-inset-half-x)',
      'var(--cdr-space-inset-three-quarter-x)',
      'var(--cdr-space-inset-one-x)',
    ],
  },
];

const variantOptions = ['primary', 'secondary', 'dark', 'sale', 'link'];

const buttonScopes = [
  { match: 'secondary', label: 'Secondary' },
  { match: 'dark', label: 'Dark' },
  { match: 'sale', label: 'Sale' },
  { match: 'link', label: 'Link' },
  { match: 'icon-only', label: 'Icon only' },
  { match: 'with-background', label: 'With background' },
];

export const LivePlayground: Story = {
  name: 'Live Playground',
  render: () => ({
    components: { CdrButton, CustomPropertyPlayground },
    setup() {
      return { layoutRows, variantOptions, buttonScopes };
    },
    data() {
      return { variant: 'primary' };
    },
    template: `
      <CustomPropertyPlayground
        component="button"
        :scopes="buttonScopes"
        :extra-rows="layoutRows"
        description="Pick a variant, then override any custom property from the dropdowns. The preview updates live; copy the generated style attribute into your app. Hover, press, or Tab to the preview to see -hover, -active, and -focus overrides — the preview can't render a disabled button, so test -disabled in your app. Overrides for other variants apply when you switch the modifier dropdown."
      >
        <template #controls-before>
          <label class="cpp__control">
            <span class="cpp__name">modifier</span>
            <select v-model="variant">
              <option v-for="option in variantOptions" :key="option" :value="option">{{ option }}</option>
            </select>
            <span class="hint">Sets the variant the preview and overrides apply to.</span>
          </label>
        </template>
        <template #preview="{ style }">
          <CdrButton :modifier="variant" :style="style">Add to Cart</CdrButton>
        </template>
      </CustomPropertyPlayground>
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
    setup() {
      const showStates = ref(false);
      const hookTableHtml = computed(() =>
        renderTable(
          ['Custom property', 'Resolves to', 'States', 'What it styles'],
          hookTableRows('button'),
          showStates.value,
        ),
      );
      const baseTableHtml = computed(() =>
        renderTable(['Custom property', 'Resolves to'], baseDefaults, showStates.value),
      );
      return { showStates, hookTableHtml, baseTableHtml };
    },
    template: `
      <div class="var-api-page">
        <h2>Custom properties</h2>
        <p>What each custom property resolves to, its state variants, and what it styles.</p>
        <label class="state-toggle">
          <input type="checkbox" v-model="showStates" /> Show state properties
        </label>
        <div v-html="hookTableHtml"></div>
        <h2>Base defaults</h2>
        <p>Set once on <code>.cdr-button</code>; most are also re-declared per size class.</p>
        <div v-html="baseTableHtml"></div>
        <p>
          Values are generated from CdrButton's Cedar token contract; see the Cedar
          contributing guide to change them.
        </p>
      </div>
    `,
  }),
};
