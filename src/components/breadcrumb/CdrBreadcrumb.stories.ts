import { computed } from 'vue';
import type { Meta, StoryObj } from '@storybook/vue3';
import CdrBreadcrumb from './CdrBreadcrumb.vue';
import type { BreadcrumbItem } from './types';

const trails = {
  'Short names': ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5', 'Item 6', 'Item 7'],
  'Average names': [
    'Breadcrumb 1',
    'Longer Breadcrumb 2',
    'Breadcrumb 3',
    'Really Really Long Breadcrumb 4',
    'Breadcrumb 5',
    'Breadcrumb 6',
    'Breadcrumb 7',
  ],
  'Long names': [
    'Long Breadcrumb Item 1',
    'Super Long Breadcrumb Item 2',
    'Super Really Long Breadcrumb Item 3',
    'Super Really Long Breadcrumb Item 4',
    'Super Really Long Breadcrumb Item 5',
    'Super Really Long Breadcrumb Item 6',
    'Super Really Long Breadcrumb Item 7',
  ],
  'REI product trail': [
    'Clothing',
    'Clothing Accessories',
    'Gloves and Mittens',
    'Gloves',
    'Snowsports Gloves',
    'Cross-Country Ski Gloves',
    "Women's Cross-Country Ski Gloves",
  ],
} as const;

type TrailName = keyof typeof trails;
type BreadcrumbStoryArgs = InstanceType<typeof CdrBreadcrumb>['$props'] & {
  trail: TrailName;
  itemCount: number;
};

const buildItems = (trail: TrailName, itemCount: number): BreadcrumbItem[] =>
  trails[trail].slice(0, itemCount).map((name) => ({ item: { url: 'http://rei.com', name } }));

const meta: Meta<BreadcrumbStoryArgs> = {
  title: 'Components/Breadcrumb',
  component: CdrBreadcrumb,
  tags: ['autodocs'],
  args: {
    truncationEnabled: true,
    trail: 'Average names',
    itemCount: 5,
  },
  argTypes: {
    // `items` is an array of objects, which Storybook would render as a raw JSON editor. The
    // two controls below build it instead, so the playground needs no code.
    items: { table: { disable: true }, control: false },
    trail: {
      name: 'Trail names',
      description: 'Which set of link names the playground builds the trail from.',
      control: 'radio',
      options: Object.keys(trails),
      table: { category: 'Playground' },
    },
    itemCount: {
      name: 'Number of items',
      description: 'How many links the trail contains.',
      control: { type: 'range', min: 1, max: 7, step: 1 },
      table: { category: 'Playground' },
    },
    truncationEnabled: { control: 'boolean' },
    id: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<BreadcrumbStoryArgs>;

const bindings = (args: BreadcrumbStoryArgs) => {
  const { trail, itemCount, ...rest } = args;
  return { ...rest, items: buildItems(trail, itemCount) };
};

const render: Story['render'] = (args) => ({
  components: { CdrBreadcrumb },
  setup() {
    const props = computed(() => bindings(args));
    return { props };
  },
  template: '<CdrBreadcrumb v-bind="props" />',
});

/**
 * Two-item breadcrumb - no truncation occurs
 */
export const TwoItem: Story = {
  args: {
    trail: 'Short names',
    itemCount: 2,
    id: 'two-item-breadcrumb',
  },
  render,
};

/**
 * Three-item breadcrumb - shows truncation feature
 */
export const ThreeItem: Story = {
  args: {
    trail: 'Long names',
    itemCount: 3,
    id: 'three-item-breadcrumb',
  },
  render,
};

/**
 * Five-item breadcrumb with ellipsis truncation
 */
export const WithEllipsis: Story = {
  args: {
    trail: 'Average names',
    itemCount: 5,
    truncationEnabled: true,
    id: 'ellipsis-breadcrumb',
  },
  render,
};

/**
 * Long breadcrumb trail based on REI.com example
 */
export const LongestBreadcrumb: Story = {
  args: {
    trail: 'REI product trail',
    itemCount: 7,
    id: 'longest-breadcrumb',
  },
  render,
};

/**
 * Breadcrumb with navigation event handling
 */
export const WithNavigateEvent: Story = {
  args: {
    trail: 'Short names',
    itemCount: 2,
    id: 'navigate-event-breadcrumb',
  },
  render: (args) => ({
    components: { CdrBreadcrumb },
    setup() {
      const handleNavigate = (breadcrumb: BreadcrumbItem, event: MouseEvent) => {
        event.preventDefault();
        console.log('Navigated to:', breadcrumb.item);
        alert(`Navigated to: ${breadcrumb.item.name}`);
      };

      const props = computed(() => bindings(args));
      return { props, handleNavigate };
    },
    template: '<CdrBreadcrumb v-bind="props" @navigate="handleNavigate" />',
  }),
};

/**
 * Breadcrumb without truncation enabled
 */
export const WithoutTruncation: Story = {
  args: {
    trail: 'Average names',
    itemCount: 5,
    truncationEnabled: false,
    id: 'no-truncation-breadcrumb',
  },
  render,
};
