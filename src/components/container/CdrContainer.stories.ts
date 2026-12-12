import type { Meta, StoryObj } from '@storybook/vue3';
import CdrContainer from './CdrContainer.vue';
import { containerModifierOptions } from '../../types/componentOptions';

const meta: Meta<typeof CdrContainer> = {
  title: 'Components/Container',
  component: CdrContainer,
  tags: ['autodocs'],
  args: {
    tag: 'div',
    modifier: 'static',
  },
  argTypes: {
    modifier: {
      control: 'select',
      options: containerModifierOptions,
      description: 'Controls whether container is static or fluid width',
      table: {
        type: { summary: containerModifierOptions.join(' | ') },
        defaultValue: { summary: 'static' },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CdrContainer>;

export const Default: Story = {
  render: (args) => ({
    components: { CdrContainer },
    setup() {
      return { args };
    },
    template: `
      <CdrContainer v-bind="args">
        <div class="cdr-docs-box cdr-docs-box--dashed cdr-docs-box--large cdr-docs-box--center">
          Container Content
        </div>
      </CdrContainer>
    `,
  }),
};

export const Static: Story = {
  render: () => ({
    components: { CdrContainer },
    template: `
      <div>
        <p class="cdr-docs-note cdr-docs-note--block">
          Static container has a maximum width and centers content.
          Resize the viewport to see how it behaves.
        </p>
        <CdrContainer modifier="static">
          <div class="cdr-docs-box cdr-docs-box--dashed cdr-docs-box--large cdr-docs-box--center cdr-docs-box--tint-blue">
            Static Container
          </div>
        </CdrContainer>
      </div>
    `,
  }),
};

export const Fluid: Story = {
  render: () => ({
    components: { CdrContainer },
    template: `
      <div>
        <p class="cdr-docs-note cdr-docs-note--block">
          Fluid container spans the full width with responsive padding.
          Resize the viewport to see how it behaves.
        </p>
        <CdrContainer modifier="fluid">
          <div class="cdr-docs-box cdr-docs-box--dashed cdr-docs-box--large cdr-docs-box--center cdr-docs-box--tint-green">
            Fluid Container
          </div>
        </CdrContainer>
      </div>
    `,
  }),
};

export const Comparison: Story = {
  render: () => ({
    components: { CdrContainer },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <div>
          <h3 class="cdr-docs-mb-three-quarter-x">Static Container</h3>
          <CdrContainer modifier="static">
            <div class="cdr-docs-box cdr-docs-box--dashed cdr-docs-box--large cdr-docs-box--center cdr-docs-box--tint-blue">
              Max width, centered
            </div>
          </CdrContainer>
        </div>
        
        <div>
          <h3 class="cdr-docs-mb-three-quarter-x">Fluid Container</h3>
          <CdrContainer modifier="fluid">
            <div class="cdr-docs-box cdr-docs-box--dashed cdr-docs-box--large cdr-docs-box--center cdr-docs-box--tint-green">
              Full width, responsive padding
            </div>
          </CdrContainer>
        </div>
      </div>
    `,
  }),
};

export const WithRealContent: Story = {
  render: () => ({
    components: { CdrContainer },
    template: `
      <CdrContainer modifier="static">
        <article class="cdr-docs-section--wide">
          <h1 class="cdr-docs-block--large">Article Title</h1>
          <p class="cdr-docs-mb-three-quarter-x">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod 
            tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, 
            quis nostrud exercitation ullamco laboris.
          </p>
          <p class="cdr-docs-mb-three-quarter-x">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore 
            eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, 
            sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <p>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium 
            doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore 
            veritatis et quasi architecto beatae vitae dicta sunt explicabo.
          </p>
        </article>
      </CdrContainer>
    `,
  }),
};

export const DifferentTags: Story = {
  render: () => ({
    components: { CdrContainer },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <div>
          <p class="cdr-docs-note">As div (default)</p>
          <CdrContainer tag="div" modifier="static">
            <div class="cdr-docs-box">Container as div</div>
          </CdrContainer>
        </div>
        
        <div>
          <p class="cdr-docs-note">As section</p>
          <CdrContainer tag="section" modifier="static">
            <div class="cdr-docs-box">Container as section</div>
          </CdrContainer>
        </div>
        
        <div>
          <p class="cdr-docs-note">As main</p>
          <CdrContainer tag="main" modifier="static">
            <div class="cdr-docs-box">Container as main</div>
          </CdrContainer>
        </div>
      </div>
    `,
  }),
};

export const NestedContainers: Story = {
  render: () => ({
    components: { CdrContainer },
    template: `
      <CdrContainer modifier="fluid">
        <div class="cdr-docs-box cdr-docs-box--dashed cdr-docs-box--large">
          <p class="cdr-docs-block--large">Outer Fluid Container</p>
          <CdrContainer modifier="static">
            <div class="cdr-docs-box cdr-docs-box--dashed cdr-docs-box--large cdr-docs-box--tint-blue">
              Inner Static Container
            </div>
          </CdrContainer>
        </div>
      </CdrContainer>
    `,
  }),
};
