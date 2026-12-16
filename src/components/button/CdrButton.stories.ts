import type { Meta, StoryObj } from '@storybook/vue3';
import { computed, ref } from 'vue';
import CdrButton from './CdrButton.vue';
import IconXLg from '../icon/comps/x-lg.vue';
import IconPlusLg from '../icon/comps/plus-lg.vue';
import IconCheckLg from '../icon/comps/check-lg.vue';
import IconHeartFill from '../icon/comps/heart-fill.vue';
import IconInformationFill from '../icon/comps/information-fill.vue';
import IconPlayFill from '../icon/comps/play-fill.vue';
import {
  buttonModifierOptions,
  buttonTagOptions,
  buttonTypeOptions,
} from '../../types/componentOptions';
import { designParameters } from '../../../.storybook/docs/designParameters';
import { buttonLayoutRows, buttonVariantDefaults } from './CdrButton.design';
const iconOptions = {
  'x-lg': IconXLg,
  'plus-lg': IconPlusLg,
  'check-lg': IconCheckLg,
  'heart-fill': IconHeartFill,
  'information-fill': IconInformationFill,
  'play-fill': IconPlayFill,
} as const;

type IconName = keyof typeof iconOptions;

const iconControlOptions = ['none', ...Object.keys(iconOptions)] as const;
type IconControlName = (typeof iconControlOptions)[number];

// Design panel wiring. The meta default is primary-aligned (the generated rows
// carry the primary fallbacks); variant stories re-declare `design` with their
// own Cedar fallbacks so each panel starts on the values that story ships.
const designPanel = (defaults?: Record<string, string>) =>
  designParameters('button', {
    label: 'CdrButton',
    // CSS-module classes are hashed (`cdr-button_0-0-0`); match the stable
    // prefix so the override lands on the component element itself.
    selector: '[class^="cdr-button_"], [class*=" cdr-button_"]',
    extraRows: buttonLayoutRows,
    defaults,
  });

