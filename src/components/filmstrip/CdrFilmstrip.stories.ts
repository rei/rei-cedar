import type { Meta, StoryObj } from '@storybook/vue3';
import type { Component } from 'vue';
import { fn } from 'storybook/test';
import CdrFilmstrip from './CdrFilmstrip.vue';
import LifestyleExample from './examples/Lifestyle/Example.vue';
import ProductRecommendationExample from './examples/ProductRecommendation/Example.vue';
import CustomDataExample from './examples/CustomData/Example.vue';
import StatesExample from './examples/States/Example.vue';
import ResizeStrategyExample from './examples/ResizeStrategy/Example.vue';
import { emptyAdapter, type StatesModel } from './examples/States/adapters';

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
          'Filmstrip provides a shared horizontal-navigation engine. Adapters translate consumer models into frame components and responsive behavior. The **API reference** story documents every field, event, and the frame focus contract; the **Custom data pattern** story shows how to shape your own data. Use the **Actions** panel to observe emitted events on interactive stories.',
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
          'The adapter lives in your app, not in Cedar. The complete commented example is published with the Cedar repository: [examples/CustomData](https://github.com/rei/rei-cedar/tree/main/src/components/filmstrip/examples/CustomData).',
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

const apiReferenceDocs = [
  'Everything `CdrFilmstrip` accepts, emits, and expects. The adapter converts your model into a `CdrFilmstripConfig`; Cedar runs the adapter inside a computed, so keep it pure and cheap — layout is re-applied whenever its output changes.',
  '',
  '## Props',
  '',
  '| Name | Type | Required | Effect |',
  '| --- | --- | --- | --- |',
  '| `model` | your object | yes | Source data passed to the adapter and included with every emitted event. |',
  '| `adapter` | `(model) => CdrFilmstripConfig` | yes | Converts the model into the rendering contract. If missing, Cedar logs one console warning and renders nothing. |',
  '',
  '## Slot',
  '',
  '| Name | Effect |',
  '| --- | --- |',
  '| `heading` | Rendered before the scrollable frame list. Not rendered when the adapter returns no frames. |',
  '',
  '## Events',
  '',
  '| Name | Payload | Fires |',
  '| --- | --- | --- |',
  '| `arrowClick` | `{ direction, event, model }` | After a built-in navigation button is activated. |',
  '| `scrollNavigate` | `{ index, event, model }` | During direct viewport scrolling; `index` is the zero-based frame nearest the leading edge. |',
  '| `resize` | `{ framesToShow, framesToScroll, model }` | Whenever the container width changes. The two counts are mutable refs — override them in this handler to apply your own policy after Cedar\u2019s. |',
  '| `ariaMessage` | `string` | Navigation status for a consumer-owned live region: on focus entering the strip, and after a scroll settles. |',
  '',
  'Frames can also emit consumer-named events: inject `CdrFilmstripEventKey` in a frame component and call it (the Lifestyle frames emit `frameClick` this way).',
  '',
  '## `CdrFilmstripConfig` (returned by the adapter)',
  '',
  '| Field | Type | Default | Effect |',
  '| --- | --- | --- | --- |',
  '| `component` | `Component` | required | Renders every frame. |',
  '| `frames` | `CdrFilmstripFrame[]` | required | Ordered `{ key, props }` items; `key` must be stable across renders. |',
  '| `filmstripId` | `string` | required | Base ID; `CdrFilmstrip` appends a unique instance suffix for ARIA references. |',
  '| `description` | `string` | required | Accessible label for the scrollable viewport. |',
  '| `dataAttributes` | `Record<string, unknown>` | `{}` | Attributes applied to the outer filmstrip container. |',
  '| `frameExtra` | `number` | `0.25` | Fraction of the next frame left visible as a scroll cue. |',
  '| `framesGap` | `number` | `0` | Gap between frames in pixels. |',
  '| `framesToShow` | `number` | see below | Complete frames visible in the viewport. |',
  '| `framesToScroll` | `number` | see below | Frames advanced by one arrow click. |',
  '| `isShowingArrows` | `boolean` | `true` | Whether the built-in Previous/Next buttons can render. Arrows disable at the first and last frame. |',
  '| `responsiveFrames` | `{ xs, sm?, md?, lg? }` | — | Container-width counts; missing sizes inherit the preceding count, and arrows advance by one fewer frame. |',
  '| `resizeStrategy` | `(context) => layout` | — | Your responsive policy; while present it is the only policy (see the **Custom resize strategy** story). |',
  '| `useDefaultResizeStrategy` | `boolean` | `false` | Runs Cedar\u2019s default counts (`xs 2, sm 4, md 5`) when no `resizeStrategy` and no `responsiveFrames` are set. |',
  "| `focusSelector` | `string` | `':first-child'` | Selector for each frame\u2019s primary action, focused during arrow-key navigation. |",
  "| `viewportTabindex` | `string` | `'-1'` | Tabindex for the scrollable viewport; set `'0'` to include the scroll region in the tab order. |",
  '',
  '## Frame counts resolution order',
  '',
  '1. `resizeStrategy({ containerWidth, viewportWidth, model })` — wins while present; `responsiveFrames` and the default policy are ignored.',
  '2. `responsiveFrames` — Cedar breakpoint cut points (768 / 992 / 1232px **container** width); `framesToScroll` defaults to one fewer than `framesToShow` (minimum 1).',
  '3. `useDefaultResizeStrategy: true` — Cedar\u2019s default counts, same breakpoint behavior.',
  '4. Fixed `framesToShow` (default 6) and `framesToScroll` (defaults to `framesToShow`).',
  '',
  'The `resize` event fires after every policy run, so a handler can still override the counts.',
  '',
  '## Frame focus contract',
  '',
  "- Every frame receives a managed `tabindex` value: `'0'` on the frame Cedar keeps focused, `'-1'` on the rest.",
  '- Declare `tabindex` as a prop on your frame component and bind it to the primary action — that action becomes the single roving tab stop (see the **Keyboard focus** story).',
  '- Let the value fall through to the frame root only when the root itself is the action.',
  '- Static frames declare `tabindex` and do not render it, so a card with no action never becomes focusable (see the **Custom data pattern** frames).',
  '- Mark the action (for example `data-focus`) and set `focusSelector` to match it; **←** / **→** while focus is inside a frame then moves focus to the adjacent frame\u2019s action, wrapping at the ends.',
  "- `viewportTabindex: '0'` puts the scroll region itself in the tab order; the default `'-1'` keeps it out.",
  '- Focus entering the strip from outside emits one `ariaMessage` naming the visible range.',
].join('\n');

