import type { Meta, StoryObj } from '@storybook/vue3';
import CdrToast from './CdrToast.vue';
import CustomPropertyPlayground from '../../../.storybook/docs/CustomPropertyPlayground.vue';
import CdrButton from '../button/CdrButton.vue';
import {
  docStyles,
  stateToggle,
  renderTable,
  hookTableRows,
  type VarRow,
} from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

/**
 * This is a documentation-only companion to `Components/Toast`. It documents the
 * `--cdr-toast-*` custom properties that CdrToast exposes, how the cascade resolves
 * a value, and lets you try overrides live.
 */
const meta: Meta<typeof CdrToast> = {
  title: 'Components/Toast/Custom properties',
  component: CdrToast,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: { page: CustomPropertiesDocsPage },
  },
};

export default meta;
type Story = StoryObj<typeof CdrToast>;

// ─── Overview ───────────────────────────────────────────────────────────────
export const Overview: Story = {
  name: 'Overview',
  render: () => ({
    template: `${docStyles}
      <div class="var-api-page">
        <h2>What custom properties are</h2>
        <p>
          CdrToast is styled through <code>--cdr-toast-*</code> CSS custom properties. The
          default type uses the unscoped names (<code>--cdr-toast-surface</code>), and each
          status type adds its own scope (<code>--cdr-toast-info-surface</code>,
          <code>--cdr-toast-success-surface</code>, and so on). There is also a
          <code>--cdr-toast-close-button-*</code> scope for the dismiss control. Re-theme a
          toast by overriding these variables instead of forking
          <code>CdrToast.module.scss</code>.
        </p>
        <p>
          Each status scope exposes the same roles: <code>surface</code> (background),
          <code>border</code> (left rule), <code>icon</code> (fill), <code>outline</code>,
          <code>icon-left-surface</code>, and <code>icon-stroke</code>. Every hook falls back
          to a Cedar semantic feedback token, e.g.
          <code>var(--cdr-toast-info-surface, var(--cdr-feedback-surface-info-faint))</code>.
        </p>

        <h2>Resolution order (lowest → highest precedence)</h2>
        <div class="cascade-list">
          <div><span class="step-num">1</span>Cedar semantic feedback token — the contract's mapped <code>--cdr-feedback-*</code> value</div>
          <div><span class="step-num">2</span><code>--cdr-toast-*</code> custom property — set it anywhere up the tree to retint one type</div>
          <div><span class="step-num">3</span>Toast type class — <code>--default</code>, <code>--info</code>, <code>--success</code>, <code>--warning</code>, or <code>--error</code> selects the scope</div>
          <div><span class="step-num">4</span>Inline style override — anything you set via the <code>style</code> attribute wins over all of the above</div>
        </div>

        <h2>When to use</h2>
        <ul>
          <li>Theming toasts for a surface or a one-off message</li>
          <li>Trying a new status treatment against the semantic palette</li>
          <li>Adjusting a single role (for example, only the close-button icon) without forking styles</li>
        </ul>

        <h2>When not to use</h2>
        <ul>
          <li>To restyle every status at once — prefer the semantic feedback tokens so all components move together</li>
          <li>To change layout or timing behavior — these properties only cover documented styling values</li>
          <li>To hardcode brand values per page — that bypasses the token system and drifts out of sync</li>
        </ul>

        <p>
          Source of truth: <code>src/components/toast/CdrToast.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrToast.maps.scss</code> and
          <code>styles/vars/CdrToast.hooks.scss</code>. Run <code>pnpm build:maps</code> after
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
    components: { CdrToast, CdrButton, CustomPropertyPlayground },
    data() {
      return {
        scopes: [
          { match: 'info', label: 'Info' },
          { match: 'success', label: 'Success' },
          { match: 'warning', label: 'Warning' },
          { match: 'error', label: 'Error' },
          { match: 'close-button', label: 'Close button' },
        ],
        isOpen: false,
        type: 'info',
      };
    },
    template: `
      <CustomPropertyPlayground
        component="toast"
        :scopes="scopes"
        description="Pick a type, show the toast, then override any custom property from the dropdowns. The preview updates live; copy the generated style attribute into your app. Overrides for other types apply when you switch the type dropdown."
      >
        <template #controls-before>
          <label class="cpp__control">
            <span class="cpp__name">type</span>
            <select v-model="type">
              <option value="info">info</option>
              <option value="success">success</option>
              <option value="warning">warning</option>
              <option value="error">error</option>
            </select>
            <span class="hint">Sets the status type the preview and overrides apply to.</span>
          </label>
        </template>
        <template #preview="{ style }">
          <CdrButton @click="isOpen = true">Show toast</CdrButton>
          <CdrToast :type="type" :open="isOpen" :style="style" @closed="isOpen = false">
            Free shipping on orders over $50.
          </CdrToast>
        </template>
      </CustomPropertyPlayground>
    `,
  }),
};

// ─── Reference tables ───────────────────────────────────────────────────────
// Hook rows are generated from styles/vars/CdrToast.hooks.scss via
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
    data() {
      return { showStates: true };
    },
    template: `${docStyles}
      <div class="var-api-page">
        ${stateToggle}
        <h2>Public custom properties</h2>
        <p>
          Every public hook, generated from <code>styles/vars/CdrToast.hooks.scss</code> —
          what each one resolves to, its state variants, and what it styles. Type-scoped
          hooks are grouped by their prefix in the table.
        </p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('toast'), true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('toast'), false)}</div>
        <h2>Base defaults</h2>
        <p>Layout and spacing values declared once on <code>.cdr-toast</code>. Token references compile to literal values.</p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, false)}</div>
        <p>
          Source of truth: <code>src/components/toast/CdrToast.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrToast.maps.scss</code> and
          <code>styles/vars/CdrToast.hooks.scss</code>. Run <code>pnpm build:maps</code> after
          editing the contract.
        </p>
      </div>
    `,
  }),
};
