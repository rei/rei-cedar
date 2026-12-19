import type { Meta, StoryObj } from '@storybook/vue3';
import CdrCard from './CdrCard.vue';
import CdrButton from '../button/CdrButton.vue';
import CdrLink from '../link/CdrLink.vue';
import CdrText from '../text/CdrText.vue';
import CdrEyebrow from '../text/presets/CdrEyebrow.vue';
import CdrHeadingSerif from '../text/presets/CdrHeadingSerif.vue';
import CdrImg from '../image/CdrImg.vue';
import CdrRating from '../rating/CdrRating.vue';
import tileImage from '../../dev/static/tile-image.jpg';
import leadImage from '../../dev/static/lead-static.jpg';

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
      <CdrCard v-bind="args" style="max-width: 300px; padding: 16px;">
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
    components: { CdrCard, CdrText, CdrImg, CdrRating },
    setup: () => ({ tileImage }),
    template: `
      <CdrCard style="max-width: 280px;">
        <div style="background: var(--cdr-surface-natural); aspect-ratio: 1; display: flex; align-items: center; justify-content: center;">
          <CdrImg :src="tileImage" alt="" style="width: 80%; height: 80%; object-fit: contain; mix-blend-mode: multiply;" />
        </div>
        <div style="padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 6px;">
          <CdrText style="margin: 0;"><strong>Arc'teryx</strong></CdrText>
          <CdrText style="margin: 0;">
            <a href="#" class="cdr-card__link">Beta Jacket - Men's</a>
          </CdrText>
          <CdrText style="margin: 0; display: flex; align-items: center; gap: 8px;">
            <strong style="color: #c5361b;">$359.73</strong>
            <s style="color: #6c675e;">$599.00</s>
            <span style="background: #c5361b; color: #fff; font-weight: bold; font-size: 12px; padding: 2px 6px; border-radius: 2px;">Save 40%</span>
          </CdrText>
          <CdrRating rating="4.5" count="108" size="small" compact />
          <div aria-hidden="true" style="display: flex; gap: 8px;">
            <span style="width: 24px; height: 24px; border-radius: 2px; background: #b3472e;"></span>
            <span style="width: 24px; height: 24px; border-radius: 2px; background: #2f4a5c;"></span>
          </div>
        </div>
      </CdrCard>
    `,
  }),
};

export const ArticleCard: Story = {
  render: () => ({
    components: { CdrCard, CdrText, CdrEyebrow, CdrHeadingSerif, CdrImg },
    setup: () => ({ leadImage }),
    template: `
      <CdrCard style="max-width: 350px;">
        <CdrImg :src="leadImage" alt="" style="width: 100%; aspect-ratio: 16/9; object-fit: cover; object-position: 70% 50%; display: block;" />
        <div style="padding: 24px 16px 32px; display: flex; flex-direction: column; gap: 12px;">
          <CdrEyebrow style="margin: 0;">Buying advice</CdrEyebrow>
          <CdrHeadingSerif tag="h3" scale="scale-2" style="margin: 0;">
            <a href="#" class="cdr-card__link">How to Choose a Car Camping Tent</a>
          </CdrHeadingSerif>
          <CdrText style="margin: 0;">Learn how to pick the right tent for your trips, from size and weather protection to setup and comfort.</CdrText>
        </div>
      </CdrCard>
    `,
  }),
};

export const CardGrid: Story = {
  render: () => ({
    components: { CdrCard, CdrLink, CdrText },
    template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px;">
        <CdrCard style="padding: 16px;">
          <CdrText>
            <CdrLink href="#" modifier="standalone"><h4>Camping</h4></CdrLink>
            <p style="font-size: 14px; color: #666;">Tents, sleeping bags, and more</p>
          </CdrText>
        </CdrCard>
        <CdrCard style="padding: 16px;">
          <CdrText>
            <CdrLink href="#" modifier="standalone"><h4>Hiking</h4></CdrLink>
            <p style="font-size: 14px; color: #666;">Boots, packs, and trail gear</p>
          </CdrText>
        </CdrCard>
        <CdrCard style="padding: 16px;">
          <CdrText>
            <CdrLink href="#" modifier="standalone"><h4>Climbing</h4></CdrLink>
            <p style="font-size: 14px; color: #666;">Ropes, harnesses, and hardware</p>
          </CdrText>
        </CdrCard>
        <CdrCard style="padding: 16px;">
          <CdrText>
            <CdrLink href="#" modifier="standalone"><h4>Cycling</h4></CdrLink>
            <p style="font-size: 14px; color: #666;">Bikes, helmets, and accessories</p>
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
      <CdrCard style="max-width: 400px; padding: 24px; text-align: center;">
        <CdrText>
          <div style="width: 64px; height: 64px; background: #2d5a27; border-radius: 50%; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center;">
            <span style="color: white; font-size: 24px;">✓</span>
          </div>
          <h3 style="margin: 0 0 8px 0;">Thank You!</h3>
          <p style="color: #666; margin: 0 0 16px 0;">Your membership has been renewed. You'll receive a confirmation email shortly.</p>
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
      <CdrCard v-bind="args" style="padding: 24px;">
        <CdrText>
          <h2>Section Card</h2>
          <p>This card uses a section tag instead of article, suitable for grouping related content.</p>
        </CdrText>
      </CdrCard>
    `,
  }),
};
