import type { Meta, StoryObj } from '@storybook/vue3';
import { defineComponent, ref } from 'vue';
import CdrChip from './CdrChip.vue';
import CdrChipGroup from './CdrChipGroup.vue';
import { IconHeartStroke, IconHeartFill, IconXLg } from '../icon';
import { designParameters } from '../../../.storybook/docs/designParameters';
import { chipLayoutRows } from './CdrChip.design';

/**
 * Story-only wrapper. CdrChip is stateless: it renders a native `<button>` and
 * looks selected only when its parent sets `aria-pressed="true"` (or
 * `aria-checked="true"`). This wrapper owns that state so every chip in the
 * layout stories toggles on click.
 */
const SelectableChip = defineComponent({
  name: 'SelectableChip',
  components: { CdrChip },
  props: { selected: { type: Boolean, default: false } },
  setup(props) {
    const pressed = ref(props.selected);
    return { pressed };
  },
  template: `
    <CdrChip :aria-pressed="pressed ? 'true' : 'false'" @click="pressed = !pressed">
      <template v-if="$slots['icon-left']" #icon-left><slot name="icon-left" /></template>
      <slot />
      <template v-if="$slots['icon-right']" #icon-right><slot name="icon-right" /></template>
    </CdrChip>
  `,
});

const TOGGLE_PATTERN =
  'Pattern: toggle button. A native `<button>` with `aria-pressed="true|false"`, flipped on click. The chip is stateless, so the parent owns the state. Use it for a chip that turns one thing on and off.';

const meta: Meta<typeof CdrChip> = {
  title: 'Components/Chip',
  component: CdrChip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'CdrChip renders a native `<button>` and holds no selection state: it looks selected only when the parent sets `aria-pressed="true"` or `aria-checked="true"`. Pick the underlying pattern by intent. **Toggle button** (`aria-pressed`): one chip that turns something on or off. **Filter chip** (`aria-pressed="true"` plus a remove icon): an applied filter. **Single choice** (`role="radio"`, `aria-checked`, roving `tabindex`, inside `CdrChipGroup`): choose exactly one. **Multiple choice** (`role="checkbox"`, `aria-checked`, inside `CdrChipGroup`): choose any number. **Action chip** (no pressed or checked attribute): triggers an immediate action and never stays selected. Each story names its pattern.',
      },
    },
    design: designParameters('chip', {
      label: 'CdrChip',
      // CSS-module classes are hashed (`cdr-chip_0-0-0`); match the stable prefix
      // so the override lands on the chip element itself.
      selector: '[class^="cdr-chip_"], [class*=" cdr-chip_"]',
      extraRows: chipLayoutRows,
    }),
  },
};

export default meta;
type Story = StoryObj<typeof CdrChip>;

export const Default: Story = {
  render: () => ({
    components: { SelectableChip },
    template: '<SelectableChip>Default Chip</SelectableChip>',
  }),
  parameters: {
    docs: {
      description: { story: `${TOGGLE_PATTERN} This is the base chip: click it to toggle.` },
    },
  },
};

export const DefaultLongText: Story = {
  render: () => ({
    components: { SelectableChip },
    template: '<SelectableChip>Very Long Default Chip Text Content</SelectableChip>',
  }),
  parameters: {
    docs: {
      description: {
        story: `${TOGGLE_PATTERN} Checks spacing with longer text.`,
      },
    },
  },
};

export const WithIconLeft: Story = {
  render: () => ({
    components: { SelectableChip, IconHeartStroke },
    template: `
      <SelectableChip>
        <template #icon-left>
          <IconHeartStroke inherit-color size="small" />
        </template>
        Favorite
      </SelectableChip>
    `,
  }),
  parameters: {
    docs: { description: { story: `${TOGGLE_PATTERN} Icon in the left slot.` } },
  },
};

