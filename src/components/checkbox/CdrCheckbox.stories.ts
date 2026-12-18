import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import CdrCheckbox from './CdrCheckbox.vue';
import { checkboxModifierOptions, primarySecondaryOptions } from '../../types/componentOptions';
import { designParameters } from '../../../.storybook/docs/designParameters';
import { checkboxLayoutRows } from './CdrCheckbox.design';

// Design panel wiring. The generated hook rows carry the unchecked and checked
// fallbacks; the layout rows are the hand-authored contract defaults.
const designPanel = () =>
  designParameters('checkbox', {
    label: 'CdrCheckbox',
    // CSS-module classes are hashed (`cdr-checkbox_0-0-0`); match the stable
    // prefix so the override lands on the component element itself.
    selector: '[class^="cdr-checkbox_"], [class*=" cdr-checkbox_"]',
    extraRows: checkboxLayoutRows,
  });

const checkboxSizeOptions = ['small', 'medium', 'large'] as const;

const meta: Meta<typeof CdrCheckbox> = {
  title: 'Components/Checkbox',
  component: CdrCheckbox,
  tags: ['autodocs'],
  args: {
    size: 'medium',
    background: 'primary',
    disabled: false,
    indeterminate: false,
    compact: false,
    modifier: '',
  },
  argTypes: {
    size: {
      control: 'select',
      options: checkboxSizeOptions,
      description: 'Sets the checkbox size',
      table: {
        type: { summary: checkboxSizeOptions.join(' | ') },
        defaultValue: { summary: 'medium' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the checkbox',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    background: {
      control: 'select',
      options: primarySecondaryOptions,
      description: 'Sets the background color the checkbox is rendered on',
      table: {
        type: { summary: primarySecondaryOptions.join(' | ') },
        defaultValue: { summary: 'primary' },
      },
    },
    modifier: {
      control: 'select',
      options: checkboxModifierOptions,
      description: 'Modifies the component style variant',
      table: {
        type: { summary: checkboxModifierOptions.map((option) => option || '""').join(' | ') },
        defaultValue: { summary: '' },
      },
    },
    compact: {
      control: 'boolean',
      description: 'Reduces the vertical padding of the row',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    indeterminate: {
      control: 'boolean',
      description: 'Shows the checkbox in an indeterminate state',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
  },
  parameters: {
    design: designPanel(),
  },
};

export default meta;
type Story = StoryObj<typeof CdrCheckbox>;

export const Default: Story = {
  render: (args) => ({
    components: { CdrCheckbox },
    setup() {
      const checked = ref(false);
      return { args, checked };
    },
    template:
      '<CdrCheckbox v-bind="args" v-model="checked">Accept terms and conditions</CdrCheckbox>',
  }),
};

export const Checked: Story = {
  render: (args) => ({
    components: { CdrCheckbox },
    setup() {
      const checked = ref(true);
      return { args, checked };
    },
    template: '<CdrCheckbox v-bind="args" v-model="checked">Checked by default</CdrCheckbox>',
  }),
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => ({
    components: { CdrCheckbox },
    setup() {
      const checked = ref(false);
      return { args, checked };
    },
    template: '<CdrCheckbox v-bind="args" v-model="checked">Disabled checkbox</CdrCheckbox>',
  }),
};

export const Indeterminate: Story = {
  args: {
    indeterminate: true,
  },
  render: (args) => ({
    components: { CdrCheckbox },
    setup() {
      const checked = ref(false);
      return { args, checked };
    },
    template: '<CdrCheckbox v-bind="args" v-model="checked">Indeterminate state</CdrCheckbox>',
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { CdrCheckbox },
    setup() {
      const small = ref(true);
      const medium = ref(true);
      const large = ref(true);
      return { small, medium, large };
    },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <CdrCheckbox size="small" v-model="small">Small checkbox</CdrCheckbox>
        <CdrCheckbox size="medium" v-model="medium">Medium checkbox</CdrCheckbox>
        <CdrCheckbox size="large" v-model="large">Large checkbox</CdrCheckbox>
      </div>
    `,
  }),
};

export const Compact: Story = {
  render: () => ({
    components: { CdrCheckbox },
    setup() {
      const small = ref(true);
      const medium = ref(true);
      const large = ref(true);
      return { small, medium, large };
    },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <CdrCheckbox size="small" compact v-model="small">Small compact checkbox</CdrCheckbox>
        <CdrCheckbox size="medium" compact v-model="medium">Medium compact checkbox</CdrCheckbox>
        <CdrCheckbox size="large" compact v-model="large">Large compact checkbox</CdrCheckbox>
      </div>
    `,
  }),
};

export const CheckboxGroup: Story = {
  render: () => ({
    components: { CdrCheckbox },
    setup() {
      const selections = ref<string[]>(['hiking']);
      return { selections };
    },
    template: `
      <fieldset style="border: none; padding: 0;">
        <legend style="font-weight: bold; margin-bottom: 8px;">Select your interests:</legend>
        <div class="story-spacing story-spacing--vertical">
          <CdrCheckbox v-model="selections" custom-value="hiking">Hiking</CdrCheckbox>
          <CdrCheckbox v-model="selections" custom-value="camping">Camping</CdrCheckbox>
          <CdrCheckbox v-model="selections" custom-value="climbing">Climbing</CdrCheckbox>
          <CdrCheckbox v-model="selections" custom-value="cycling">Cycling</CdrCheckbox>
          <CdrCheckbox v-model="selections" custom-value="paddling">Paddling</CdrCheckbox>
        </div>
        <p style="margin-top: 16px; color: #666;">Selected: {{ selections.join(', ') || 'None' }}</p>
      </fieldset>
    `,
  }),
};

export const HideFigure: Story = {
  args: {
    modifier: 'hide-figure',
  },
  render: (args) => ({
    components: { CdrCheckbox },
    setup() {
      const checked = ref(false);
      return { args, checked };
    },
    template: `
      <CdrCheckbox v-bind="args" v-model="checked">
        <span :style="{ fontWeight: checked ? 'bold' : 'normal' }">
          Hidden checkbox (click to toggle)
        </span>
      </CdrCheckbox>
    `,
  }),
};

export const SecondaryBackground: Story = {
  args: {
    background: 'secondary',
  },
  render: (args) => ({
    components: { CdrCheckbox },
    setup() {
      const checked = ref(true);
      return { args, checked };
    },
    template: `
      <div style="background: #f7f5f0; padding: 24px; border-radius: 4px;">
        <CdrCheckbox v-bind="args" v-model="checked">Checkbox on secondary background</CdrCheckbox>
      </div>
    `,
  }),
};
