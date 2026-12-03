import type { Meta, StoryObj } from '@storybook/vue3';
import { fn } from 'storybook/test';
import CdrFilmstrip from './CdrFilmstrip.vue';
import LifestyleExample from './examples/Lifestyle/Example.vue';
import ProductRecommendationExample from './examples/ProductRecommendation/Example.vue';
import CustomDataExample from './examples/CustomData/Example.vue';

const meta: Meta = {
  title: 'Components/Filmstrip',
  component: CdrFilmstrip as unknown as NonNullable<Meta['component']>,
  tags: ['autodocs'],
  argTypes: {
    model: {
      description: 'Source data passed to the adapter and included with emitted events.',
      control: false,
      table: { category: 'API' },
    },
    adapter: {
      description:
        'Function that converts the source model into filmstrip frames and layout config.',
      control: false,
      table: { category: 'API' },
    },
    ariaMessage: {
      description: 'Provides navigation status text for a consumer-owned live region.',
      table: { category: 'Events' },
    },
    arrowClick: {
      description: 'Fires after a built-in navigation button is activated.',
      table: { category: 'Events' },
    },
    scrollNavigate: {
      description: 'Fires during direct viewport scrolling.',
      table: { category: 'Events' },
    },
    resize: {
      description: "Fires when the filmstrip's available width changes.",
      table: { category: 'Events' },
    },
    heading: {
      description: 'Heading rendered before the scrollable frame list.',
      control: false,
      table: { category: 'Slots' },
    },
  },
  args: {
    ariaMessage: fn(),
    arrowClick: fn(),
    scrollNavigate: fn(),
    resize: fn(),
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Filmstrip provides a shared horizontal-navigation engine. Adapters translate consumer models into frame components and responsive behavior. Use the **Actions** panel to observe emitted events on interactive stories. See the "Custom data pattern" story for a step-by-step guide.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Lifestyle',
  render: (args) => ({
    components: { LifestyleExample },
    setup() {
      return { args };
    },
    template:
      '<LifestyleExample @arrow-click="args.arrowClick" @aria-message="args.ariaMessage" @scroll-navigate="args.scrollNavigate" @resize="args.resize" />',
  }),
  parameters: {
    docs: {
      description: {
        story:
          'The Lifestyle adapter opts in with `responsiveFrames: { xs: 2, md: 3, lg: framesVisible }`. Counts follow the container width. Open **Actions** to see `arrow-click`, `aria-message`, and `resize` events.',
      },
    },
  },
};

export const ContainerBreakpoints: Story = {
  name: 'Container breakpoints',
  args: { containerWidth: 600, xs: 2, sm: 2, md: 3, lg: 4 },
  argTypes: {
    containerWidth: { control: { type: 'range', min: 320, max: 1400, step: 1 } },
    xs: { control: { type: 'range', min: 1, max: 6, step: 1 } },
    sm: { control: { type: 'range', min: 1, max: 6, step: 1 } },
    md: { control: { type: 'range', min: 1, max: 6, step: 1 } },
    lg: { control: { type: 'range', min: 1, max: 6, step: 1 } },
  },
  render: (args) => ({
    components: { LifestyleExample },
    setup: () => ({ args }),
    template:
      '<div :style="{ width: args.containerWidth + \'px\', maxWidth: \'100%\' }"><LifestyleExample :responsive-frames="{ xs: args.xs, sm: args.sm, md: args.md, lg: args.lg }" /></div>',
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Change the container width and the xs, sm, md, or lg frame counts. The layout and navigation use the same values.',
      },
    },
  },
};

