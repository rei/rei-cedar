import type { Meta, StoryObj } from '@storybook/vue3';
import CdrBreadcrumb from './CdrBreadcrumb.vue';
import CustomPropertiesReference from '../../../.storybook/docs/CustomPropertiesReference.vue';
import type { VarRow } from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

/**
 * Documentation-only companion to `Components/Breadcrumb`. It documents the
 * `--cdr-breadcrumb-*` CSS custom properties CdrBreadcrumb exposes and how the
 * cascade resolves a value.
 */
const meta: Meta<typeof CdrBreadcrumb> = {
  title: 'Components/Breadcrumb/Custom properties',
  component: CdrBreadcrumb,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      page: CustomPropertiesDocsPage,
      description: {
        component:
          'CdrBreadcrumb is themed through `--cdr-breadcrumb-*` CSS custom properties, with separate `default` (links and current item) and `ellipsis` (truncation trigger) scopes. This page documents the full set.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CdrBreadcrumb>;

// Color rows are generated from styles/vars/CdrBreadcrumb.hooks.scss via
// pnpm storybook:hook-docs; the base defaults below are hand-authored.

const baseDefaults: VarRow[] = [
  { name: '--cdr-breadcrumb-delimiter-padding', defaultValue: 'cdr-space-half-x' },
  { name: '--cdr-breadcrumb-link-text-decoration', defaultValue: 'none' },
  { name: '--cdr-breadcrumb-link-highlight-text-decoration', defaultValue: 'underline' },
  { name: '--cdr-breadcrumb-ellipses-cursor', defaultValue: 'pointer' },
];

export const Reference: Story = {
  name: 'Reference',
  render: () => ({
    components: { CustomPropertiesReference },
    setup: () => ({ baseDefaults }),
    template: `
      <CustomPropertiesReference
        component="breadcrumb"
        :base-defaults="baseDefaults"
        base-description="Layout and decoration values declared once on the breadcrumb root."
      />
    `,
  }),
};

export const HowItWorks: Story = {
  name: 'How it works',
  render: () => ({
    template: `
      <div class="var-api-page">
        <h4>What custom properties are</h4>
        <p>
          CdrBreadcrumb color is set through <code>--cdr-breadcrumb-{scope}-text[-{state}]</code>
          custom properties, where the scope is <code>default</code> or <code>ellipsis</code> and
          the optional state is <code>hover</code>, <code>focus</code>, or <code>active</code>.
          Each falls back to a Cedar semantic token, for example
          <code>var(--cdr-breadcrumb-default-text, var(--cdr-action-text-neutral-prominent))</code>.
        </p>

        <h4>Resolution order (lowest → highest precedence)</h4>
        <div class="cascade-list">
          <div><span class="step-num">1</span>Cedar semantic token — the fallback for each property</div>
          <div><span class="step-num">2</span>State — <code>:hover</code>, <code>:focus</code>, and <code>:active</code> read their own <code>-hover</code> / <code>-focus</code> / <code>-active</code> property, not the resting one</div>
          <div><span class="step-num">3</span>Your override — the same property set on the component element wins over every value above</div>
        </div>

        <h4>When to use</h4>
        <ul>
          <li>Theming a one-off instance with inline style, or a whole surface with a rule that targets the component element</li>
          <li>Fine-tuning a single state without forking styles</li>
        </ul>

        <h4>When not to use</h4>
        <ul>
          <li>To restyle across an app. Prefer the semantic tokens so every component moves together</li>
          <li>To change layout or behavior. These properties only cover documented styling values</li>
          <li>To hardcode brand values per page, which drifts out of sync with the token system</li>
        </ul>
      </div>
    `,
  }),
};
