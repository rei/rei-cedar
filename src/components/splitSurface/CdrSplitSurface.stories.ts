import type { Meta, StoryObj } from '@storybook/vue3';
import CdrSplitSurface from './CdrSplitSurface.vue';

const meta: Meta<typeof CdrSplitSurface> = {
  title: 'Components/SplitSurface',
  component: CdrSplitSurface,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => ({
    components: { CdrSplitSurface },
    setup() {
      return { args };
    },
    template: `
      <CdrSplitSurface v-bind="args">
        <template #top>
          <div class="cdr-docs-panel--gray-2">
            <h2>Top Section</h2>
            <p>This is the top content area.</p>
          </div>
        </template>
        <template #bottom>
          <div class="cdr-docs-panel--gray-3">
            <h2>Bottom Section</h2>
            <p>This is the bottom content area.</p>
          </div>
        </template>
      </CdrSplitSurface>
    `,
  }),
  args: {
    surface: 'bottom',
  },
};

export const TopSurface: Story = {
  render: (args) => ({
    components: { CdrSplitSurface },
    setup() {
      return { args };
    },
    template: `
      <CdrSplitSurface v-bind="args">
        <template #top>
          <div class="cdr-docs-panel--vivid-blue">
            <h2>Featured Content</h2>
            <p>This section has the surface treatment applied.</p>
          </div>
        </template>
        <template #bottom>
          <div class="cdr-docs-region cdr-docs-region--xlarge">
            <h3>Regular Content</h3>
            <p>This is the standard content area below.</p>
          </div>
        </template>
      </CdrSplitSurface>
    `,
  }),
  args: {
    surface: 'top',
  },
};

export const BottomSurface: Story = {
  render: (args) => ({
    components: { CdrSplitSurface },
    setup() {
      return { args };
    },
    template: `
      <CdrSplitSurface v-bind="args">
        <template #top>
          <div class="cdr-docs-region cdr-docs-region--xlarge">
            <h3>Regular Content</h3>
            <p>This is the standard content area above.</p>
          </div>
        </template>
        <template #bottom>
          <div class="cdr-docs-panel--vivid-green">
            <h2>Featured Content</h2>
            <p>This section has the surface treatment applied.</p>
          </div>
        </template>
      </CdrSplitSurface>
    `,
  }),
  args: {
    surface: 'bottom',
  },
};

export const AsArticle: Story = {
  render: (args) => ({
    components: { CdrSplitSurface },
    setup() {
      return { args };
    },
    template: `
      <CdrSplitSurface v-bind="args">
        <template #top>
          <div class="cdr-docs-panel--gray-1">
            <h1>Article Title</h1>
            <p>Introduction paragraph</p>
          </div>
        </template>
        <template #bottom>
          <div class="cdr-docs-region cdr-docs-region--large">
            <p>Article body content goes here...</p>
          </div>
        </template>
      </CdrSplitSurface>
    `,
  }),
  args: {
    surface: 'top',
    tag: 'article',
  },
};