export const WithIconLeftLongText: Story = {
  render: () => ({
    components: { SelectableChip, IconHeartStroke },
    template: `
      <SelectableChip>
        <template #icon-left>
          <IconHeartStroke inherit-color size="small" />
        </template>
        Very Long Favorite Item Name
      </SelectableChip>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: `${TOGGLE_PATTERN} Checks spacing between a left icon and longer text.`,
      },
    },
  },
};

export const WithIconRight: Story = {
  render: () => ({
    components: { SelectableChip, IconXLg },
    template: `
      <SelectableChip>
        Filter
        <template #icon-right>
          <IconXLg inherit-color size="small" />
        </template>
      </SelectableChip>
    `,
  }),
  parameters: {
    docs: { description: { story: `${TOGGLE_PATTERN} Icon in the right slot.` } },
  },
};

export const WithIconRightLongText: Story = {
  render: () => ({
    components: { SelectableChip, IconXLg },
    template: `
      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
        <SelectableChip>
          Very Long Filter Name That Should Have Proper Spacing
          <template #icon-right>
            <IconXLg inherit-color size="small" />
          </template>
        </SelectableChip>
        <SelectableChip>
          Another Filter With Icon Right
          <template #icon-right>
            <IconXLg inherit-color size="small" />
          </template>
        </SelectableChip>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: `${TOGGLE_PATTERN} Checks right-icon spacing with longer text. This would have exposed the v16 to v17 render-order issue where the CSS selector broke.`,
      },
    },
  },
};

export const ToggleChip: Story = {
  render: () => ({
    components: { CdrChip, IconHeartStroke, IconHeartFill },
    setup() {
      const toggled = ref(false);
      return { toggled };
    },
    template: `
      <CdrChip
        @click="toggled = !toggled"
        :aria-pressed="toggled ? 'true' : 'false'"
      >
        <template #icon-left>
          <IconHeartStroke v-if="!toggled" inherit-color size="small" />
          <IconHeartFill v-else inherit-color size="small" />
        </template>
        {{ toggled ? 'Favorited' : 'Favorite' }}
      </CdrChip>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Pattern: toggle button. A native <button> with aria-pressed="true|false" flipped on click; the icon and label change with the state. Use it for a single chip that turns a setting or favorite on and off.',
      },
    },
  },
};

export const ToggleChipLongText: Story = {
  render: () => ({
    components: { CdrChip, IconHeartStroke, IconHeartFill },
    setup() {
      const toggled = ref(false);
      return { toggled };
    },
    template: `
      <CdrChip
        @click="toggled = !toggled"
        :aria-pressed="toggled ? 'true' : 'false'"
      >
        <template #icon-left>
          <IconHeartStroke v-if="!toggled" inherit-color size="small" />
          <IconHeartFill v-else inherit-color size="small" />
        </template>
        {{ toggled ? 'Very Long Favorited Item Name' : 'Very Long Favorite Item Name' }}
      </CdrChip>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Pattern: toggle button (aria-pressed). Tests a toggle chip with longer text so spacing and icon position hold during state changes.',
      },
    },
  },
};

