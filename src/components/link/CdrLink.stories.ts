import type { Meta, StoryObj } from '@storybook/vue3';
import CdrLink from './CdrLink.vue';
import IconArrowLeft from '../icon/comps/arrow-left.vue';
import IconArrowRight from '../icon/comps/arrow-right.vue';
import { linkModifierOptions, linkTagOptions } from '../../types/componentOptions';
import { designParameters } from '../../../.storybook/docs/designParameters';
import { linkLayoutRows, linkStandaloneDefaults } from './CdrLink.design';

const designPanel = (defaults?: Record<string, string>) =>
  designParameters('link', {
    label: 'CdrLink',
    // CSS-module classes are hashed (`cdr-link_0-0-0`); match the stable
    // prefix so the override lands on the component element itself.
    selector: '[class^="cdr-link_"], [class*=" cdr-link_"]',
    extraRows: linkLayoutRows,
    defaults,
  });

const meta: Meta<typeof CdrLink> = {
  title: 'Components/Link',
  component: CdrLink,
  tags: ['autodocs'],
  parameters: { design: designPanel() },
  decorators: [
    () => ({
      template: '<div @click="keepInStory"><story /></div>',
      methods: {
        keepInStory(event: MouseEvent) {
          if ((event.target as HTMLElement).closest('a')) event.preventDefault();
        },
      },
    }),
  ],
  args: {
    tag: 'a',
    href: '#',
    modifier: '',
    inheritColor: false,
  },
  argTypes: {
    tag: {
      control: 'select',
      options: linkTagOptions,
      description: 'Sets valid HTML element tag',
      table: {
        type: { summary: linkTagOptions.join(' | ') },
        defaultValue: { summary: 'a' },
      },
    },
    modifier: {
      control: 'select',
      options: linkModifierOptions,
      description: 'Modifies the style variant for this component',
      table: {
        type: { summary: linkModifierOptions.map((option) => option || '""').join(' | ') },
        defaultValue: { summary: '' },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CdrLink>;

export const Default: Story = {
  parameters: {
    docs: {
      source: {
        code: `<CdrLink href="#">Default Link</CdrLink>`,
      },
    },
  },
  render: (args) => ({
    components: { CdrLink },
    setup() {
      return { args };
    },
    template: '<CdrLink v-bind="args">Default Link</CdrLink>',
  }),
};

export const Standalone: Story = {
  parameters: {
    design: designPanel(linkStandaloneDefaults),
    docs: {
      source: {
        code: `<CdrLink href="#" modifier="standalone">Standalone Link</CdrLink>`,
      },
    },
  },
  args: {
    modifier: 'standalone',
  },
  render: (args) => ({
    components: { CdrLink },
    setup() {
      return { args };
    },
    template: '<CdrLink v-bind="args">Standalone Link</CdrLink>',
  }),
};

export const Neutral: Story = {
  parameters: {
    docs: {
      source: {
        code: `<CdrLink href="#" modifier="neutral" style="gap: var(--cdr-space-half-x)">
  Neutral link
  <IconArrowRight inherit-color />
</CdrLink>`,
      },
    },
  },
  args: {
    modifier: 'neutral',
  },
  render: (args) => ({
    components: { CdrLink, IconArrowRight },
    setup() {
      return { args };
    },
    template: `
      <CdrLink v-bind="args" style="gap: var(--cdr-space-half-x)">
        Neutral link
        <IconArrowRight inherit-color />
      </CdrLink>
    `,
  }),
};

export const IconLeft: Story = {
  parameters: {
    docs: {
      source: {
        code: `<CdrLink href="#" style="gap: var(--cdr-space-half-x)">
  <IconArrowLeft inherit-color />
  Icon on left
</CdrLink>`,
      },
    },
  },
  render: (args) => ({
    components: { CdrLink, IconArrowLeft },
    setup() {
      return { args };
    },
    template: `
      <CdrLink v-bind="args" style="gap: var(--cdr-space-half-x)">
        <IconArrowLeft inherit-color />
        Icon on left
      </CdrLink>
    `,
  }),
};

export const IconRight: Story = {
  parameters: {
    docs: {
      source: {
        code: `<CdrLink href="#" style="gap: var(--cdr-space-half-x)">
  Icon on right
  <IconArrowRight inherit-color />
</CdrLink>`,
      },
    },
  },
  render: (args) => ({
    components: { CdrLink, IconArrowRight },
    setup() {
      return { args };
    },
    template: `
      <CdrLink v-bind="args" style="gap: var(--cdr-space-half-x)">
        Icon on right
        <IconArrowRight inherit-color />
      </CdrLink>
    `,
  }),
};

export const StandaloneWithIcons: Story = {
  parameters: {
    design: designPanel(linkStandaloneDefaults),
    docs: {
      source: {
        code: `<CdrLink href="#" modifier="standalone" style="gap: var(--cdr-space-half-x)">
  <IconArrowLeft inherit-color />
  Icon on left
</CdrLink>

<CdrLink href="#" modifier="standalone" style="gap: var(--cdr-space-half-x)">
  Icon on right
  <IconArrowRight inherit-color />
</CdrLink>`,
      },
    },
  },
  args: {
    modifier: 'standalone',
  },
  render: (args) => ({
    components: { CdrLink, IconArrowLeft, IconArrowRight },
    setup() {
      return { args };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: var(--cdr-space-one-x); align-items: flex-start">
        <CdrLink v-bind="args" style="gap: var(--cdr-space-half-x)">
          <IconArrowLeft inherit-color />
          Icon on left
        </CdrLink>
        <CdrLink v-bind="args" style="gap: var(--cdr-space-half-x)">
          Icon on right
          <IconArrowRight inherit-color />
        </CdrLink>
      </div>
    `,
  }),
};

export const InheritColor: Story = {
  parameters: {
    docs: {
      source: {
        code: `<p style="color: #b11020;">
  This text is red and the <CdrLink href="#" inherit-color>link inherits the color</CdrLink>.
</p>`,
      },
    },
  },
  args: {
    inheritColor: true,
  },
  render: (args) => ({
    components: { CdrLink },
    setup() {
      return { args };
    },
    template: `
      <p style="color: #b11020;">
        This text is red and the <CdrLink v-bind="args">link inherits the color</CdrLink>.
      </p>
    `,
  }),
};

export const ExternalLink: Story = {
  parameters: {
    docs: {
      source: {
        code: `<CdrLink href="https://www.rei.com" target="_blank">Visit REI.com (opens in new tab)</CdrLink>`,
      },
    },
  },
  args: {
    href: 'https://www.rei.com',
    target: '_blank',
  },
  render: (args) => ({
    components: { CdrLink },
    setup() {
      return { args };
    },
    template: '<CdrLink v-bind="args">Visit REI.com (opens in new tab)</CdrLink>',
  }),
};

export const InParagraph: Story = {
  parameters: {
    docs: {
      source: {
        code: `<p>
  Looking for outdoor gear? Check out our
  <CdrLink href="#">camping equipment</CdrLink>,
  <CdrLink href="#">hiking boots</CdrLink>, and
  <CdrLink href="#">backpacks</CdrLink> for your next adventure.
</p>`,
      },
    },
  },
  render: () => ({
    components: { CdrLink },
    template: `
      <p>
        Looking for outdoor gear? Check out our
        <CdrLink href="#">camping equipment</CdrLink>,
        <CdrLink href="#">hiking boots</CdrLink>, and
        <CdrLink href="#">backpacks</CdrLink> for your next adventure.
      </p>
    `,
  }),
};

export const AsButton: Story = {
  parameters: {
    docs: {
      source: {
        code: `<CdrLink tag="button">Link styled as button</CdrLink>`,
      },
    },
  },
  args: {
    tag: 'button',
  },
  render: (args) => ({
    components: { CdrLink },
    setup() {
      return { args };
    },
    template: '<CdrLink v-bind="args">Link styled as button</CdrLink>',
  }),
};
