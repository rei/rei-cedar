import type { Meta, StoryObj } from '@storybook/vue3';
import CdrPagination from './CdrPagination.vue';
import CustomPropertiesReference from '../../../.storybook/docs/CustomPropertiesReference.vue';
import type { VarRow } from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

/**
 * Documentation-only companion to `Components/Pagination`. It documents the
 * `--cdr-pagination-*` CSS custom properties CdrPagination exposes, how the cascade
 * resolves a value. To try overrides live, open the Design tab on any of the
 * component's stories.
 */
const meta: Meta<typeof CdrPagination> = {
  title: 'Components/Pagination/Custom properties',
  component: CdrPagination,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      page: CustomPropertiesDocsPage,
      description: {
        component:
          'CdrPagination is themed through `--cdr-pagination-*` CSS custom properties. This page documents the full set; the Design tab on any component story lets you try overrides live.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CdrPagination>;

// ─── Reference ──────────────────────────────────────────────────────────────
// Color rows are generated from styles/vars/CdrPagination.hooks.scss via
// pnpm storybook:hook-docs; the base defaults below are the only
// hand-authored values on this page.

const baseDefaults: VarRow[] = [
  { name: '--cdr-pagination-link-padding', defaultValue: 'cdr-space-inset-three-quarter-x-squish' },
  { name: '--cdr-pagination-link-radius', defaultValue: 'cdr-radius-softer' },
  { name: '--cdr-pagination-link-gap', defaultValue: 'cdr-space-quarter-x' },
  { name: '--cdr-pagination-prev-margin-right', defaultValue: 'cdr-space-one-x' },
  { name: '--cdr-pagination-next-margin-left', defaultValue: 'cdr-space-one-x' },
  { name: '--cdr-pagination-caret-margin-right', defaultValue: 'cdr-space-eighth-x' },
  { name: '--cdr-pagination-caret-margin-left', defaultValue: 'cdr-space-eighth-x' },
  { name: '--cdr-pagination-keyline-height', defaultValue: '2px' },
  { name: '--cdr-pagination-keyline-width', defaultValue: '80%' },
];

export const Reference: Story = {
  name: 'Reference',
  render: () => ({
    components: { CustomPropertiesReference },
    setup: () => ({ baseDefaults }),
    template: `
      <CustomPropertiesReference
        component="pagination"
        :base-defaults="baseDefaults"
        base-description="Spacing, radius, and keyline values for the pagination controls."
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
          CdrPagination is styled through <code>--cdr-pagination-*</code> CSS custom
          properties. Text and icon properties cover the page links and carets,
          <code>--cdr-pagination-current-border</code> draws the current-page rule, and the
          <code>surface-*</code> properties cover pointer states. You can re-theme pagination by
          overriding these custom properties instead of forking
          <code>CdrPagination.module.scss</code>.
        </p>
        <p>
          Every color property falls back to a Cedar semantic action token, e.g.
          <code>var(--cdr-pagination-text, var(--cdr-action-text-neutral-bold))</code>. The
          spacing properties resolve to the space and radius scales.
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
          <li>Matching pagination to a tinted surface or a one-off editorial treatment</li>
          <li>Strengthening or softening the current-page indicator</li>
          <li>Adjusting spacing or radius without forking the component</li>
        </ul>

        <h4>When not to use</h4>
        <ul>
          <li>To restyle every pagination in an app — prefer the semantic action tokens so all components move together</li>
          <li>To change paging behavior or page counts — these properties only cover documented styling values</li>
          <li>To hardcode brand values per page — that bypasses the token system and drifts out of sync</li>
        </ul>
      </div>
    `,
  }),
};