export const ApiReference: Story = {
  name: 'API reference',
  render: (args) => ({
    components: { StatesExample },
    setup() {
      return { args };
    },
    template:
      '<StatesExample @arrow-click="args.arrowClick" @aria-message="args.ariaMessage" @scroll-navigate="args.scrollNavigate" @resize="args.resize" />',
  }),
  parameters: {
    docs: {
      description: {
        story: apiReferenceDocs,
      },
    },
  },
};

export const CustomResizeStrategy: Story = {
  name: 'Custom resize strategy',
  render: () => ({
    components: { ResizeStrategyExample },
    template: '<ResizeStrategyExample />',
  }),
  parameters: {
    docs: {
      description: {
        story: [
          'Use a `resizeStrategy` when Cedar\u2019s breakpoints are wrong for your page — for example a rail inside a narrow column that should drop to one frame earlier than Cedar\u2019s `xs`.',
          '',
          'The strategy receives `{ containerWidth, viewportWidth, model }` and returns `{ framesToShow, framesToScroll }`. It must be pure: Cedar calls it on every resize, debounced.',
          '',
          'While a `resizeStrategy` exists it is the **only** policy — `responsiveFrames` is ignored and `useDefaultResizeStrategy` never runs. Drag the slider: the count below it comes from the strategy, and the `resize` event handler reads the resulting refs.',
        ].join('\n'),
      },
    },
  },
};

