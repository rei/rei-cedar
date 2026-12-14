import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import CdrLink from '../link/CdrLink.vue';
import IconXLg from '../icon/comps/x-lg.vue';
import CdrBanner from './CdrBanner.vue';
import CdrButton from '../button/CdrButton.vue';
import IconQuestionFill from '../icon/comps/question-fill.vue';
import IconInformationFill from '../icon/comps/information-fill.vue';
import IconInformationStroke from '../icon/comps/information-stroke.vue';
import IconWarningFill from '../icon/comps/warning-fill.vue';
import IconCheckFill from '../icon/comps/check-fill.vue';
import IconErrorFill from '../icon/comps/error-fill.vue';
import { statusTypeOptions } from '../../types/componentOptions';
import { designParameters } from '../../../.storybook/docs/designParameters';
import { bannerLayoutRows, bannerRowFilter, type BannerStatusType } from './CdrBanner.design';

// Design panel wiring. Color hooks are scoped per status, so each status story
// lists only the names its banner reads; the default story lists the unscoped
// names and the all-types story lists every row. The selector targets the root
// element only: CSS-module classes are hashed (`cdr-banner_0-0-0`) and the
// BEM children (`cdr-banner__*`) share that prefix.
const designPanel = (type: BannerStatusType | 'default' | 'all' = 'default') => {
  const panel = designParameters('banner', {
    label: 'CdrBanner',
    selector: '[class*="cdr-banner_"]:not([class*="cdr-banner__"])',
    extraRows: bannerLayoutRows,
  });
  return { ...panel, rows: panel.rows.filter(bannerRowFilter(type)) };
};

