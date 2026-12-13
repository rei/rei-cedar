import type { Meta, StoryObj } from '@storybook/vue3';
import CdrBanner from './CdrBanner.vue';
import CustomPropertyPlayground from '../../../.storybook/docs/CustomPropertyPlayground.vue';
import {
  docStyles,
  stateToggle,
  renderTable,
  hookTableRows,
  type VarRow,
} from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

/**
 * This is a documentation-only companion to `Components/Banner`. It documents the
 * `--cdr-banner-*` custom properties that CdrBanner exposes, how the cascade resolves
 * a value, and lets you try overrides live.
 */
const meta: Meta<typeof CdrBanner> = {
  title: 'Components/Banner/Custom properties',
  component: CdrBanner,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: { page: CustomPropertiesDocsPage },
  },
};

export default meta;
type Story = StoryObj<typeof CdrBanner>;

// ─── Overview ───────────────────────────────────────────────────────────────
export const Overview: Story = {
  name: 'Overview',
  render: () => ({
    template: `${docStyles}
      <div class="var-api-page">
        <h2>What custom properties are</h2>
        <p>
          CdrBanner is styled through <code>--cdr-banner-*</code> CSS custom properties.
          The default type uses the unscoped names (<code>--cdr-banner-surface</code>),
          and each status type adds its own scope
          (<code>--cdr-banner-info-surface</code>, <code>--cdr-banner-success-surface</code>,
          and so on). Re-theme a banner by overriding these variables instead of forking
          <code>CdrBanner.module.scss</code>.
        </p>
        <p>
          Each status scope exposes the same roles: <code>surface</code> (background),
          <code>border</code> (left rule), <code>icon</code> (fill), <code>outline</code>,
          <code>icon-left-surface</code>, and <code>icon-stroke</code>. Every hook falls back
          to a Cedar semantic token, e.g.
          <code>var(--cdr-banner-info-surface, var(--cdr-feedback-surface-info-faint))</code>.
        </p>

        <h2>Resolution order (lowest → highest precedence)</h2>
        <div class="cascade-list">
          <div><span class="step-num">1</span>Cedar semantic feedback token — the contract's mapped <code>--cdr-feedback-*</code> value</div>
          <div><span class="step-num">2</span><code>--cdr-banner-*</code> custom property — set it anywhere up the tree to retint one type</div>
          <div><span class="step-num">3</span>Banner type class — <code>--default</code>, <code>--info</code>, <code>--success</code>, <code>--warning</code>, or <code>--error</code> selects the scope</div>
          <div><span class="step-num">4</span>Inline style override — anything you set via the <code>style</code> attribute wins over all of the above</div>
        </div>

        <h2>When to use</h2>
        <ul>
          <li>Theming banners for a surface or a one-off message</li>
          <li>Trying a new status treatment against the semantic palette</li>
          <li>Adjusting a single role (for example, only the icon fill) without forking styles</li>
        </ul>

        <h2>When not to use</h2>
        <ul>
          <li>To restyle every status at once — prefer the semantic feedback tokens so all components move together</li>
          <li>To change layout or behavior — these properties only cover documented styling values</li>
          <li>To hardcode brand values per page — that bypasses the token system and drifts out of sync</li>
        </ul>

        <p>
          Source of truth: <code>src/components/banner/CdrBanner.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrBanner.maps.scss</code> and
          <code>styles/vars/CdrBanner.hooks.scss</code>. Run <code>pnpm build:maps</code> after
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
    components: { CdrBanner, CustomPropertyPlayground },
    data() {
      return {
        scopes: [
          { match: 'info', label: 'Info' },
          { match: 'success', label: 'Success' },
          { match: 'warning', label: 'Warning' },
          { match: 'error', label: 'Error' },
          { match: 'message-body', label: 'Message body' },
          { match: 'icon-right', label: 'Right icon' },
        ],
        type: 'info',
      };
    },
    template: `
      <CustomPropertyPlayground
        component="banner"
        :scopes="scopes"
        description="Pick a status type, then override any custom property from the dropdowns. The preview updates live; copy the generated style attribute into your app. Overrides for other status types apply when you switch the type dropdown."
      >
        <template #controls-before>
          <label class="cpp__control">
            <span class="cpp__name">type</span>
            <select v-model="type">
              <option value="default">default</option>
              <option value="info">info</option>
              <option value="success">success</option>
              <option value="warning">warning</option>
              <option value="error">error</option>
            </select>
            <span class="hint">Sets the status type the preview and overrides apply to.</span>
          </label>
        </template>
        <template #preview="{ style }">
          <CdrBanner :type="type" :style="style">Free shipping on orders over $50.</CdrBanner>
        </template>
      </CustomPropertyPlayground>
    `,
  }),
};

// ─── Reference tables ───────────────────────────────────────────────────────
// Hook rows are generated from styles/vars/CdrBanner.hooks.scss via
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
    data() {
      return { showStates: true };
    },
    template: `${docStyles}
      <div class="var-api-page">
        ${stateToggle}
        <h2>Public custom properties</h2>
        <p>
          Every public hook, generated from <code>styles/vars/CdrBanner.hooks.scss</code> —
          what each one resolves to, its state variants, and what it styles. Type-scoped
          hooks are grouped by their prefix in the table.
        </p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('banner'), true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('banner'), false)}</div>
        <h2>Base defaults</h2>
        <p>Layout and spacing values declared once on <code>.cdr-banner</code>. Token references compile to literal values.</p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, false)}</div>
        <p>
          Source of truth: <code>src/components/banner/CdrBanner.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrBanner.maps.scss</code> and
          <code>styles/vars/CdrBanner.hooks.scss</code>. Run <code>pnpm build:maps</code> after
          editing the contract.
        </p>
      </div>
    `,
  }),
};