export const KeyboardFocus: Story = {
  name: 'Keyboard focus',
  render: (args) => ({
    components: { StatesExample },
    setup() {
      return { args };
    },
    template:
      '<StatesExample @arrow-click="args.arrowClick" @aria-message="args.ariaMessage" @scroll-navigate="args.scrollNavigate" @resize="args.resize" />',
  }),
  parameters: {
    docs: {
      description: {
        story: [
          "Each frame owns its primary action, marked with `data-focus`; the adapter sets `focusSelector: '[data-focus]'` and `viewportTabindex: '0'` so the scroll region joins the tab order.",
          '',
          '- **Tab** reaches the scroll region first, then the focused frame\u2019s action — the engine\u2019s managed `tabindex` keeps exactly one frame action in the tab order at a time.',
          '- **←** / **→** while focus is inside a frame moves focus to the adjacent frame\u2019s action, wrapping at the ends.',
          '- Focus entering the strip emits one `ariaMessage` (watch **Actions**) naming the visible range — wire it to your own live region.',
          '- Frames without interactive content declare `tabindex` and never render it; static cards stay out of the tab order (see the **Custom data pattern** story).',
        ].join('\n'),
      },
    },
  },
};

export const NavigationArrows: Story = {
  name: 'Navigation arrows',
  render: (args) => ({
    components: { StatesExample },
    setup() {
      return { args };
    },
    template:
      '<div>' +
      '<p><strong>Arrows enabled.</strong> Previous is disabled at the first frame and Next at the last:</p>' +
      '<StatesExample @arrow-click="args.arrowClick" @aria-message="args.ariaMessage" @scroll-navigate="args.scrollNavigate" @resize="args.resize" />' +
      '<p><strong>Arrows hidden</strong> (<code>isShowingArrows: false</code>) — navigation is by scroll only:</p>' +
      '<StatesExample variant="no-arrows" @aria-message="args.ariaMessage" @scroll-navigate="args.scrollNavigate" @resize="args.resize" />' +
      '</div>',
  }),
  parameters: {
    docs: {
      description: {
        story: [
          'The built-in Previous/Next buttons disable themselves at the ends of the strip and never scroll past the last complete frame.',
          '',
          'Set `isShowingArrows: false` in the adapter config to hide them entirely — useful inside a page-level carousel that owns its navigation, or when the strip is short enough to scroll directly. Arrow events (`arrowClick`) do not fire when the buttons are hidden; consumers still receive `scrollNavigate` and `ariaMessage`.',
        ].join('\n'),
      },
    },
  },
};

export const EmptyStates: Story = {
  name: 'Empty and missing-adapter states',
  render: () => ({
    components: { CdrFilmstrip: CdrFilmstrip as unknown as Component },
    setup() {
      const emptyModel: StatesModel = { items: [] };
      return { emptyModel, emptyAdapter };
    },
    template:
      '<div>' +
      '<p><strong>Empty model.</strong> The adapter returned no frames, so nothing renders — the heading slot included:</p>' +
      '<div style="border: 1px dashed #757575; padding: 16px;">' +
      '<CdrFilmstrip :model="emptyModel" :adapter="emptyAdapter">' +
      '<template #heading><h3>This heading will not render</h3></template>' +
      '</CdrFilmstrip>' +
      '</div>' +
      '<p><strong>Missing adapter.</strong> Cedar logs one console warning ("No adapter provided for CdrFilmstrip") and renders nothing:</p>' +
      '<div style="border: 1px dashed #757575; padding: 16px;">' +
      '<CdrFilmstrip :model="emptyModel" />' +
      '</div>' +
      '</div>',
  }),
  parameters: {
    docs: {
      description: {
        story: [
          'CdrFilmstrip renders nothing when there is nothing to show — the whole subtree, heading slot included, is behind one conditional.',
          '',
          'Own the empty state in your app: check the model before you mount, or keep the filmstrip mounted and let it collapse. The missing-adapter case is the same render result plus one console warning naming the problem.',
        ].join('\n'),
      },
    },
  },
};
