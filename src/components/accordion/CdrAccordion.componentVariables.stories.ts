import type { Meta, StoryObj } from '@storybook/vue3';
import CdrAccordion from './CdrAccordion.vue';
import CustomPropertiesReference from '../../../.storybook/docs/CustomPropertiesReference.vue';
import type { VarRow } from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

/**
 * Documentation-only companion to `Components/Accordion`. It documents the
 * `--cdr-accordion-*` CSS custom properties CdrAccordion exposes, how the cascade
 * resolves a value. To try overrides live, open the Design tab on any of the
 * component's stories.
 */
const meta: Meta<typeof CdrAccordion> = {
  title: 'Components/Accordion/Custom properties',
  component: CdrAccordion,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      page: CustomPropertiesDocsPage,
      description: {
        component:
          'CdrAccordion is themed through `--cdr-accordion-*` CSS custom properties, including separate `label` and `content` scopes. This page documents the full set; the Design tab on any component story lets you try overrides live.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CdrAccordion>;

// ─── Reference ──────────────────────────────────────────────────────────────
// Color rows are generated from styles/vars/CdrAccordion.hooks.scss via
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
    components: { CustomPropertiesReference },
    setup: () => ({ baseDefaults }),
    template: `
      <CustomPropertiesReference
        component="accordion"
        :base-defaults="baseDefaults"
        base-description="Layout, spacing, and transition values declared once on the accordion root."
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
          CdrAccordion is styled through two layers of CSS custom properties:
          <code>--cdr-accordion-*</code> custom properties generated from the token
          contract, and <code>--cdr-accordion-*</code> base defaults for layout and typography.
          You can re-theme the component by overriding these custom properties instead of forking
          <code>CdrAccordion.module.scss</code>.
        </p>
        <p>
          Color custom properties follow the pattern
          <code>--cdr-accordion-{element}-{property}[-{state}]</code>:
          a role of <code>surface</code> (background), <code>text</code>, <code>border</code>,
          or <code>icon</code> (fill), plus an optional <code>hover</code>,
          <code>focus</code>, <code>active</code>, or <code>disabled</code> state suffix.
          Each one falls back to a Cedar semantic token (two <code>var()</code> levels —
          e.g. <code>var(--cdr-accordion-label-text, var(--cdr-control-text-neutral-prominent))</code>).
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
          <li>Theming a one-off instance with inline style, or a whole surface with a rule that targets the component element</li>
          <li>Prototyping a new variant against the semantic palette</li>
          <li>Fine-tuning a single role (e.g. only the focus border) without forking styles</li>
        </ul>

        <h4>When not to use</h4>
        <ul>
          <li>To restyle across an app — prefer the semantic tokens themselves so every component moves together</li>
          <li>To change layout structure or behavior — these properties only cover documented styling values</li>
          <li>To hardcode brand values per page — that bypasses the token system and drifts out of sync</li>
        </ul>
      </div>
    `,
  }),
};
