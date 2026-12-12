import type { Meta, StoryObj } from '@storybook/vue3';
import CdrPagination from './CdrPagination.vue';
import {
  docStyles,
  stateToggle,
  renderTable,
  hookTableRows,
  type VarRow,
} from '../../../.storybook/docs/customPropertiesDoc';
import CustomPropertiesDocsPage from '../../../.storybook/docs/CustomPropertiesDocsPage';

/**
 * This is a documentation-only companion to `Components/Pagination`. It documents the
 * `--cdr-pagination-*` custom properties that CdrPagination exposes, how the cascade
 * resolves a value, and lets you try overrides live.
 */
const meta: Meta<typeof CdrPagination> = {
  title: 'Components/Pagination/Custom properties',
  component: CdrPagination,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: { page: CustomPropertiesDocsPage },
  },
};

export default meta;
type Story = StoryObj<typeof CdrPagination>;

// ─── Overview ───────────────────────────────────────────────────────────────
export const Overview: Story = {
  name: 'Overview',
  render: () => ({
    template: `${docStyles}
      <div class="var-api-page">
        <h2>What custom properties are</h2>
        <p>
          CdrPagination is styled through <code>--cdr-pagination-*</code> CSS custom
          properties. Text and icon hooks cover the page links and carets,
          <code>--cdr-pagination-current-border</code> draws the current-page rule, and the
          <code>surface-*</code> hooks cover pointer states. You can re-theme pagination by
          overriding these variables instead of forking
          <code>CdrPagination.module.scss</code>.
        </p>
        <p>
          Every color hook falls back to a Cedar semantic action token, e.g.
          <code>var(--cdr-pagination-text, var(--cdr-action-text-neutral-bold))</code>. The
          spacing hooks resolve to the space and radius scales.
        </p>

        <h2>Resolution order (lowest → highest precedence)</h2>
        <div class="cascade-list">
          <div><span class="step-num">1</span>Cedar semantic action token — the contract's mapped <code>--cdr-action-*</code> value</div>
          <div><span class="step-num">2</span><code>--cdr-pagination-*</code> custom property — set it anywhere up the tree to retint every pagination</div>
          <div><span class="step-num">3</span>Page state — <code>:hover</code>/<code>:focus</code>/<code>:active</code> and <code>[disabled]</code> select the suffixed variable</div>
          <div><span class="step-num">4</span>Inline style override — anything you set via the <code>style</code> attribute wins over all of the above</div>
        </div>

        <h2>When to use</h2>
        <ul>
          <li>Matching pagination to a tinted surface or a one-off editorial treatment</li>
          <li>Strengthening or softening the current-page indicator</li>
          <li>Adjusting spacing or radius without forking the component</li>
        </ul>

        <h2>When not to use</h2>
        <ul>
          <li>To restyle every pagination in an app — prefer the semantic action tokens so all components move together</li>
          <li>To change paging behavior or page counts — these properties only cover documented styling values</li>
          <li>To hardcode brand values per page — that bypasses the token system and drifts out of sync</li>
        </ul>

        <p>
          Source of truth: <code>src/components/pagination/CdrPagination.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrPagination.maps.scss</code> and
          <code>styles/vars/CdrPagination.hooks.scss</code>. Run <code>pnpm build:maps</code> after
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
    components: { CdrPagination },
    data() {
      return {
        currentPage: 1,
        pages: Array.from({ length: 10 }, (_, i) => ({
          page: i + 1,
          url: `#page-${i + 1}`,
        })),
        text: '',
        icon: '',
        currentBorder: '',
        hoverSurface: '',
      };
    },
    computed: {
      overrideStyle(): Record<string, string> {
        const style: Record<string, string> = {};
        if (this.text) style['--cdr-pagination-text'] = this.text;
        if (this.icon) style['--cdr-pagination-icon'] = this.icon;
        if (this.currentBorder) style['--cdr-pagination-current-border'] = this.currentBorder;
        if (this.hoverSurface) style['--cdr-pagination-surface-hover'] = this.hoverSurface;
        return style;
      },
    },
    template: `${docStyles}
      <div class="var-api-page">
        <h2>Try overriding custom properties</h2>
        <p>
          These inputs set <code>--cdr-pagination-*</code> custom properties on a wrapper
          element — the same mechanism you'd use in app code to theme a section or a one-off
          instance. Leave a field blank to fall back to the contract default.
        </p>
        <div class="playground">
          <div class="playground-stage" :style="overrideStyle">
            <CdrPagination v-model="currentPage" :pages="pages" />
          </div>
          <div class="playground-controls">
            <label>
              --cdr-pagination-text
              <input type="text" v-model="text" placeholder="e.g. #143528 or revert" />
              <span class="hint">page link text</span>
            </label>
            <label>
              --cdr-pagination-icon
              <input type="text" v-model="icon" placeholder="e.g. #143528 or revert" />
              <span class="hint">previous/next carets</span>
            </label>
            <label>
              --cdr-pagination-current-border
              <input type="text" v-model="currentBorder" placeholder="e.g. #1b437e or revert" />
              <span class="hint">current-page rule</span>
            </label>
            <label>
              --cdr-pagination-surface-hover
              <input type="text" v-model="hoverSurface" placeholder="e.g. #f1f0ed or revert" />
            </label>
          </div>
        </div>
      </div>
    `,
  }),
};

// ─── Reference tables ───────────────────────────────────────────────────────
// Hook rows are generated from styles/vars/CdrPagination.hooks.scss via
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
    data() {
      return { showStates: true };
    },
    template: `${docStyles}
      <div class="var-api-page">
        ${stateToggle}
        <h2>Public custom properties</h2>
        <p>
          Every public hook, generated from <code>styles/vars/CdrPagination.hooks.scss</code> —
          what each one resolves to, its state variants, and what it styles.
        </p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('pagination'), true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to', 'States', 'What it styles'], hookTableRows('pagination'), false)}</div>
        <h2>Base defaults</h2>
        <p>Spacing and layout values declared once on <code>.cdr-pagination</code>. Token references compile to literal values.</p>
        <div v-show="showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, true)}</div>
        <div v-show="!showStates">${renderTable(['Custom property', 'Resolves to'], baseDefaults, false)}</div>
        <p>
          Source of truth: <code>src/components/pagination/CdrPagination.tokens.ts</code> (contract) →
          generated <code>styles/vars/CdrPagination.maps.scss</code> and
          <code>styles/vars/CdrPagination.hooks.scss</code>. Run <code>pnpm build:maps</code> after
          editing the contract.
        </p>
      </div>
    `,
  }),
};
