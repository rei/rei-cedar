import type { Meta, StoryObj } from '@storybook/vue3';
import CdrAccordion from './CdrAccordion.vue';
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
 * This is a documentation-only companion to `Components/Accordion`. It documents the
 * `--cdr-accordion-*` custom properties and `--cdr-accordion-*` layout variables that CdrAccordion
 * exposes, how the cascade resolves a value, and lets you try overrides live.
 */
const meta: Meta<typeof CdrAccordion> = {
  title: 'Components/Accordion/Custom properties',
  component: CdrAccordion,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: { page: CustomPropertiesDocsPage },
  },
};

export default meta;
type Story = StoryObj<typeof CdrAccordion>;

// ─── Overview ───────────────────────────────────────────────────────────────
export const Overview: Story = {
  name: 'Overview',
  render: () => ({
    template: `${docStyles}
      <div class="var-api-page">
        <h2>What custom properties are</h2>
        <p>
          CdrAccordion is styled through two layers of CSS custom properties:
          <code>--cdr-accordion-*</code> custom properties generated from the token
          contract, and <code>--cdr-accordion-*</code> base defaults for layout and typography.
          You can re-theme the component by overriding these variables instead of forking
          <code>CdrAccordion.module.scss</code>.
        </p>
        <p>
          Color hooks follow the pattern
          <code>--cdr-accordion-{element}-{property}[-{state}]</code>:
          a role of <code>surface</code> (background), <code>text</code>, <code>border</code>,
          or <code>icon</code> (fill), plus an optional <code>hover</code>,
          <code>focus</code>, <code>active</code>, or <code>disabled</code> state suffix.
          Each one falls back to a Cedar semantic token (two <code>var()</code> levels —
          e.g. <code>var(--cdr-accordion-label-text, var(--cdr-control-text-neutral-prominent))</code>).
        </p>

        <h2>Resolution order (lowest → highest precedence)</h2>
        <div class="cascade-list">
          <div><span class="step-num">1</span>Cedar semantic color token — the contract's mapped <code>--cdr-control-*</code> value</div>
          <div><span class="step-num">2</span><code>--cdr-accordion-*</code> custom property — set it anywhere up the tree to retint the component</div>
          <div><span class="step-num">3</span><code>--cdr-accordion-*</code> base defaults — layout/typography captured from the contract</div>
          <div><span class="step-num">4</span>Inline style override — anything you set via the <code>style</code> attribute wins over all of the above</div>
        </div>

        <h2>When to use</h2>
        <ul>
          <li>Theming a one-off instance (inline style) or a surface section (wrapper class)</li>
          <li>Prototyping a new variant against the semantic palette</li>
          <li>Fine-tuning a single role (e.g. only the focus border) without forking styles</li>
        </ul>

        <h2>When not to use</h2>
        <ul>
          <li>To restyle across an app — prefer the semantic tokens themselves so every component moves together</li>
          <li>To change layout structure or behavior — these properties only cover documented styling values</li>
          <li>To hardcode brand values per page — that bypasses the token system and drifts out of sync</li>
        </ul>

        <p>
          Source of truth: <code>src/components/accordion/CdrAccordion.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrAccordion.maps.scss</code> and
          <code>styles/vars/CdrAccordion.hooks.scss</code>. Run <code>pnpm build:maps</code> after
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
    components: { CdrAccordion, CustomPropertyPlayground },
    data() {
      return {
        scopes: [
          { match: 'label', label: 'Label' },
          { match: 'content', label: 'Content' },
        ],
      };
    },
    template: `
      <CustomPropertyPlayground
        component="accordion"
        :scopes="scopes"
        description="Override any custom property from the dropdowns. The preview updates live; copy the generated style attribute into your app. Hover, press, or Tab to the header to see -hover, -active, and -focus overrides."
      >
        <template #preview="{ style }">
          <CdrAccordion label="Accordion label" :opened="true" :style="style">
            <p style="margin: 0;">
              Panel content inherits the content hooks — override
              --cdr-accordion-content-* to retint it.
            </p>
          </CdrAccordion>
        </template>
      </CustomPropertyPlayground>
    `,
  }),
};

// ─── Reference tables ───────────────────────────────────────────────────────
// Hook rows are generated from styles/vars/CdrAccordion.hooks.scss via
// pnpm storybook:hook-docs; the base defaults below are the only
// hand-authored values on this page.

const baseDefaults: VarRow[] = [
  { name: '--cdr-accordion-button-padding', defaultValue: 'cdr-space-inset-one-x' },
  { name: '--cdr-accordion-icon-margin-left', defaultValue: 'cdr-space-one-x' },
  { name: '--cdr-accordion-icon-transition-duration', defaultValue: 'cdr-duration-3-x' },
  {
    name: '--cdr-accordion-content-container-transition-duration',
    defaultValue: 'cdr-duration-3-x',
  },
  { name: '--cdr-accordion-content-padding-top', defaultValue: 'cdr-space-half-x' },
  { name: '--cdr-accordion-content-padding-inline', defaultValue: 'cdr-space-one-x' },
  { name: '--cdr-accordion-content-padding-bottom', defaultValue: 'cdr-space-one-x' },
  {
    name: '--cdr-accordion-compact-button-padding',
    defaultValue: 'cdr-space-inset-three-quarter-x',
  },
  { name: '--cdr-accordion-border-aligned-margin-inline', defaultValue: 'cdr-space-inset-one-x' },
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
          Every public hook, generated from <code>styles/vars/CdrAccordion.hooks.scss</code> —
          what each one resolves to, its state variants, and what it styles.
        </p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('accordion'), true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('accordion'), false)}</div>
        <h2>Base defaults</h2>
        <p>Layout and spacing values declared once on <code>.cdr-accordion</code>. Token references compile to literal values.</p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, false)}</div>
        <p>
          Source of truth: <code>src/components/accordion/CdrAccordion.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrAccordion.maps.scss</code> and <code>styles/vars/CdrAccordion.hooks.scss</code>. Run <code>pnpm build:maps</code> after
          editing the contract.
        </p>
      </div>
    `,
  }),
};
