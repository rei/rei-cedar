import type { Meta, StoryObj } from '@storybook/vue3';
import CdrInput from './CdrInput.vue';
import CdrButton from '../button/CdrButton.vue';
import CdrLink from '../link/CdrLink.vue';
import IconMail from '../icon/comps/mail.vue';
import IconXLg from '../icon/comps/x-lg.vue';
import IconSearch from '../icon/comps/search.vue';
import IconEyeShow from '../icon/comps/eye-show.vue';
import IconEyeHide from '../icon/comps/eye-hide.vue';
import IconLockLockedStroke from '../icon/comps/lock-locked-stroke.vue';
import IconLockUnlockedStroke from '../icon/comps/lock-unlocked-stroke.vue';
import IconInformationStroke from '../icon/comps/information-stroke.vue';
import { ref } from 'vue';
import { designParameters } from '../../../.storybook/docs/designParameters';
import { inputLayoutRows } from './CdrInput.design';
import {
  errorStateOptions,
  inputTypeOptions,
  largeSizeOptions,
  primarySecondaryOptions,
} from '../../types/componentOptions';

const meta: Meta<typeof CdrInput> = {
  title: 'Components/Input',
  component: CdrInput,
  tags: ['autodocs'],
  parameters: {
    design: designParameters('input', {
      label: 'CdrInput',
      // CSS-module classes are hashed (`cdr-input_0-0-0`); match the stable prefix
      // so the override lands on the input element itself.
      selector: '[class^="cdr-input_"], [class*=" cdr-input_"]',
      extraRows: inputLayoutRows,
    }),
  },
  args: {
    type: 'text',
    label: 'Input Label',
    hideLabel: false,
    background: 'primary',
    disabled: false,
    required: false,
    error: false,
    rows: 1,
  },
  argTypes: {
    type: {
      control: 'select',
      options: inputTypeOptions,
      description: 'Type attribute for the input',
      table: {
        type: { summary: inputTypeOptions.join(' | ') },
        defaultValue: { summary: 'text' },
      },
    },
    background: {
      control: 'select',
      options: primarySecondaryOptions,
      description: 'Sets the background color the input is rendered on',
      table: {
        type: { summary: primarySecondaryOptions.join(' | ') },
        defaultValue: { summary: 'primary' },
      },
    },
    error: {
      control: 'radio',
      options: errorStateOptions,
      description: 'Sets the input to an error state, displays the error slot if one is present',
      table: {
        type: { summary: 'boolean | string' },
        defaultValue: { summary: 'false' },
      },
    },
    size: {
      control: 'select',
      options: largeSizeOptions,
      description: 'Sets the input field size',
      table: {
        type: { summary: 'large' },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CdrInput>;

export const Default: Story = {
  args: {
    label: 'Email Address',
    type: 'email',
  },
  render: (args) => ({
    components: { CdrInput },
    setup() {
      return { args };
    },
    template: '<CdrInput v-bind="args" />',
  }),
};

export const WithPlaceholder: Story = {
  args: {
    label: 'Search',
    type: 'search',
  },
  render: (args) => ({
    components: { CdrInput },
    setup() {
      return { args };
    },
    template: '<CdrInput v-bind="args" placeholder="Search for products..." />',
  }),
};

export const Required: Story = {
  args: {
    label: 'Full Name',
    required: true,
  },
  render: (args) => ({
    components: { CdrInput },
    setup() {
      return { args };
    },
    template: '<CdrInput v-bind="args" />',
  }),
};

export const WithError: Story = {
  args: {
    label: 'Email Address',
    type: 'email',
    error: true,
  },
  render: (args) => ({
    components: { CdrInput },
    setup() {
      return { args };
    },
    template: `
      <CdrInput v-bind="args">
        <template #error>Please enter a valid email address</template>
      </CdrInput>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    disabled: true,
  },
  render: (args) => ({
    components: { CdrInput },
    setup() {
      return { args };
    },
    template: '<CdrInput v-bind="args" value="Cannot edit this" />',
  }),
};

export const HiddenLabel: Story = {
  args: {
    label: 'Search',
    hideLabel: true,
    type: 'search',
  },
  render: (args) => ({
    components: { CdrInput },
    setup() {
      return { args };
    },
    template: '<CdrInput v-bind="args" placeholder="Search..." />',
  }),
};

export const LargeSize: Story = {
  args: {
    label: 'Large Input',
    size: 'large',
  },
  render: (args) => ({
    components: { CdrInput },
    setup() {
      return { args };
    },
    template: '<CdrInput v-bind="args" />',
  }),
};

export const Textarea: Story = {
  args: {
    label: 'Comments',
    rows: 4,
  },
  render: (args) => ({
    components: { CdrInput },
    setup() {
      return { args };
    },
    template: '<CdrInput v-bind="args" placeholder="Enter your comments here..." />',
  }),
};

export const Password: Story = {
  args: {
    label: 'Password',
    type: 'password',
    required: true,
  },
  render: (args) => ({
    components: { CdrInput },
    setup() {
      return { args };
    },
    template: '<CdrInput v-bind="args" />',
  }),
};

export const InputTypes: Story = {
  render: () => ({
    components: { CdrInput },
    template: `
      <div class="story-spacing story-spacing--vertical" style="max-width: 400px;">
        <CdrInput label="Text" type="text" />
        <CdrInput label="Email" type="email" />
        <CdrInput label="Password" type="password" />
        <CdrInput label="Number" type="number" />
        <CdrInput label="Search" type="search" />
        <CdrInput label="Tel" type="tel" />
        <CdrInput label="URL" type="url" />
        <CdrInput label="Date" type="date" />
      </div>
    `,
  }),
};

export const SecondaryBackground: Story = {
  args: {
    label: 'Secondary Background',
    background: 'secondary',
  },
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: (args) => ({
    components: { CdrInput },
    setup() {
      return { args };
    },
    template: `
      <div style="background: #f7f5f0; padding: 24px; border-radius: 4px;">
        <CdrInput v-bind="args" />
      </div>
    `,
  }),
};

const clearButton = `
  <CdrButton :icon-only="true" class="cdr-input__button" aria-label="Clear field">
    <IconXLg />
  </CdrButton>
`;

const infoAction = `
  <template #info-action>
    <CdrLink tag="button" type="button" aria-label="More information">
      <IconInformationStroke inherit-color />
    </CdrLink>
  </template>
`;

/**
 * Placeholder and typed value across the four states in the Figma input frames. Active
 * is the field in focus (the first field of the Active column is focused when the story
 * opens). Disabled and Error use the same helper layout so the label, helper and message
 * colors can be compared with the field.
 */
export const States: Story = {
  args: { background: 'primary' },
  parameters: { controls: { include: ['background'] } },
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLInputElement>('[data-state="active"] input')?.focus();
  },
  render: (args) => ({
    components: { CdrInput },
    setup() {
      return { args };
    },
    template: `
      <div
        :style="{
          background: args.background === 'secondary' ? '#f7f5f0' : 'transparent',
          padding: args.background === 'secondary' ? '24px' : '0',
          borderRadius: '4px',
          maxWidth: '1200px',
        }"
      >
        <div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 32px;">
          <template v-for="kind in ['placeholder', 'value']" :key="kind">
            <div v-for="state in ['rest', 'active', 'disabled', 'error']" :key="kind + state" :data-state="kind === 'value' ? undefined : state">
              <CdrInput
                :background="args.background"
                :label="(kind === 'placeholder' ? 'Placeholder, ' : 'Value, ') + state"
                :placeholder="kind === 'placeholder' ? 'Placeholder text' : undefined"
                :model-value="kind === 'value' ? 'User Input' : ''"
                :disabled="state === 'disabled'"
                :error="state === 'error'"
                optional
              >
                <template #helper-text-bottom>Helper text below.</template>
                <template #error>Error message.</template>
              </CdrInput>
            </div>
          </template>
        </div>
      </div>
    `,
  }),
};

/** The same state matrix on the secondary background. */
export const StatesOnSecondary: Story = {
  ...States,
  args: { background: 'secondary' },
};

/**
 * Icons inside the field: one on the left, one or two controls on the right, or both
 * sides. Right-side controls are buttons with the `cdr-input__button` class, which
 * draws the divider between two of them.
 */
export const WithIcons: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    components: { CdrInput, CdrButton, IconMail, IconXLg, IconLockLockedStroke },
    setup() {
      const values = ref(['hello@rei.com', 'hello@rei.com', 'hello@rei.com', 'hello@rei.com']);
      return { values };
    },
    template: `
      <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 32px; max-width: 900px;">
        <CdrInput v-model="values[0]" label="Icon left" optional>
          <template #pre-icon><IconMail inherit-color /></template>
        </CdrInput>
        <CdrInput v-model="values[1]" label="Icon right" optional>
          <template #post-icon>
            ${clearButton}
          </template>
        </CdrInput>
        <CdrInput v-model="values[2]" label="Two icons right" optional>
          <template #post-icon>
            <CdrButton :icon-only="true" class="cdr-input__button" aria-label="Locked">
              <IconLockLockedStroke />
            </CdrButton>
            ${clearButton}
          </template>
        </CdrInput>
        <CdrInput v-model="values[3]" label="Icon left and right" optional>
          <template #pre-icon><IconMail inherit-color /></template>
          <template #post-icon>
            ${clearButton}
          </template>
        </CdrInput>
      </div>
    `,
  }),
};

/**
 * Helper text above and below the field, an information icon action to the right of it,
 * and a helper link beside the label.
 */
export const HelpersAndActions: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    components: { CdrInput, CdrLink, IconInformationStroke },
    template: `
      <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 32px; max-width: 900px;">
        <CdrInput label="Helper text above" optional model-value="User Input">
          <template #helper-text-top>Helper text above.</template>
        </CdrInput>
        <CdrInput label="Helper text below" optional model-value="User Input">
          <template #helper-text-bottom>Helper text below.</template>
        </CdrInput>
        <CdrInput label="Information icon" optional model-value="User Input">
          ${infoAction}
        </CdrInput>
        <CdrInput label="Information icon and helper text below" optional model-value="User Input">
          ${infoAction}
          <template #helper-text-bottom>Helper text below.</template>
        </CdrInput>
        <CdrInput label="Helper link" optional model-value="User Input">
          <template #info><CdrLink modifier="standalone" href="#">Helper action</CdrLink></template>
        </CdrInput>
        <CdrInput label="Helper link and helper text below" optional model-value="User Input">
          <template #info><CdrLink modifier="standalone" href="#">Helper action</CdrLink></template>
          <template #helper-text-bottom>Helper text below.</template>
        </CdrInput>
      </div>
    `,
  }),
};

/**
 * The large field with every control the Figma frames combine: a helper link beside the
 * label, a lock toggle and a clear button inside the field, and helper text below. The lock
 * toggles whether the value is hidden. Use the controls to change the size, background and
 * state.
 */
export const ComplexWithControls: Story = {
  args: {
    label: 'Field label',
    size: 'large',
    optional: true,
  },
  render: (args) => ({
    components: {
      CdrInput,
      CdrButton,
      CdrLink,
      IconXLg,
      IconLockLockedStroke,
      IconLockUnlockedStroke,
    },
    setup() {
      const value = ref('User Input');
      const hidden = ref(false);
      const clear = () => {
        value.value = '';
      };
      return { args, value, hidden, clear };
    },
    template: `
      <div style="max-width: 460px;">
        <CdrInput v-bind="args" v-model="value" :type="hidden ? 'password' : 'text'">
          <template #info><CdrLink modifier="standalone" href="#">Helper action</CdrLink></template>
          <template #post-icon>
            <CdrButton
              :icon-only="true"
              class="cdr-input__button"
              :aria-label="hidden ? 'Show value' : 'Hide value'"
              :aria-pressed="hidden"
              @click="hidden = !hidden"
            >
              <IconLockLockedStroke v-if="hidden" />
              <IconLockUnlockedStroke v-else />
            </CdrButton>
            <CdrButton :icon-only="true" class="cdr-input__button" aria-label="Clear field" @click="clear">
              <IconXLg />
            </CdrButton>
          </template>
          <template #helper-text-bottom>Helper text below.</template>
          <template #error>Error message.</template>
        </CdrInput>
      </div>
    `,
  }),
};

/**
 * A single icon on the far left, before the text: the field keeps its text clear of the
 * icon. Use it to name the kind of value the field takes, such as a search or an email.
 */
export const WithLeftIcon: Story = {
  args: { label: 'Search', type: 'search', background: 'primary' },
  render: (args) => ({
    components: { CdrInput, IconSearch },
    setup() {
      return { args };
    },
    template: `
      <div style="max-width: 460px;">
        <CdrInput v-bind="args" placeholder="Search for products">
          <template #pre-icon><IconSearch inherit-color /></template>
        </CdrInput>
      </div>
    `,
  }),
};

/**
 * Every icon position against every text state in the Figma frames: no icon, one icon on
 * the left, one or two controls on the right, and both sides, each empty, with a
 * placeholder and with a typed value. Use the controls to change the size and background.
 */
export const IconPositions: Story = {
  args: { size: undefined, background: 'primary' },
  parameters: { controls: { include: ['size', 'background'] } },
  render: (args) => ({
    components: { CdrInput, CdrButton, IconMail, IconXLg, IconLockLockedStroke },
    setup() {
      const positions = [
        { name: 'No icon', left: false, right: 0 },
        { name: 'Icon left', left: true, right: 0 },
        { name: 'Icon right', left: false, right: 1 },
        { name: 'Two icons right', left: false, right: 2 },
        { name: 'Icon left and right', left: true, right: 1 },
      ];
      const texts = [
        { name: 'empty', placeholder: undefined, value: '' },
        { name: 'placeholder', placeholder: 'Placeholder text', value: '' },
        { name: 'value', placeholder: undefined, value: 'User Input' },
      ];
      return { args, positions, texts };
    },
    template: `
      <div
        :style="{
          background: args.background === 'secondary' ? '#f7f5f0' : 'transparent',
          padding: args.background === 'secondary' ? '24px' : '0',
          borderRadius: '4px',
          maxWidth: '1100px',
        }"
      >
        <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px 32px;">
          <template v-for="position in positions" :key="position.name">
            <CdrInput
              v-for="text in texts"
              :key="position.name + text.name"
              v-bind="{ size: args.size, background: args.background }"
              :label="position.name + ', ' + text.name"
              :placeholder="text.placeholder"
              :model-value="text.value"
              optional
            >
              <template v-if="position.left" #pre-icon><IconMail inherit-color /></template>
              <template v-if="position.right" #post-icon>
                <CdrButton
                  v-if="position.right === 2"
                  :icon-only="true"
                  class="cdr-input__button"
                  aria-label="Locked"
                >
                  <IconLockLockedStroke />
                </CdrButton>
                <CdrButton :icon-only="true" class="cdr-input__button" aria-label="Clear field">
                  <IconXLg />
                </CdrButton>
              </template>
            </CdrInput>
          </template>
        </div>
      </div>
    `,
  }),
};

/**
 * Icon positions inside a field in every state: rest, active, disabled and error, for each
 * of the two-sided combinations. The first Active field takes focus when the story opens.
 */
export const IconsAcrossStates: Story = {
  parameters: { controls: { disable: true } },
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLInputElement>('[data-state="active"] input')?.focus();
  },
  render: () => ({
    components: { CdrInput, CdrButton, IconMail, IconXLg, IconLockLockedStroke },
    template: `
      <div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 24px; max-width: 1200px;">
        <template v-for="(position, p) in ['left', 'right', 'both']" :key="position">
          <div v-for="state in ['rest', 'active', 'disabled', 'error']" :key="position + state" :data-state="p === 0 ? state : undefined">
            <CdrInput
              :label="'Icon ' + position + ', ' + state"
              model-value="User Input"
              :disabled="state === 'disabled'"
              :error="state === 'error'"
              optional
            >
              <template v-if="position !== 'right'" #pre-icon><IconMail inherit-color /></template>
              <template v-if="position !== 'left'" #post-icon>
                <CdrButton :icon-only="true" class="cdr-input__button" aria-label="Locked">
                  <IconLockLockedStroke />
                </CdrButton>
                <CdrButton :icon-only="true" class="cdr-input__button" aria-label="Clear field">
                  <IconXLg />
                </CdrButton>
              </template>
              <template #error>Error message.</template>
            </CdrInput>
          </div>
        </template>
      </div>
    `,
  }),
};

/**
 * A realistic sign-in form: a required email with a left icon, and a required password with
 * a show and hide toggle, a helper link, helper text, and validation that runs on blur.
 */
export const SignInForm: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    components: { CdrInput, CdrButton, CdrLink, IconMail, IconEyeShow, IconEyeHide },
    setup() {
      const email = ref('');
      const password = ref('');
      const showPassword = ref(false);
      const touched = ref({ email: false, password: false });
      const emailError = () =>
        touched.value.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value);
      const passwordError = () => touched.value.password && password.value.length < 8;
      return { email, password, showPassword, touched, emailError, passwordError };
    },
    template: `
      <form style="display: grid; gap: 24px; max-width: 420px;" @submit.prevent>
        <CdrInput
          v-model="email"
          label="Email"
          type="email"
          required
          :error="emailError()"
          autocomplete="username"
          @blur="touched.email = true"
        >
          <template #pre-icon><IconMail inherit-color /></template>
          <template #helper-text-bottom>We will send your receipt here.</template>
          <template #error>Enter an email address like name@example.com.</template>
        </CdrInput>
        <CdrInput
          v-model="password"
          label="Password"
          :type="showPassword ? 'text' : 'password'"
          required
          :error="passwordError()"
          autocomplete="current-password"
          @blur="touched.password = true"
        >
          <template #info><CdrLink modifier="standalone" href="#">Forgot password?</CdrLink></template>
          <template #post-icon>
            <CdrButton
              :icon-only="true"
              class="cdr-input__button"
              :aria-label="showPassword ? 'Hide password' : 'Show password'"
              :aria-pressed="showPassword"
              @click="showPassword = !showPassword"
            >
              <IconEyeHide v-if="showPassword" />
              <IconEyeShow v-else />
            </CdrButton>
          </template>
          <template #helper-text-bottom>Use at least 8 characters.</template>
          <template #error>Your password needs at least 8 characters.</template>
        </CdrInput>
      </form>
    `,
  }),
};