export const FilterChip: Story = {
  render: () => ({
    components: { CdrChip, IconXLg },
    setup() {
      const filters = ref(['Hiking', 'Camping', 'Backpacking']);
      const removeFilter = (index: number) => {
        filters.value.splice(index, 1);
      };
      return { filters, removeFilter };
    },
    template: `
      <div>
        <p style="margin-bottom: 12px; color: #666;">Active Filters:</p>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <CdrChip
            v-for="(filter, index) in filters"
            :key="filter"
            @click="removeFilter(index)"
            aria-pressed="true"
          >
            {{ filter }}
            <template #icon-right>
              <IconXLg size="small" inherit-color />
            </template>
          </CdrChip>
        </div>
        <p v-if="filters.length === 0" style="margin-top: 12px; color: #999;">
          No active filters
        </p>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Pattern: filter chip. A toggle button that is always aria-pressed="true" while the filter is applied, with a remove icon in the right slot; click removes it. If it controls an input elsewhere, point aria-controls at that input.',
      },
    },
  },
};

export const FilterChipLongText: Story = {
  render: () => ({
    components: { CdrChip, IconXLg },
    setup() {
      const filters = ref([
        'Very Long Hiking Activity Name',
        'Extended Camping Experience',
        'Backpacking Adventure Trip',
      ]);
      const removeFilter = (index: number) => {
        filters.value.splice(index, 1);
      };
      return { filters, removeFilter };
    },
    template: `
      <div>
        <p style="margin-bottom: 12px; color: #666;">Active Filters (Long Text):</p>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <CdrChip
            v-for="(filter, index) in filters"
            :key="filter"
            @click="removeFilter(index)"
            aria-pressed="true"
          >
            {{ filter }}
            <template #icon-right>
              <IconXLg size="small" inherit-color />
            </template>
          </CdrChip>
        </div>
        <p v-if="filters.length === 0" style="margin-top: 12px; color: #999;">
          No active filters
        </p>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Pattern: filter chip (aria-pressed="true" plus a right remove icon). Tests longer text so the icon does not overlap the label.',
      },
    },
  },
};

export const ChipGroupRadio: Story = {
  render: () => ({
    components: { CdrChipGroup, CdrChip },
    setup() {
      const months = ['January', 'February', 'March', 'April', 'May', 'June'];
      const selectedMonth = ref('March');
      const selectMonth = (month: string) => {
        selectedMonth.value = month;
      };
      return { months, selectedMonth, selectMonth };
    },
    template: `
      <div>
        <CdrChipGroup label="Pick One Month">
          <CdrChip
            v-for="(month, i) in months"
            :key="month"
            @click="selectMonth(month)"
            :disabled="i === 4"
            :aria-checked="selectedMonth === month ? 'true' : 'false'"
            role="radio"
            :tabindex="selectedMonth === month ? '0' : '-1'"
          >
            {{ month }}
          </CdrChip>
        </CdrChipGroup>
        <p style="margin-top: 16px; color: #666;">Selected: {{ selectedMonth }}</p>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Pattern: single choice. Use when exactly one option may be selected (like radio buttons). Wrap in CdrChipGroup; each chip gets role="radio" and aria-checked; only the checked chip is tabbable (tabindex 0, others -1) and Arrow keys move between chips. Picking a chip deselects the others.',
      },
    },
  },
};

export const ChipGroupCheckbox: Story = {
  render: () => ({
    components: { CdrChipGroup, CdrChip },
    setup() {
      const months = ['January', 'February', 'March', 'April', 'May', 'June'];
      const selectedMonths = ref<string[]>(['February', 'April']);
      const selectMonths = (month: string) => {
        const index = selectedMonths.value.indexOf(month);
        if (index > -1) {
          selectedMonths.value.splice(index, 1);
        } else {
          selectedMonths.value.push(month);
        }
      };
      return { months, selectedMonths, selectMonths };
    },
    template: `
      <div>
        <CdrChipGroup label="Pick As Many Months As You Like">
          <CdrChip
            v-for="(month, i) in months"
            :key="month"
            @click="selectMonths(month)"
            :disabled="i === 3"
            :aria-checked="selectedMonths.includes(month) ? 'true' : 'false'"
            role="checkbox"
          >
            {{ month }}
          </CdrChip>
        </CdrChipGroup>
        <p style="margin-top: 16px; color: #666;">
          Selected: {{ selectedMonths.length > 0 ? selectedMonths.join(', ') : 'None' }}
        </p>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Pattern: multiple choice. Use when any number of options may be selected (like checkboxes). Wrap in CdrChipGroup; each chip gets role="checkbox" and aria-checked; each chip toggles on its own and does not change the others.',
      },
    },
  },
};

