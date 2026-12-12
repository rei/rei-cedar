import type { Meta, StoryObj } from '@storybook/vue3';
import CdrSurfaceScroll from './CdrSurfaceScroll.vue';

const meta: Meta<typeof CdrSurfaceScroll> = {
  title: 'Components/SurfaceScroll',
  component: CdrSurfaceScroll,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => ({
    components: { CdrSurfaceScroll },
    setup() {
      return { args };
    },
    template: `
      <div class="cdr-docs-scrollbox cdr-docs-scrollbox--tall">
        <CdrSurfaceScroll v-bind="args" class="cdr-docs-fill">
          <div class="cdr-docs-region">
            <h3>Scrollable Content</h3>
            <p v-for="i in 20" :key="i">
              Line {{ i }}: This is some scrollable content that will overflow the container.
            </p>
          </div>
        </CdrSurfaceScroll>
      </div>
    `,
  }),
  args: {},
};

export const HorizontalScroll: Story = {
  render: (args) => ({
    components: { CdrSurfaceScroll },
    setup() {
      return { args };
    },
    template: `
      <div class="cdr-docs-scrollbox cdr-docs-scrollbox--sidebar">
        <CdrSurfaceScroll v-bind="args" :scrollbar-props="{ orientation: 'horizontal' }">
          <div class="cdr-docs-row cdr-docs-row--spaced cdr-docs-region">
            <div v-for="i in 10" :key="i" class="cdr-docs-media cdr-docs-media--neutral">
              Card {{ i }}
            </div>
          </div>
        </CdrSurfaceScroll>
      </div>
    `,
  }),
  args: {},
};

export const LongList: Story = {
  render: (args) => ({
    components: { CdrSurfaceScroll },
    setup() {
      return { args };
    },
    template: `
      <div class="cdr-docs-scrollbox cdr-docs-scrollbox--taller">
        <CdrSurfaceScroll v-bind="args" class="cdr-docs-fill">
          <ul class="cdr-docs-list-reset">
            <li v-for="i in 50" :key="i" class="cdr-docs-nav-item">
              Item {{ i }}: List item content
            </li>
          </ul>
        </CdrSurfaceScroll>
      </div>
    `,
  }),
  args: {},
};

export const SmallContainer: Story = {
  render: (args) => ({
    components: { CdrSurfaceScroll },
    setup() {
      return { args };
    },
    template: `
      <div class="cdr-docs-scrollbox cdr-docs-scrollbox--medium">
        <CdrSurfaceScroll v-bind="args" class="cdr-docs-fill">
          <div class="cdr-docs-region">
            <h4>Compact Scrollable Area</h4>
            <p v-for="i in 10" :key="i">
              Paragraph {{ i }}: Content in a smaller scrollable container.
            </p>
          </div>
        </CdrSurfaceScroll>
      </div>
    `,
  }),
  args: {},
};
