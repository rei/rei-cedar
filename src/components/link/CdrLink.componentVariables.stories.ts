import type { Meta, StoryObj } from '@storybook/vue3';
import CdrLink from './CdrLink.vue';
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
 * This is a documentation-only companion to `Components/Link`. It documents the
 * `--cdr-link-*` custom properties that CdrLink exposes, how the cascade resolves
 * a value, and lets you try overrides live.
 */
const meta: Meta<typeof CdrLink> = {
  title: 'Components/Link/Custom properties',
  component: CdrLink,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: { page: CustomPropertiesDocsPage },
  },
};

export default meta;
type Story = StoryObj<typeof CdrLink>;

// ─── Overview ───────────────────────────────────────────────────────────────
export const Overview: Story = {
  name: 'Overview',
  render: () => ({
    template: `${docStyles}
      <div class="var-api-page">
        <h2>What custom properties are</h2>
        <p>
          CdrLink is styled through <code>--cdr-link-*</code> CSS custom properties. The
          default link exposes <code>--cdr-link-text</code>, <code>--cdr-link-icon</code>,
          and the <code>hover</code>/<code>focus</code>/<code>active</code> text variants.
          Neutral links use the <code>--cdr-link-neutral-*</code> scope. You can re-theme a
          link by overriding these variables instead of forking
          <code>CdrLink.module.scss</code>.
        </p>
        <p>
          Every hook falls back to a Cedar semantic action token, e.g.
          <code>var(--cdr-link-text, var(--cdr-action-text-trigger))</code>. The
          <code>--cdr-link-display</code>, <code>--cdr-link-cursor</code>, and
          <code>--cdr-link-text-decoration*</code> defaults cover layout and affordance.
        </p>

        <h2>Resolution order (lowest → highest precedence)</h2>
        <div class="cascade-list">
          <div><span class="step-num">1</span>Cedar semantic action token — the contract's mapped <code>--cdr-action-*</code> value</div>
          <div><span class="step-num">2</span><code>--cdr-link-*</code> custom property — set it anywhere up the tree to retint every link</div>
          <div><span class="step-num">3</span>Link modifier or state — the <code>neutral</code> modifier and <code>:hover</code>/<code>:focus-visible</code>/<code>:active</code> select the suffixed variable</div>
          <div><span class="step-num">4</span>Inline style override — anything you set via the <code>style</code> attribute wins over all of the above</div>
        </div>

        <h2>When to use</h2>
        <ul>
          <li>Placing a link on a colored surface that needs a different resting or hover color</li>
          <li>Matching inline links to a one-off editorial treatment</li>
          <li>Removing or restoring the underline without forking the component</li>
        </ul>

        <h2>When not to use</h2>
        <ul>
          <li>To restyle every link in an app — prefer the semantic action tokens so all components move together</li>
          <li>To change href, target, or behavior — these properties only cover documented styling values</li>
          <li>To hardcode brand values per page — that bypasses the token system and drifts out of sync</li>
        </ul>

        <p>
          Source of truth: <code>src/components/link/CdrLink.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrLink.maps.scss</code> and
          <code>styles/vars/CdrLink.hooks.scss</code>. Run <code>pnpm build:maps</code> after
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
    components: { CdrLink, CustomPropertyPlayground },
    data() {
      return {
        scopes: [{ match: 'neutral', label: 'Neutral' }],
        modifier: 'default',
      };
    },
    template: `
      <CustomPropertyPlayground
        component="link"
        :scopes="scopes"
        description="Pick a modifier, then override any custom property from the dropdowns. The preview updates live; copy the generated style attribute into your app. Hover, press, or Tab to the link to see -hover, -active, and -focus overrides."
      >
        <template #controls-before>
          <label class="cpp__control">
            <span class="cpp__name">modifier</span>
            <select v-model="modifier">
              <option value="default">default</option>
              <option value="standalone">standalone</option>
            </select>
            <span class="hint">Sets the link modifier the preview renders with.</span>
          </label>
        </template>
        <template #preview="{ style }">
          <CdrLink href="#" :modifier="modifier" :style="style">Camping equipment</CdrLink>
        </template>
      </CustomPropertyPlayground>
    `,
  }),
};

// ─── Reference tables ───────────────────────────────────────────────────────
// Hook rows are generated from styles/vars/CdrLink.hooks.scss via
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
    data() {
      return { showStates: true };
    },
    template: `${docStyles}
      <div class="var-api-page">
        ${stateToggle}
        <h2>Public custom properties</h2>
        <p>
          Every public hook, generated from <code>styles/vars/CdrLink.hooks.scss</code> —
          what each one resolves to, its state variants, and what it styles.
        </p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('link'), true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('link'), false)}</div>
        <h2>Base defaults</h2>
        <p>Layout and affordance values declared once on <code>.cdr-link</code>.</p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, false)}</div>
        <p>
          Source of truth: <code>src/components/link/CdrLink.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrLink.maps.scss</code> and
          <code>styles/vars/CdrLink.hooks.scss</code>. Run <code>pnpm build:maps</code> after
          editing the contract.
        </p>
      </div>
    `,
  }),
};
