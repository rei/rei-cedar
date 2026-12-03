import type { Meta, StoryObj } from '@storybook/vue3';
import CdrGrid from './CdrGrid.vue';

const meta: Meta<typeof CdrGrid> = {
  title: 'Components/Grid',
  component: CdrGrid,
  tags: ['autodocs'],
  args: {
    gutter: 'medium@xs medium@sm large@md large@lg',
    tag: 'div',
  },
};

export default meta;
type Story = StoryObj<typeof CdrGrid>;

const items = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export const Default: Story = {
  render: (args) => ({
    components: { CdrGrid },
    setup() {
      return { args, items };
    },
    template: `
      <CdrGrid v-bind="args" class="cdr-docs-grid--3">
        <div 
          v-for="item in items" 
          :key="item"
          class="cdr-docs-box cdr-docs-box--large cdr-docs-box--center"
        >
          {{ item }}
        </div>
      </CdrGrid>
    `,
  }),
};

export const ThreeColumns: Story = {
  render: () => ({
    components: { CdrGrid },
    setup() {
      return { items };
    },
    template: `
      <CdrGrid gutter="medium" class="cdr-docs-grid--3">
        <div 
          v-for="item in items" 
          :key="item"
          class="cdr-docs-box cdr-docs-box--dashed cdr-docs-box--large cdr-docs-box--center cdr-docs-box--tint-blue"
        >
          Item {{ item }}
        </div>
      </CdrGrid>
    `,
  }),
};

export const ResponsiveColumns: Story = {
  render: () => ({
    components: { CdrGrid },
    setup() {
      return { items };
    },
    template: `
      <div>
        <p class="cdr-docs-note cdr-docs-note--block">
          Resize the viewport to see the grid change from 1 column (small) to 2 columns (medium) to 3 columns (large).
        </p>
        <CdrGrid
          gutter="small@xs medium@sm large@md"
          class="cdr-docs-grid-responsive"
        >
          <div 
            v-for="item in items" 
            :key="item"
            class="cdr-docs-box cdr-docs-box--center"
          >
            {{ item }}
          </div>
        </CdrGrid>
      </div>
    `,
  }),
};

export const GutterSizes: Story = {
  render: () => ({
    components: { CdrGrid },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <div>
          <h3 class="cdr-docs-block">None</h3>
          <CdrGrid gutter="none" class="cdr-docs-grid--4">
            <div v-for="i in 4" :key="i" class="cdr-docs-box cdr-docs-box--center cdr-docs-panel--gray-1">{{ i }}</div>
          </CdrGrid>
        </div>
        
        <div>
          <h3 class="cdr-docs-block">Small</h3>
          <CdrGrid gutter="small" class="cdr-docs-grid--4">
            <div v-for="i in 4" :key="i" class="cdr-docs-box cdr-docs-box--center cdr-docs-panel--gray-1">{{ i }}</div>
          </CdrGrid>
        </div>
        
        <div>
          <h3 class="cdr-docs-block">Medium</h3>
          <CdrGrid gutter="medium" class="cdr-docs-grid--4">
            <div v-for="i in 4" :key="i" class="cdr-docs-box cdr-docs-box--center cdr-docs-panel--gray-1">{{ i }}</div>
          </CdrGrid>
        </div>
        
        <div>
          <h3 class="cdr-docs-block">Large</h3>
          <CdrGrid gutter="large" class="cdr-docs-grid--4">
            <div v-for="i in 4" :key="i" class="cdr-docs-box cdr-docs-box--center cdr-docs-panel--gray-1">{{ i }}</div>
          </CdrGrid>
        </div>
      </div>
    `,
  }),
};

export const AsList: Story = {
  render: () => ({
    components: { CdrGrid },
    setup() {
      return { items };
    },
    template: `
      <CdrGrid tag="ul" gutter="medium" class="cdr-docs-grid--3 cdr-docs-list-reset">
        <li 
          v-for="item in items" 
          :key="item"
          class="cdr-docs-box cdr-docs-box--center"
        >
          List Item {{ item }}
        </li>
      </CdrGrid>
    `,
  }),
};

export const CardGrid: Story = {
  render: () => ({
    components: { CdrGrid },
    template: `
      <CdrGrid gutter="large" class="cdr-docs-grid--auto-wide">
        <div class="cdr-docs-box">
          <div class="cdr-docs-media cdr-docs-media--blue"></div>
          <h4 class="cdr-docs-block">Card Title 1</h4>
          <p class="cdr-docs-note">Card description goes here</p>
        </div>
        <div class="cdr-docs-box">
          <div class="cdr-docs-media cdr-docs-media--green"></div>
          <h4 class="cdr-docs-block">Card Title 2</h4>
          <p class="cdr-docs-note">Card description goes here</p>
        </div>
        <div class="cdr-docs-box">
          <div class="cdr-docs-media cdr-docs-media--warm"></div>
          <h4 class="cdr-docs-block">Card Title 3</h4>
          <p class="cdr-docs-note">Card description goes here</p>
        </div>
      </CdrGrid>
    `,
  }),
};

export const ComplexLayout: Story = {
  render: () => ({
    components: { CdrGrid },
    template: `
      <CdrGrid
        gutter="large"
        class="cdr-docs-grid--4"
      >
        <div class="cdr-docs-grid-item--span-2 cdr-docs-box cdr-docs-box--dashed cdr-docs-box--large cdr-docs-box--tint-blue">
          Spans 2 columns
        </div>
        <div class="cdr-docs-box cdr-docs-box--large cdr-docs-panel--gray-1">Column 1</div>
        <div class="cdr-docs-box cdr-docs-box--large cdr-docs-panel--gray-1">Column 2</div>
        <div class="cdr-docs-box cdr-docs-box--large cdr-docs-panel--gray-1">Column 3</div>
        <div class="cdr-docs-grid-item--span-3 cdr-docs-box cdr-docs-box--dashed cdr-docs-box--large cdr-docs-box--tint-green">
          Spans 3 columns
        </div>
      </CdrGrid>
    `,
  }),
};