const meta: Meta<typeof CdrBanner> = {
  title: 'Components/Banner',
  component: CdrBanner,
  tags: ['autodocs'],
  args: {
    type: 'default',
  },
  parameters: {
    design: designPanel(),
  },
  argTypes: {
    type: {
      control: 'select',
      options: statusTypeOptions,
      description: 'Sets the banner type',
      table: {
        type: { summary: statusTypeOptions.join(' | ') },
        defaultValue: { summary: 'default' },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CdrBanner>;

export const Default: Story = {
  args: {
    type: 'default',
  },
  render: (args) => ({
    components: {
      CdrBanner,
      IconQuestionFill,
      IconInformationFill,
      IconInformationStroke,
      IconWarningFill,
      IconCheckFill,
      IconErrorFill,
    },
    setup() {
      return { args };
    },
    template: '<CdrBanner v-bind="args">This is a default banner message.</CdrBanner>',
  }),
};

export const Info: Story = {
  args: {
    type: 'info',
  },
  parameters: {
    design: designPanel('info'),
  },
  render: (args) => ({
    components: {
      CdrBanner,
      IconQuestionFill,
      IconInformationFill,
      IconInformationStroke,
      IconWarningFill,
      IconCheckFill,
      IconErrorFill,
    },
    setup() {
      return { args };
    },
    template: '<CdrBanner v-bind="args">Free shipping on orders over $50.</CdrBanner>',
  }),
};

export const Warning: Story = {
  args: {
    type: 'warning',
  },
  parameters: {
    design: designPanel('warning'),
  },
  render: (args) => ({
    components: {
      CdrBanner,
      IconQuestionFill,
      IconInformationFill,
      IconInformationStroke,
      IconWarningFill,
      IconCheckFill,
      IconErrorFill,
    },
    setup() {
      return { args };
    },
    template: '<CdrBanner v-bind="args">Limited stock available. Order soon!</CdrBanner>',
  }),
};

export const Success: Story = {
  args: {
    type: 'success',
  },
  parameters: {
    design: designPanel('success'),
  },
  render: (args) => ({
    components: {
      CdrBanner,
      IconQuestionFill,
      IconInformationFill,
      IconInformationStroke,
      IconWarningFill,
      IconCheckFill,
      IconErrorFill,
    },
    setup() {
      return { args };
    },
    template: '<CdrBanner v-bind="args">Your order has been placed successfully!</CdrBanner>',
  }),
};

export const Error: Story = {
  args: {
    type: 'error',
  },
  parameters: {
    design: designPanel('error'),
  },
  render: (args) => ({
    components: {
      CdrBanner,
      IconQuestionFill,
      IconInformationFill,
      IconInformationStroke,
      IconWarningFill,
      IconCheckFill,
      IconErrorFill,
    },
    setup() {
      return { args };
    },
    template: '<CdrBanner v-bind="args">There was an error processing your request.</CdrBanner>',
  }),
};

export const AllTypes: Story = {
  parameters: {
    design: designPanel('all'),
  },
  render: () => ({
    components: {
      CdrBanner,
      IconQuestionFill,
      IconInformationFill,
      IconInformationStroke,
      IconWarningFill,
      IconCheckFill,
      IconErrorFill,
    },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <CdrBanner type="default">
          <template #icon-left><IconQuestionFill /></template>
          Default banner message
        </CdrBanner>
        <CdrBanner type="info">
          <template #icon-left><IconInformationFill /></template>
          Informational banner message
        </CdrBanner>
        <CdrBanner type="warning">
          <template #icon-left><IconWarningFill /></template>
          Warning banner message
        </CdrBanner>
        <CdrBanner type="success">
          <template #icon-left><IconCheckFill /></template>
          Success banner message
        </CdrBanner>
        <CdrBanner type="error">
          <template #icon-left><IconErrorFill /></template>
          Error banner message
        </CdrBanner>
      </div>
    `,
  }),
};

export const FigmaExamples: Story = {
  render: () => ({
    components: {
      CdrBanner,
      CdrButton,
      CdrLink,
      IconInformationStroke,
      IconXLg,
    },
    setup() {
      const statuses = [
        { type: 'default', icon: IconQuestionFill },
        { type: 'info', icon: IconInformationFill },
        { type: 'warning', icon: IconWarningFill },
        { type: 'error', icon: IconErrorFill },
        { type: 'success', icon: IconCheckFill },
      ];
      const examples = [
        { info: true, dismiss: false, body: false },
        { info: true, dismiss: true, body: false },
        { info: false, dismiss: false, body: false },
        { info: false, dismiss: true, body: false },
        { info: false, dismiss: false, body: true },
        { info: false, dismiss: true, body: true },
      ];
      const dismissed = ref<Record<string, boolean>>({});
      return { statuses, examples, dismissed };
    },
    template: `
      <div id="banner-examples" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 30rem), 1fr)); gap: 3.2rem; max-width: 120rem;">
        <section v-for="status in statuses" :key="status.type" :aria-label="status.type + ' banners'">
          <h2 style="font-size: 1.6rem; margin: 0 0 1.6rem;">{{ status.type }}</h2>
          <div style="display: grid; gap: 1.6rem;">
            <template v-for="(example, index) in examples" :key="index">
              <CdrBanner v-if="!dismissed[status.type + index]" :type="status.type">
                <template #icon-left><component :is="status.icon" /></template>
                <span><strong style="font-weight: 500;">Praesent dapibus, neque id cursus faucibus:</strong> tortor neque egestas augue, eu vulputate magna eros eu erat.</span>
                <template v-if="example.dismiss" #icon-right>
                  <CdrButton :icon-only="true" :aria-label="'Dismiss ' + status.type + ' banner ' + (index + 1)" @click="dismissed[status.type + index] = true">
                    <template #icon><IconXLg /></template>
                  </CdrButton>
                </template>
                <template v-if="example.body" #message-body>
                  <div :id="'banner-details-' + status.type + index">
                    Praesent dapibus, neque id cursus faucibus, tortor neque egestas augue, eu vulputate magna eros eu erat.
                    Aliquam <CdrLink href="#banner-examples">erat volutpat</CdrLink>.
                    Nam dui mi, tincidunt quis, accumsan porttitor.
                  </div>
                </template>
                <template v-if="example.info" #info-action>
                  <CdrLink :href="'#banner-details-' + status.type + '4'" :aria-label="'More information about ' + status.type + ' banner ' + (index + 1)">
                    <IconInformationStroke />
                  </CdrLink>
                </template>
              </CdrBanner>
            </template>
          </div>
        </section>
      </div>
    `,
  }),
};

export const WithMessageBody: Story = {
  args: {
    type: 'info',
  },
  render: (args) => ({
    components: {
      CdrBanner,
      IconQuestionFill,
      IconInformationFill,
      IconInformationStroke,
      IconWarningFill,
      IconCheckFill,
      IconErrorFill,
    },
    setup() {
      return { args };
    },
    template: `
      <CdrBanner v-bind="args">
        Important Update
        <template #message-body>
          We've updated our privacy policy. Please review the changes to understand how we handle your data.
        </template>
      </CdrBanner>
    `,
  }),
};

export const WithIconLeft: Story = {
  render: () => ({
    components: {
      CdrBanner,
      IconQuestionFill,
      IconInformationFill,
      IconInformationStroke,
      IconWarningFill,
      IconCheckFill,
      IconErrorFill,
    },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <div>
          <p style="font-size: 12px; color: #666; margin-bottom: 8px;">Default banner with icon</p>
          <CdrBanner type="default">
            <template #icon-left>
              <IconQuestionFill />
            </template>
            We use cookies to improve your experience
          </CdrBanner>
        </div>

        <div>
          <p style="font-size: 12px; color: #666; margin-bottom: 8px;">Info banner with icon</p>
          <CdrBanner type="info">
            <template #icon-left>
              <IconInformationFill />
            </template>
            Free shipping on orders over $50
          </CdrBanner>
        </div>

        <div>
          <p style="font-size: 12px; color: #666; margin-bottom: 8px;">Warning banner with icon</p>
          <CdrBanner type="warning">
            <template #icon-left>
              <IconWarningFill />
            </template>
            Limited stock available. Order soon!
          </CdrBanner>
        </div>

        <div>
          <p style="font-size: 12px; color: #666; margin-bottom: 8px;">Success banner with icon</p>
          <CdrBanner type="success">
            <template #icon-left>
              <IconCheckFill />
            </template>
            Your order has been placed successfully!
          </CdrBanner>
        </div>

        <div>
          <p style="font-size: 12px; color: #666; margin-bottom: 8px;">Error banner with icon</p>
          <CdrBanner type="error">
            <template #icon-left>
              <IconErrorFill />
            </template>
            There was an error processing your request.
          </CdrBanner>
        </div>
      </div>
    `,
  }),
};

export const WithIconRight: Story = {
  render: () => ({
    components: { CdrBanner, CdrButton, IconCheckFill },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <div>
          <p style="font-size: 12px; color: #666; margin-bottom: 8px;">Banner with close button</p>
          <CdrBanner type="success">
            <template #icon-left>
              <IconCheckFill />
            </template>
            This is a banner with a close button
            <template #icon-right>
              <CdrButton
                :icon-only="true"
                aria-label="Close banner"
              >
                <template #icon>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                  </svg>
                </template>
              </CdrButton>
            </template>
            <template #message-body>
              Your parent template should handle the close action.
            </template>
          </CdrBanner>
        </div>
      </div>
    `,
  }),
};

export const WithInfoAction: Story = {
  render: () => ({
    components: {
      CdrBanner,
      IconQuestionFill,
      IconInformationFill,
      IconInformationStroke,
      IconWarningFill,
      IconCheckFill,
      IconErrorFill,
    },
    template: `
      <CdrBanner type="info">
        <template #icon-left>
          <IconInformationFill />
        </template>
        Banner with info-action slot
        <template #info-action>
          <button 
            aria-label="More information"
            style="background: none; border: none; cursor: pointer; padding: 4px;"
          >
            <IconInformationStroke />
          </button>
        </template>
      </CdrBanner>
    `,
  }),
};

export const MultipleSlots: Story = {
  render: () => ({
    components: {
      CdrBanner,
      IconQuestionFill,
      IconInformationFill,
      IconInformationStroke,
      IconWarningFill,
      IconCheckFill,
      IconErrorFill,
    },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <div>
          <p style="font-size: 12px; color: #666; margin-bottom: 8px;">Banner with icon-left and message-body</p>
          <CdrBanner type="warning">
            <template #icon-left>
              <IconWarningFill />
            </template>
            Banner with a message body
            <template #message-body>
              This is some extra information about the message. It provides additional context 
              and details to help users understand the situation better.
            </template>
          </CdrBanner>
        </div>

        <div>
          <p style="font-size: 12px; color: #666; margin-bottom: 8px;">Banner with all slots</p>
          <CdrBanner type="info">
            <template #icon-left>
              <IconInformationFill />
            </template>
            Complete banner with all available slots
            <template #icon-right>
              <button 
                aria-label="Close"
                style="background: none; border: none; cursor: pointer; padding: 4px;"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                </svg>
              </button>
            </template>
            <template #message-body>
              This banner demonstrates all available slots working together. 
              It has an icon on the left, a close button on the right, and this 
              additional message body for extended content.
            </template>
            <template #info-action>
              <button 
                aria-label="More information"
                style="background: none; border: none; cursor: pointer; padding: 4px;"
              >
                <IconInformationStroke />
              </button>
            </template>
          </CdrBanner>
        </div>
      </div>
    `,
  }),
};

export const UseCases: Story = {
  render: () => ({
    components: {
      CdrBanner,
      IconQuestionFill,
      IconInformationFill,
      IconInformationStroke,
      IconWarningFill,
      IconCheckFill,
      IconErrorFill,
    },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <div>
          <h3 style="margin-bottom: 8px;">Promotional Message</h3>
          <CdrBanner type="info">
            <template #icon-left>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                <path d="M21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h18v14zM11 12H9V7h2v5zm4-3h-2v3h2V9z"/>
              </svg>
            </template>
            Get 20% off your first order with code WELCOME20
          </CdrBanner>
        </div>

        <div>
          <h3 style="margin-bottom: 8px;">System Maintenance Notice</h3>
          <CdrBanner type="warning">
            <template #icon-left>
              <IconWarningFill />
            </template>
            Scheduled maintenance on Sunday, 2am-4am EST
            <template #message-body>
              Our website will be unavailable during this time. We apologize for any inconvenience.
            </template>
          </CdrBanner>
        </div>

        <div>
          <h3 style="margin-bottom: 8px;">Order Confirmation</h3>
          <CdrBanner type="success">
            <template #icon-left>
              <IconCheckFill />
            </template>
            Your order #12345 has been confirmed!
            <template #message-body>
              You will receive a shipping confirmation email when your items are on the way.
            </template>
          </CdrBanner>
        </div>

        <div>
          <h3 style="margin-bottom: 8px;">Payment Failed</h3>
          <CdrBanner type="error">
            <template #icon-left>
              <IconErrorFill />
            </template>
            Unable to process payment
            <template #message-body>
              Please check your payment information and try again, or contact customer support.
            </template>
          </CdrBanner>
        </div>

        <div>
          <h3 style="margin-bottom: 8px;">Cookie Consent</h3>
          <CdrBanner type="default">
            We use cookies to improve your experience on our site
            <template #message-body>
              By continuing to browse, you agree to our use of cookies. 
              Learn more in our Privacy Policy.
            </template>
          </CdrBanner>
        </div>
      </div>
    `,
  }),
};
