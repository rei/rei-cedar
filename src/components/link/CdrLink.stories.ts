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
      description: {
        story: `Use the default link in or next to a body of text, to navigate to another page or to another part of the same page. It is underlined at rest so it reads as a link without relying on color alone, and drops the underline on hover.`,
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
    docs: {
      description: {
        story: `Use a standalone link when it sits apart from body text as a call to action, such as finding a store or viewing related products. It has no underline at rest and underlines on hover and keyboard focus.`,
      },
    },
    design: designPanel(linkStandaloneDefaults),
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
      description: {
        story: `Use a neutral link when the link should read in the neutral text color instead of the action blue, for example in menus or navigation. It can stack with other modifiers, such as standalone.`,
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
      description: {
        story: `Use an icon to reinforce where a link goes, such as a back arrow. Put the icon inside the link so it shares the click target, and pass inherit-color so it changes color with the link on hover, focus and press. Cedar adds no space around the icon, so set a gap as shown.`,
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
      description: {
        story: `Use a trailing icon to signal movement forward or away, such as an arrow or external-link mark. Put the icon inside the link and pass inherit-color so it follows the link's states. Cedar adds no space around the icon, so set a gap as shown.`,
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
    docs: {
      description: {
        story: `Standalone links with an icon on either side, for calls to action such as a store finder or a related-products link. The icon follows the link color in every state.`,
      },
    },
    design: designPanel(linkStandaloneDefaults),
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
      description: {
        story: `Use inheritColor when a link sits in text that already has its own color, such as on a colored surface, and should keep it. Check the contrast of that color against the background yourself; Cedar only guarantees contrast for the default link on light backgrounds.`,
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
      description: {
        story: `Use target="_blank" only when you need to open another site in a new tab, and say so in the link text so screen reader users know before they activate it.`,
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
      description: {
        story: `Several default links inside a paragraph. Keep the behavior of grouped links consistent: every link should navigate, and none should trigger an action.`,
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

export const Disabled: Story = {
  parameters: {
    docs: {
      description: {
        story: `Use a disabled link only when the link is rendered as a button with tag="button". A link that navigates should stay an anchor, and anchors cannot be disabled. A disabled link button is greyed, not underlined, and ignores hover.`,
      },
    },
  },
  args: {
    tag: 'button',
  },
  render: (args) => ({
    components: { CdrLink, IconArrowRight },
    setup() {
      return { args };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: var(--cdr-space-one-x); align-items: flex-start">
        <CdrLink v-bind="args" disabled style="gap: var(--cdr-space-half-x)">
          Disabled link button
          <IconArrowRight inherit-color />
        </CdrLink>
        <CdrLink v-bind="args" disabled modifier="neutral">Disabled neutral link button</CdrLink>
      </div>
    `,
  }),
};

export const AsButton: Story = {
  parameters: {
    docs: {
      description: {
        story: `Use tag="button" when the element performs an action, such as opening a modal or toggling a display, rather than navigating, and there is no href. For a link that has the spacing and size of a button, use CdrButton with the link modifier instead.`,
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