export const ProductRecommendations: Story = {
  args: {
    itemCount: 6,
    placementName: 'pdp-product-recs',
    strategy: 'recently-viewed',
  },
  argTypes: {
    itemCount: {
      control: { type: 'range', min: 1, max: 12, step: 1 },
      description: 'Number of recommendation items passed in the model.',
      table: { category: 'Example model' },
    },
    placementName: {
      control: 'text',
      description: 'Placement name included in model and adapter metadata.',
      table: { category: 'Example model' },
    },
    strategy: {
      control: 'text',
      description: 'Recommendation strategy included in model and analytics handlers.',
      table: { category: 'Example model' },
    },
  },
  render: (args) => ({
    components: { ProductRecommendationExample },
    setup: () => ({ args }),
    template:
      '<ProductRecommendationExample :item-count="args.itemCount" :placement-name="args.placementName" :strategy="args.strategy" @arrow-click="args.arrowClick" @aria-message="args.ariaMessage" @scroll-navigate="args.scrollNavigate" @resize="args.resize" />',
  }),
  parameters: {
    docs: {
      description: {
        story:
          'A product recommendation rail composed with a separate model, adapter, frame component, and local placeholder image. ' +
          'Use **Controls** to change `itemCount`, `placementName`, and `strategy`. Open **Actions** to see `arrow-click`, `scroll-navigate`, `aria-message`, and `resize` events.',
      },
      source: {
        code: `<template>
  <CdrFilmstrip
    :model="productModel"
    :adapter="productAdapter"
    @frame-click="onFrameClick"
    @arrow-click="onArrowClick"
    @scroll-navigate="onScrollNavigate"
    @aria-message="onAriaMessage"
  />
</template>

<script setup lang="ts">
import { CdrFilmstrip } from '@rei/cedar';
import { productAdapter } from './adapter';

const productModel = {
  items: [...],
  placementName: 'pdp-product-recs',
  strategy: 'recently-viewed',
};
</script>`,
        language: 'html',
      },
    },
  },
};

export const CustomData: Story = {
  name: 'Custom data pattern',
  args: {
    framesVisible: 3,
  },
  argTypes: {
    framesVisible: {
      control: { type: 'range', min: 1, max: 5, step: 1 },
      description:
        'Frames visible at the large breakpoint (passed through your model to the adapter).',
      table: { category: 'Example model' },
    },
  },
  render: (args) => ({
    components: { CustomDataExample },
    setup: () => ({ args }),
    template: '<CustomDataExample :frames-visible="args.framesVisible" />',
  }),
  parameters: {
    docs: {
      description: {
        story:
          "An adapter converts your app's data into Cedar's frame contract, so your data keeps its own shape. " +
          'Use the **Controls** panel to change `framesVisible` and see it flow through the model into the adapter.\n\n' +
          '1. Define your model in `types.ts`.\n' +
          '2. Map each item to a frame with a stable `key` and the props your frame needs in `adapter.ts`.\n' +
          '3. Return layout, accessibility, and focus settings from the adapter.\n' +
          '4. Pass your model and the adapter to `CdrFilmstrip`.\n\n' +
          '```vue\n' +
          '<template>\n' +
          '  <CdrFilmstrip :model="customModel" :adapter="adapter" />\n' +
          '</template>\n\n' +
          '<script setup lang="ts">\n' +
          "import { CdrFilmstrip } from '@rei/cedar';\n" +
          "import { adapter } from './adapter';\n" +
          "import type { CustomModel } from './types';\n\n" +
          'const customModel: CustomModel = {\n' +
          '  items: [\n' +
          "    { id: '1', title: 'Hiking Boots', description: '...', imageUrl: '/boots.jpg', category: 'Footwear' },\n" +
          '  ],\n' +
          '  framesVisible: 3,\n' +
          '};\n' +
          '</script>\n' +
          '```\n\n' +
          'The adapter lives in your app, not in Cedar. Full files: `examples/CustomData/types.ts`, `examples/CustomData/adapter.ts`, `examples/CustomData/CustomFrame.vue`, `examples/CustomData/Example.vue`.',
      },
      source: {
        code: `<template>
  <CdrFilmstrip :model="customModel" :adapter="adapter" />
</template>

<script setup lang="ts">
import { CdrFilmstrip } from '@rei/cedar';
import { adapter } from './adapter';
import type { CustomModel } from './types';

const customModel: CustomModel = {
  items: [
    {
      id: '1',
      title: 'Hiking Boots',
      description: 'Waterproof and comfortable for long trails',
      imageUrl: '/boots.jpg',
      category: 'Footwear',
    },
  ],
  framesVisible: 3,
};
</script>`,
        language: 'html',
      },
    },
  },
};
