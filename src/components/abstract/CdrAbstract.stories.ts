import type { Meta, StoryObj } from '@storybook/vue3';
import CdrAbstract from './CdrAbstract.vue';

const meta: Meta<typeof CdrAbstract> = {
  title: 'Components/Abstract',
  component: CdrAbstract,
  tags: ['autodocs'],
  args: {
    tag: 'p',
  },
};

export default meta;
type Story = StoryObj<typeof CdrAbstract>;

const defaultContent =
  'Fueling well is the key to longevity and improvement in running. Our experts guide you on filling your plate for your goals.';

export const Default: Story = {
  render: (args) => ({
    components: { CdrAbstract },
    setup() {
      return { args, defaultContent };
    },
    template: '<CdrAbstract v-bind="args">{{ defaultContent }}</CdrAbstract>',
  }),
};

export const FluidResponsive: Story = {
  render: (args) => ({
    components: { CdrAbstract },
    setup() {
      return { args, defaultContent };
    },
    template: `
      <div>
        <p class="cdr-docs-note cdr-docs-note--block cdr-docs-section">
          Abstract provides fluid, responsive text that adapts based on container width. 
          Resize the viewport or the container to see the text size change.
        </p>
        
        <h3 class="cdr-docs-block">Full Width Container</h3>
        <CdrAbstract v-bind="args">{{ defaultContent }}</CdrAbstract>
        
        <h3 class="cdr-docs-section--wide">Constrained Container (540px max-width)</h3>
        <div class="cdr-docs-width-540 cdr-docs-region cdr-docs-cq">
          <CdrAbstract v-bind="args">{{ defaultContent }}</CdrAbstract>
        </div>
      </div>
    `,
  }),
};

export const DifferentTags: Story = {
  render: () => ({
    components: { CdrAbstract },
    setup() {
      return { defaultContent };
    },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <div>
          <p class="cdr-docs-note">As paragraph (default)</p>
          <CdrAbstract tag="p">{{ defaultContent }}</CdrAbstract>
        </div>
        
        <div>
          <p class="cdr-docs-note">As span</p>
          <CdrAbstract tag="span">{{ defaultContent }}</CdrAbstract>
        </div>
        
        <div>
          <p class="cdr-docs-note">As h1</p>
          <CdrAbstract tag="h1">{{ defaultContent }}</CdrAbstract>
        </div>
      </div>
    `,
  }),
};

export const InArticle: Story = {
  render: () => ({
    components: { CdrAbstract },
    template: `
      <article class="cdr-docs-width-800">
        <h1 class="cdr-docs-block--large">Nutrition for Distance Running</h1>
        <CdrAbstract>
          Fueling well is the key to longevity and improvement in running. Our experts guide you 
          on filling your plate for your goals, whether you're training for a marathon or just 
          enjoying regular runs.
        </CdrAbstract>
        <div class="cdr-docs-note cdr-docs-note--top-large">
          <p>Article content would continue here...</p>
        </div>
      </article>
    `,
  }),
};

export const MultipleAbstracts: Story = {
  render: () => ({
    components: { CdrAbstract },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <div class="cdr-docs-width-700">
          <h2>Trail Running Essentials</h2>
          <CdrAbstract>
            Discover the gear you need to tackle technical terrain with confidence. 
            From shoes to hydration systems, we've got you covered.
          </CdrAbstract>
        </div>
        
        <div class="cdr-docs-width-700">
          <h2>Winter Camping Guide</h2>
          <CdrAbstract>
            Learn how to stay warm and safe during cold-weather adventures. 
            Our experts share tips for gear selection, campsite setup, and more.
          </CdrAbstract>
        </div>
        
        <div class="cdr-docs-width-700">
          <h2>Beginner's Climbing Course</h2>
          <CdrAbstract>
            Start your climbing journey with proper technique and safety knowledge. 
            This comprehensive guide covers everything you need to know.
          </CdrAbstract>
        </div>
      </div>
    `,
  }),
};
