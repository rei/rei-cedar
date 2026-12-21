import type { ArgTypes, Meta, StoryObj } from '@storybook/vue3';
import { nextTick, ref } from 'vue';
import CdrChip from './CdrChip.vue';
import CdrChipGroup from './CdrChipGroup.vue';
import { IconHeartStroke, IconHeartFill, IconXLg } from '../icon';
import { designParameters } from '../../../.storybook/docs/designParameters';
import { chipLayoutRows } from './CdrChip.design';

const meta: Meta<typeof CdrChip> = {
  title: 'Components/Chip',
  component: CdrChip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'CdrChip renders a native `<button>` and holds no selection state: it looks selected only when the parent sets `aria-pressed="true"` or `aria-checked="true"`. Choose the chip by intent. **Default chip**: no icon; performs an immediate action and never stays selected. **Toggle chip**: icon-left that fills when on; `aria-pressed`. **Filter chip**: remove (X) icon on the right; `aria-pressed="true"`; removes itself when activated. **Single choice** (`role="radio"`) and **multiple choice** (`role="checkbox"`) chips: always inside `CdrChipGroup`. Use one icon per chip, and an icon only for the pattern that needs it. Each story names its pattern and when to use it.',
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

const WHEN = {
  default:
    'When to use: a chip that specifies, categorizes or immediately performs a discrete action and does not stay selected (for example "Add to trip"). No icons. Pattern: a native `<button>` with no `aria-pressed` or `aria-checked`, so it returns to rest after the click. If the choice must persist, use a toggle, filter or group chip.',
  toggle:
    'When to use: one chip that turns a single setting or item on and off (for example "Favorite"). The left icon is only for toggles and fills when on. Pattern: a native `<button>` with `aria-pressed="true|false"` flipped on click; the parent owns the state. The accessibility page also mentions `role="switch"` with `aria-checked` for toggles; these stories use `aria-pressed` as the implementation page says (design to confirm).',
  filter:
    'When to use: show an applied filter the user can remove. The X icon is only for filter chips and sits in the right slot. Pattern: a native `<button>` with `aria-pressed="true"` while applied; activating it (Enter, Space or Delete/Backspace) removes the chip and focus moves to the next chip, then the previous one, then the empty message. If it controls an input elsewhere, set `aria-controls` to that input.',
  radio:
    'When to use: choose exactly one option from a set (a more prominent alternative to radio buttons). Pattern: chips inside `CdrChipGroup`, each with `role="radio"` and `aria-checked`; the checked chip has `tabindex="0"` and the others `-1`; Arrow keys move focus; picking a chip deselects the others. Pass a `label` (hidden by default) that describes the group.',
  checkbox:
    'When to use: choose any number of options from a set (a more prominent alternative to checkboxes). Pattern: chips inside `CdrChipGroup`, each with `role="checkbox"` and `aria-checked`; each chip toggles on its own and does not change the others. Pass a `label` (hidden by default) that describes the group.',
};

const describe = (story: string) => ({ docs: { description: { story } } });

// ─── Playground: Controls ───────────────────────────────────────────────────

type PlaygroundArgs = {
  label: string;
  disabled: boolean;
  selected: boolean;
  icon: 'none' | 'left' | 'right';
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { label: 'Chip label', disabled: false, selected: false, icon: 'none' },
  argTypes: {
    label: { control: 'text', description: 'Default slot content.' },
    disabled: { control: 'boolean', description: 'Native `disabled` attribute on the button.' },
    selected: {
      control: 'boolean',
      description:
        'Not a prop: the parent sets `aria-pressed="true"` (or `aria-checked="true"` with a role) to show a chip as selected. CdrChip holds no selection state.',
    },
    icon: {
      control: 'inline-radio',
      options: ['none', 'left', 'right'],
      description:
        'Not a prop: the `icon-left` or `icon-right` slot. Use one icon per chip: left only for toggle chips, right (X) only for filter chips. CdrChip does not validate this, so the control offers one at a time.',
    },
  },
  render: (args) => ({
    components: { CdrChip, IconHeartStroke, IconXLg },
    setup: () => ({ args }),
    template: `
      <CdrChip :disabled="args.disabled" :aria-pressed="args.selected ? 'true' : 'false'">
        <template v-if="args.icon === 'left'" #icon-left>
          <IconHeartStroke inherit-color size="small" />
        </template>
        {{ args.label }}
        <template v-if="args.icon === 'right'" #icon-right>
          <IconXLg inherit-color size="small" />
        </template>
      </CdrChip>
    `,
  }),
  parameters: describe(
    'Use Controls to try label, disabled, selected and icon. These map to the button attribute, `aria-pressed` and the icon slots, not to component props (CdrChip has none). The other stories show each real pattern.',
  ),
};

// ─── Default chips: no icons, perform an action ─────────────────────────────

export const Default: Story = {
  render: () => ({
    components: { CdrChip },
    setup() {
      const count = ref(0);
      return { count };
    },
    template: `
      <div>
        <CdrChip @click="count += 1">Add to trip</CdrChip>
        <p style="margin-top: 12px; color: #666;">Pressed {{ count }} times</p>
      </div>
    `,
  }),
  parameters: describe(WHEN.default),
};

export const DefaultLongText: Story = {
  render: () => ({
    components: { CdrChip },
    template: '<CdrChip>Add very long trip activity name to the plan</CdrChip>',
  }),
  parameters: describe(`${WHEN.default} Checks spacing with longer text.`),
};

export const MultipleDefaultChips: Story = {
  render: () => ({
    components: { CdrChip },
    template: `
      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
        <CdrChip>Hiking</CdrChip>
        <CdrChip>Camping</CdrChip>
        <CdrChip>Backpacking</CdrChip>
        <CdrChip>Climbing</CdrChip>
        <CdrChip>Trail running</CdrChip>
      </div>
    `,
  }),
  parameters: describe(
    `${WHEN.default} Chips that offer a selection belong in a group (see the single and multiple choice stories), not loose like this.`,
  ),
};

export const DisabledChip: Story = {
  render: () => ({
    components: { CdrChip },
    template: '<CdrChip disabled>Disabled chip</CdrChip>',
  }),
  parameters: describe(
    'A disabled default chip. Figma has no disabled variant for selected chips (design to confirm).',
  ),
};

export const DisabledChipLongText: Story = {
  render: () => ({
    components: { CdrChip },
    template: '<CdrChip disabled>Very long disabled chip text content</CdrChip>',
  }),
  parameters: describe('Tests a disabled chip with longer text.'),
};

// ─── Toggle chips: icon-left that fills when on ─────────────────────────────

export const ToggleChip: Story = {
  render: () => ({
    components: { CdrChip, IconHeartStroke, IconHeartFill },
    setup() {
      const toggled = ref(false);
      return { toggled };
    },
    template: `
      <CdrChip @click="toggled = !toggled" :aria-pressed="toggled ? 'true' : 'false'">
        <template #icon-left>
          <IconHeartFill v-if="toggled" inherit-color size="small" />
          <IconHeartStroke v-else inherit-color size="small" />
        </template>
        {{ toggled ? 'Favorited' : 'Favorite' }}
      </CdrChip>
    `,
  }),
  parameters: describe(WHEN.toggle),
};

export const ToggleChipSelected: Story = {
  render: () => ({
    components: { CdrChip, IconHeartStroke, IconHeartFill },
    setup() {
      const toggled = ref(true);
      return { toggled };
    },
    template: `
      <CdrChip @click="toggled = !toggled" :aria-pressed="toggled ? 'true' : 'false'">
        <template #icon-left>
          <IconHeartFill v-if="toggled" inherit-color size="small" />
          <IconHeartStroke v-else inherit-color size="small" />
        </template>
        {{ toggled ? 'Favorited' : 'Favorite' }}
      </CdrChip>
    `,
  }),
  parameters: describe(
    `${WHEN.toggle} This one starts on, to check the selected state against Figma: hover, press and Tab to it.`,
  ),
};

export const ToggleChipLongText: Story = {
  render: () => ({
    components: { CdrChip, IconHeartStroke, IconHeartFill },
    setup() {
      const toggled = ref(false);
      return { toggled };
    },
    template: `
      <CdrChip @click="toggled = !toggled" :aria-pressed="toggled ? 'true' : 'false'">
        <template #icon-left>
          <IconHeartFill v-if="toggled" inherit-color size="small" />
          <IconHeartStroke v-else inherit-color size="small" />
        </template>
        {{ toggled ? 'Very long favorited item name' : 'Very long favorite item name' }}
      </CdrChip>
    `,
  }),
  parameters: describe(
    `${WHEN.toggle} Checks left-icon spacing with longer text through state changes.`,
  ),
};

export const DisabledToggleChip: Story = {
  render: () => ({
    components: { CdrChip, IconHeartStroke },
    template: `
      <CdrChip disabled aria-pressed="false">
        <template #icon-left>
          <IconHeartStroke inherit-color size="small" />
        </template>
        Favorite
      </CdrChip>
    `,
  }),
  parameters: describe(
    'A disabled toggle chip: use the native disabled attribute, keep aria-pressed so the state is still announced, and keep the left icon. Figma defines Disabled for unselected chips only; a disabled selected chip is a Figma gap.',
  ),
};

// ─── Filter chips: X on the right, removes the chip ─────────────────────────

const filterStory = (initial: string[], label: string) => ({
  components: { CdrChip, IconXLg },
  setup() {
    const filters = ref([...initial]);
    const group = ref<HTMLElement | null>(null);
    const empty = ref<HTMLElement | null>(null);
    const status = ref('');
    const remove = async (index: number) => {
      const [removed] = filters.value.splice(index, 1);
      status.value = `${removed} filter removed`;
      await nextTick();
      const chips = group.value?.querySelectorAll<HTMLElement>('button') ?? [];
      (chips[Math.min(index, chips.length - 1)] ?? empty.value)?.focus();
    };
    const reset = () => {
      filters.value = [...initial];
      status.value = 'Filters reset';
    };
    return { filters, group, empty, status, remove, reset };
  },
  template: `
    <div>
      <p style="margin-bottom: 12px; color: #666;">${label}</p>
      <div ref="group" role="group" aria-label="Active filters" style="display: flex; gap: 8px; flex-wrap: wrap;">
        <CdrChip
          v-for="(filter, index) in filters"
          :key="filter"
          aria-pressed="true"
          @click="remove(index)"
          @keydown.delete.prevent="remove(index)"
        >
          {{ filter }}
          <template #icon-right>
            <IconXLg size="small" inherit-color />
          </template>
        </CdrChip>
      </div>
      <p v-if="filters.length === 0" ref="empty" tabindex="-1" style="margin-top: 12px; color: #666;">
        No active filters
      </p>
      <p role="status" aria-live="polite" style="margin-top: 12px; color: #666;">{{ status }}</p>
      <button type="button" style="margin-top: 8px;" @click="reset">Reset filters</button>
    </div>
  `,
});

export const FilterChip: Story = {
  render: () => filterStory(['Hiking', 'Camping', 'Backpacking'], 'Active filters:'),
  parameters: describe(WHEN.filter),
};

export const FilterChipLongText: Story = {
  render: () =>
    filterStory(
      [
        'Very long hiking activity name',
        'Extended camping experience',
        'Backpacking adventure trip',
      ],
      'Active filters (long text):',
    ),
  parameters: describe(
    `${WHEN.filter} Checks right-icon spacing with longer text so the X does not overlap the label. This would have exposed the v16 to v17 render-order issue where the CSS selector broke.`,
  ),
};

export const DisabledFilterChip: Story = {
  render: () => ({
    components: { CdrChip, IconXLg },
    template: `
      <CdrChip disabled aria-pressed="true">
        Hiking
        <template #icon-right>
          <IconXLg size="small" inherit-color />
        </template>
      </CdrChip>
    `,
  }),
  parameters: describe(
    'A disabled filter chip: the filter stays applied but cannot be removed. Use the native disabled attribute with aria-pressed="true". Figma has no Selected + Disabled frame, so how this looks is a design question.',
  ),
};

type GroupArgs = { label: string; hideLabel: boolean };

const groupArgTypes: Partial<ArgTypes<GroupArgs>> = {
  label: { control: 'text', description: 'CdrChipGroup `label` prop: describes the group.' },
  hideLabel: {
    control: 'boolean',
    description:
      'CdrChipGroup `hideLabel` prop: hides the label visually but keeps it for screen readers. The choice type is not a prop: it comes from `role="radio"` or `role="checkbox"` and `aria-checked` on each chip.',
  },
};

// ─── Single choice (radio) ──────────────────────────────────────────────────

export const ChipGroupRadio: StoryObj<GroupArgs> = {
  args: { label: 'Pick one month', hideLabel: true },
  argTypes: groupArgTypes,
  render: (args) => ({
    components: { CdrChipGroup, CdrChip },
    setup() {
      const months = ['January', 'February', 'March', 'April', 'May', 'June'];
      const selectedMonth = ref('March');
      const selectMonth = (month: string) => {
        selectedMonth.value = month;
      };
      return { args, months, selectedMonth, selectMonth };
    },
    template: `
      <div>
        <CdrChipGroup :label="args.label" :hide-label="args.hideLabel">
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
  parameters: describe(WHEN.radio),
};

// ─── Multiple choice (checkbox) ─────────────────────────────────────────────

export const ChipGroupCheckbox: StoryObj<GroupArgs> = {
  args: { label: 'Pick as many months as you like', hideLabel: true },
  argTypes: groupArgTypes,
  render: (args) => ({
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
      return { args, months, selectedMonths, selectMonths };
    },
    template: `
      <div>
        <CdrChipGroup :label="args.label" :hide-label="args.hideLabel">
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
  parameters: describe(WHEN.checkbox),
};
