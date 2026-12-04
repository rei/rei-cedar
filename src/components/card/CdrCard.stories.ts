import type { Meta, StoryObj } from '@storybook/vue3';
import CdrCard from './CdrCard.vue';
import CdrButton from '../button/CdrButton.vue';
import CdrLink from '../link/CdrLink.vue';
import CdrText from '../text/CdrText.vue';

const meta: Meta<typeof CdrCard> = {
  title: 'Components/Card',
  component: CdrCard,
  tags: ['autodocs'],
  args: {
    tag: 'article',
  },
};

export default meta;
type Story = StoryObj<typeof CdrCard>;

export const Default: Story = {
  render: (args) => ({
    components: { CdrCard, CdrText },
    setup() {
      return { args };
    },
    template: `
      <CdrCard v-bind="args" class="cdr-docs-region">
        <CdrText>
          <h3>Card Title</h3>
          <p>This is some card content that describes the item or provides additional context.</p>
        </CdrText>
      </CdrCard>
    `,
  }),
};

export const ProductCard: Story = {
  render: () => ({
    components: { CdrCard, CdrButton, CdrLink, CdrText },
    template: `
      <CdrCard class="cdr-docs-width-280">
        <div class="cdr-docs-media--square">
          <span class="cdr-docs-note">Product Image</span>
        </div>
        <div class="cdr-docs-region">
          <CdrText>
            <CdrLink href="#" modifier="standalone">
              <h3 class="cdr-docs-block">Trail Running Shoes</h3>
            </CdrLink>
            <p class="cdr-docs-note cdr-docs-note--spaced">Lightweight and durable for all terrains</p>
            <p class="cdr-docs-strong cdr-docs-block--large">$129.99</p>
          </CdrText>
          <CdrButton full-width>Add to Cart</CdrButton>
        </div>
      </CdrCard>
    `,
  }),
};

export const ArticleCard: Story = {
  render: () => ({
    components: { CdrCard, CdrLink, CdrText },
    template: `
      <CdrCard class="cdr-docs-width-350">
        <div class="cdr-docs-media--wide">
          <span class="cdr-docs-inverse">Featured Image</span>
        </div>
        <div class="cdr-docs-region">
          <CdrText>
            <span class="cdr-docs-eyebrow">Expert Advice</span>
            <h3 class="cdr-docs-my-half-x">
              <CdrLink href="#">10 Tips for Your First Backpacking Trip</CdrLink>
            </h3>
            <p class="cdr-docs-note cdr-docs-flush">Learn essential skills and gear recommendations from our outdoor experts.</p>
          </CdrText>
        </div>
      </CdrCard>
    `,
  }),
};

export const CardGrid: Story = {
  render: () => ({
    components: { CdrCard, CdrLink, CdrText },
    template: `
      <div class="cdr-docs-grid cdr-docs-grid--auto">
        <CdrCard class="cdr-docs-region">
          <CdrText>
            <CdrLink href="#" modifier="standalone"><h4>Camping</h4></CdrLink>
            <p class="cdr-docs-note cdr-docs-note--spaced">Tents, sleeping bags, and more</p>
          </CdrText>
        </CdrCard>
        <CdrCard class="cdr-docs-region">
          <CdrText>
            <CdrLink href="#" modifier="standalone"><h4>Hiking</h4></CdrLink>
            <p class="cdr-docs-note cdr-docs-note--spaced">Boots, packs, and trail gear</p>
          </CdrText>
        </CdrCard>
        <CdrCard class="cdr-docs-region">
          <CdrText>
            <CdrLink href="#" modifier="standalone"><h4>Climbing</h4></CdrLink>
            <p class="cdr-docs-note cdr-docs-note--spaced">Ropes, harnesses, and hardware</p>
          </CdrText>
        </CdrCard>
        <CdrCard class="cdr-docs-region">
          <CdrText>
            <CdrLink href="#" modifier="standalone"><h4>Cycling</h4></CdrLink>
            <p class="cdr-docs-note cdr-docs-note--spaced">Bikes, helmets, and accessories</p>
          </CdrText>
        </CdrCard>
      </div>
    `,
  }),
};

export const InfoCard: Story = {
  render: () => ({
    components: { CdrCard, CdrText, CdrButton },
    template: `
      <CdrCard class="cdr-docs-region cdr-docs-region--large cdr-docs-box--center">
        <CdrText>
          <div class="cdr-docs-badge">
            <span class="cdr-docs-badge__text">✓</span>
          </div>
          <h3 class="cdr-docs-block">Thank You!</h3>
          <p class="cdr-docs-note cdr-docs-note--block">Your membership has been renewed. You'll receive a confirmation email shortly.</p>
        </CdrText>
        <CdrButton modifier="secondary">View Account</CdrButton>
      </CdrCard>
    `,
  }),
};

export const AsSection: Story = {
  args: {
    tag: 'section',
  },
  render: (args) => ({
    components: { CdrCard, CdrText },
    setup() {
      return { args };
    },
    template: `
      <CdrCard v-bind="args" class="cdr-docs-region cdr-docs-region--large">
        <CdrText>
          <h2>Section Card</h2>
          <p>This card uses a section tag instead of article, suitable for grouping related content.</p>
        </CdrText>
      </CdrCard>
    `,
  }),
};