export const ActionChip: Story = {
  render: () => ({
    components: { CdrChip },
    setup() {
      const count = ref(0);
      return { count };
    },
    template: `
      <div>
        <CdrChip @click="count += 1">Add to trip</CdrChip>
        <p style="margin-top: 12px; color: #666;">Triggered {{ count }} times</p>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Pattern: action chip. A native <button> with no aria-pressed or aria-checked: it performs an immediate action and never stays selected, so it returns to rest after the click. This is the only story where that is correct.',
      },
    },
  },
};

export const Selected: Story = {
  render: () => ({
    components: { SelectableChip, IconHeartFill },
    template: `
      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
        <SelectableChip selected>Selected</SelectableChip>
        <SelectableChip selected>
          <template #icon-left>
            <IconHeartFill inherit-color size="small" />
          </template>
          Selected with icon
        </SelectableChip>
        <SelectableChip selected>
          <template #icon-right>
            <IconXLg inherit-color size="small" />
          </template>
          Selected with icon
        </SelectableChip>
        <SelectableChip selected>Very Long Selected Chip Text Content</SelectableChip>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: `${TOGGLE_PATTERN} These chips start selected (aria-pressed="true"); click to deselect. Hover, press, and Tab to them to check each selected state against Figma.`,
      },
    },
  },
};

export const DisabledChip: Story = {
  render: () => ({
    components: { CdrChip },
    template: '<CdrChip disabled>Disabled Chip</CdrChip>',
  }),
};

export const DisabledChipLongText: Story = {
  render: () => ({
    components: { CdrChip },
    template: '<CdrChip disabled>Very Long Disabled Chip Text Content</CdrChip>',
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Tests disabled chip with longer text content to ensure proper spacing and disabled state rendering.',
      },
    },
  },
};

export const MultipleChips: Story = {
  render: () => ({
    components: { SelectableChip, IconHeartStroke },
    template: `
      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
        <SelectableChip>Hiking</SelectableChip>
        <SelectableChip selected>Camping</SelectableChip>
        <SelectableChip>Backpacking</SelectableChip>
        <SelectableChip>Climbing</SelectableChip>
        <SelectableChip>
          <template #icon-left>
            <IconHeartStroke inherit-color size="small" />
          </template>
          Favorites
        </SelectableChip>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: `${TOGGLE_PATTERN} Each chip toggles independently, so any number can be selected. For a managed set where the choice matters, use the single-choice or multiple-choice group stories instead.`,
      },
    },
  },
};

export const MultipleChipsLongText: Story = {
  render: () => ({
    components: { SelectableChip, IconHeartStroke },
    template: `
      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
        <SelectableChip>Extended Hiking Activity</SelectableChip>
        <SelectableChip selected>Camping Experience Weekend</SelectableChip>
        <SelectableChip>Backpacking Adventure Trip</SelectableChip>
        <SelectableChip>Rock Climbing Course</SelectableChip>
        <SelectableChip selected>
          <template #icon-left>
            <IconHeartStroke inherit-color size="small" />
          </template>
          Favorite Activities List
        </SelectableChip>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: `${TOGGLE_PATTERN} Checks spacing and layout in a flex container with longer text; one chip starts selected.`,
      },
    },
  },
};

export const BothIconsLongText: Story = {
  render: () => ({
    components: { SelectableChip, IconHeartStroke, IconXLg },
    template: `
      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
        <SelectableChip>
          <template #icon-left>
            <IconHeartStroke inherit-color size="small" />
          </template>
          Very Long Chip With Both Icons
          <template #icon-right>
            <IconXLg inherit-color size="small" />
          </template>
        </SelectableChip>
        <SelectableChip>
          <template #icon-left>
            <IconHeartStroke inherit-color size="small" />
          </template>
          Another Long Text Example
          <template #icon-right>
            <IconXLg inherit-color size="small" />
          </template>
        </SelectableChip>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: `${TOGGLE_PATTERN} Checks spacing with both icon slots and longer text.`,
      },
    },
  },
};