const meta: Meta<typeof CdrButton & { icon: IconControlName; 'icon-left': IconControlName }> = {
  title: 'Components/Button',
  component: CdrButton,
  tags: ['autodocs'],
  args: {
    tag: 'button',
    type: 'button',
    modifier: 'primary',
    size: 'medium',
    fullWidth: false,
    iconOnly: false,
    withBackground: false,
    icon: 'x-lg',
    'icon-left': 'none',
  },
  argTypes: {
    tag: {
      control: 'select',
      options: buttonTagOptions,
      description: 'Renders CdrButton as a button or anchor element',
      table: {
        type: { summary: buttonTagOptions.join(' | ') },
        defaultValue: { summary: 'button' },
      },
    },
    type: {
      control: 'select',
      options: buttonTypeOptions,
      description: 'Sets the button type',
      table: {
        type: { summary: buttonTypeOptions.join(' | ') },
        defaultValue: { summary: 'button' },
      },
    },
    modifier: {
      control: 'select',
      options: buttonModifierOptions,
      description: 'Modifies the style variant for this component',
      table: {
        type: { summary: buttonModifierOptions.join(' | ') },
        defaultValue: { summary: 'primary' },
      },
    },
    fullWidth: {
      control: 'boolean',
      description: 'Sets button width to 100%',
      table: {
        type: { summary: 'boolean | string' },
        defaultValue: { summary: 'false' },
      },
    },
    iconOnly: {
      control: 'boolean',
      description: 'Renders an icon-only button',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    withBackground: {
      control: 'boolean',
      description: 'Renders an icon-only button with a background color and border',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    icon: {
      control: 'select',
      options: iconControlOptions,
      description: 'Icon for the icon-only slot (Storybook control only)',
      table: {
        category: 'Slots',
      },
    },
    'icon-left': {
      control: 'select',
      options: iconControlOptions,
      description: 'Icon for the icon-left slot (Storybook control only)',
      table: {
        category: 'Slots',
      },
    },
  },
  parameters: {
    design: designPanel(),
    docs: {
      description: {
        component:
          'Use the native `disabled` attribute when a button should leave the tab order. When a disabled-looking button must stay focusable, for example so a screen reader user can find it and hear why it is unavailable, set `aria-disabled="true"` instead. CdrButton then shows the disabled colors, suppresses hover and active styles, and keeps a neutral focus ring. `aria-disabled` does not block clicks, so your click handler must ignore them. See the Aria disabled focusable story.',
      },
    },
  },
};

const renderButton = (label: string) => (args: any) => ({
  components: { CdrButton },
  setup() {
    const iconComponent = computed(() => {
      const name = args.icon as IconControlName;
      return name && name !== 'none' ? iconOptions[name as IconName] : null;
    });
    const iconLeftComponent = computed(() => {
      const name = args['icon-left'] as IconControlName;
      return name && name !== 'none' ? iconOptions[name as IconName] : null;
    });
    const buttonArgs = computed(() => {
      const { icon, 'icon-left': iconLeft, ...rest } = args;
      return rest;
    });
    const ariaLabel = computed(() => (args.iconOnly ? label : undefined));
    return { args, buttonArgs, iconComponent, iconLeftComponent, ariaLabel, label };
  },
  template: `
    <CdrButton v-bind="buttonArgs" :aria-label="ariaLabel">
      <template v-if="args.iconOnly && iconComponent" #icon>
        <component :is="iconComponent" inherit-color />
      </template>
      <template v-if="!args.iconOnly && iconLeftComponent" #icon-left>
        <component :is="iconLeftComponent" inherit-color />
      </template>
      <template v-if="!args.iconOnly">{{ label }}</template>
    </CdrButton>
  `,
});

export default meta;
type Story = StoryObj<typeof CdrButton>;

export const Primary: Story = {
  args: {
    modifier: 'primary',
  },
  render: renderButton('Add to Cart'),
};

export const Secondary: Story = {
  args: {
    modifier: 'secondary',
  },
  parameters: {
    design: designPanel(buttonVariantDefaults.secondary),
  },
  render: renderButton('Save for Later'),
};

export const Sale: Story = {
  args: {
    modifier: 'sale',
  },
  parameters: {
    design: designPanel(buttonVariantDefaults.sale),
  },
  render: renderButton('Shop Sale'),
};

export const Dark: Story = {
  args: {
    modifier: 'dark',
  },
  parameters: {
    design: designPanel(buttonVariantDefaults.dark),
  },
  render: renderButton('Dark Button'),
};

export const LinkStyle: Story = {
  args: {
    modifier: 'link',
  },
  parameters: {
    design: designPanel(buttonVariantDefaults.link),
  },
  render: renderButton('Link Style Button'),
};

export const Sizes: Story = {
  render: () => ({
    components: { CdrButton },
    template: `
      <div class="story-spacing">
        <CdrButton size="small">Small</CdrButton>
        <CdrButton size="medium">Medium</CdrButton>
        <CdrButton size="large">Large</CdrButton>
      </div>
    `,
  }),
};

export const FullWidth: Story = {
  args: {
    fullWidth: true,
  },
  render: renderButton('Full Width Button'),
};

export const AllVariants: Story = {
  render: () => ({
    components: { CdrButton },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <div class="story-spacing">
          <CdrButton modifier="primary">Primary</CdrButton>
          <CdrButton modifier="secondary">Secondary</CdrButton>
          <CdrButton modifier="sale">Sale</CdrButton>
          <CdrButton modifier="link">Link</CdrButton>
          <CdrButton modifier="dark">Dark</CdrButton>
        </div>
      </div>
    `,
  }),
};

export const AsAnchor: Story = {
  args: {
    tag: 'a',
    modifier: 'primary',
  },
  render: (args: any) => {
    const base = renderButton('Button as Link')(args);
    return {
      ...base,
      template: `
    <CdrButton v-bind="buttonArgs" :aria-label="ariaLabel" href="#">
      <template v-if="args.iconOnly" #icon>
        <component :is="iconComponent" inherit-color />
      </template>
      <template v-if="!args.iconOnly">{{ label }}</template>
    </CdrButton>
  `,
    };
  },
};

export const AriaDisabledFocusable: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Focusable buttons that look and read as disabled. Tab to one to see the focus ring; hover and press it to confirm it stays inert. Because `aria-disabled` does not stop the click event, the handler checks the attribute and ignores the click.',
      },
    },
  },
  render: () => ({
    components: { CdrButton },
    setup() {
      const handled = ref(0);
      const ignored = ref(0);
      const onClick = (event: Event) => {
        if ((event.currentTarget as HTMLElement).getAttribute('aria-disabled') === 'true') {
          ignored.value += 1;
          return;
        }
        handled.value += 1;
      };
      return { handled, ignored, onClick };
    },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <p>Focusable but programmatically inert (consumer prevents action). Use for states like "Added to Compare".</p>
        <div class="story-spacing">
          <CdrButton modifier="secondary" aria-disabled="true" @click="onClick">Added to compare</CdrButton>
          <CdrButton modifier="primary" aria-disabled="true" @click="onClick">Added to compare</CdrButton>
          <CdrButton modifier="dark" aria-disabled="true" @click="onClick">Added to compare</CdrButton>
          <CdrButton modifier="sale" aria-disabled="true" @click="onClick">Added to compare</CdrButton>
          <CdrButton modifier="link" aria-disabled="true" @click="onClick">Added to compare</CdrButton>
          <CdrButton modifier="primary" @click="onClick">Enabled</CdrButton>
        </div>
        <p>Clicks handled: {{ handled }}. Clicks ignored: {{ ignored }}.</p>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: () => ({
    components: { CdrButton },
    template: `
      <div class="story-spacing">
        <CdrButton modifier="primary" disabled>Primary</CdrButton>
        <CdrButton modifier="secondary" disabled>Secondary</CdrButton>
        <CdrButton modifier="sale" disabled>Sale</CdrButton>
        <CdrButton modifier="dark" disabled>Dark</CdrButton>
        <CdrButton modifier="link" disabled>Link</CdrButton>
      </div>
    `,
  }),
};

export const IconOnly: Story = {
  render: () => ({
    components: { CdrButton, IconXLg },
    template: `
      <div class="story-spacing">
        <CdrButton icon-only aria-label="Close">
          <template #icon>
            <IconXLg inherit-color />
          </template>
        </CdrButton>
        <CdrButton icon-only disabled aria-label="Close (disabled)">
          <template #icon>
            <IconXLg inherit-color />
          </template>
        </CdrButton>
      </div>
    `,
  }),
};

export const IconOnlyWithBackground: Story = {
  render: () => ({
    components: { CdrButton, IconXLg },
    template: `
      <div class="story-spacing">
        <CdrButton icon-only with-background aria-label="Close">
          <template #icon>
            <IconXLg inherit-color />
          </template>
        </CdrButton>
        <CdrButton icon-only with-background disabled aria-label="Close (disabled)">
          <template #icon>
            <IconXLg inherit-color />
          </template>
        </CdrButton>
      </div>
    `,
  }),
};
