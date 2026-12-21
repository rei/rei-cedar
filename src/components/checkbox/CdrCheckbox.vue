<script setup lang="ts">
import { useCssModule, computed } from 'vue';
import type { Directive } from 'vue';
import CdrLabelWrapper from '../labelWrapper/CdrLabelWrapper.vue';
import sizeProps from '../../props/size';
import propValidator from '../../utils/propValidator';

/** Allows selecting one or more items from a list */
defineOptions({
  name: 'CdrCheckbox',
  inheritAttrs: false,
  customOptions: {},
});

const props = defineProps({
  /**
   * Passes a CSS class to the label for custom styles
   */
  labelClass: String,
  /**
   * Passes a CSS class to the input for custom styles
   */
  inputClass: String,
  /**
   * Passes a CSS class to the slot wrapper for custom styles
   */
  contentClass: String,
  /**
   * Show checkbox in indeterminate state. (NOTE: this is a visual-only state and there is no logic for when to show it)
   */
  indeterminate: {
    type: [Boolean, String],
    default: false,
  },
  /** Disables the checkbox */
  disabled: Boolean,
  /**
   * The value when checked.
   */
  trueValue: {
    type: [String, Number, Boolean, Object, Array, Symbol, Function],
    default: true,
  },
  /**
   * The value when unchecked.
   */
  falseValue: {
    type: [String, Number, Boolean, Object, Array, Symbol, Function],
    default: false,
  },
  /**
   * The value when used in a checkbox group. Replaces `trueValue` and `falseValue`.
   */
  customValue: [String, Number, Boolean, Object, Array, Symbol, Function],
  /**
   * Sets the background color the input is rendered on
   * @values primary, secondary
   */
  background: {
    type: String as () => 'primary' | 'secondary' | undefined,
    default: 'primary',
  },
  /**
   * @demoSelectMultiple false
   * @values small, medium, large
   */
  size: sizeProps,
  /**
   * Use `hide-figure` to hide the checkbox, which leaves the text label as the clickable element.
   * Add appropriate custom styles to convey selected and unselected states.
   * @values hide-figure
   */
  modifier: {
    type: String,
    default: '',
    validator: (value: string) => propValidator(value, ['', 'hide-figure']),
  },
  /** Reduces the vertical padding of the row. Can be combined with any modifier. */
  compact: Boolean,
  /** @ignore */
  modelValue: {
    type: [String, Number, Boolean, Object, Array, Symbol, Function],
  },
});

defineSlots<{
  /** Readable text for the label element */
  'default'(props: Record<string, never>): any;
}>();
const emits = defineEmits({
  /**
   * Event emitted by v-model on the <input> element
   * @param modelValue
   */
  'update:modelValue': null,
});
/**
 * Custom directive to manage indeterminate state on checkbox input
 */
const syncIndeterminate = (el: HTMLElement, value: unknown) => {
  (el as HTMLInputElement).indeterminate = !!value;
  if (value) {
    el.setAttribute('indeterminate', String(value));
    return;
  }
  el.removeAttribute('indeterminate');
};

const vIndeterminate: Directive<HTMLElement> = {
  mounted: (el, binding) => syncIndeterminate(el, binding.value),
  updated: (el, binding) => syncIndeterminate(el, binding.value),
};

const style: Record<string, string> = useCssModule();
const baseClass: string = 'cdr-checkbox';

/** Computed two-way binding for checkbox value */
const checkboxModel = computed({
  get() {
    return props.modelValue;
  },
  set(newValue) {
    emits('update:modelValue', newValue);
  },
});
</script>

<template>
  <cdr-label-wrapper
    :class="style[baseClass]"
    :size="size"
    :modifier="modifier"
    :compact="compact"
    :label-class="labelClass"
    :content-class="contentClass"
    :background="background"
    :disabled="disabled"
  >
    <template #input>
      <input
        :class="[style['cdr-checkbox__input'], inputClass]"
        :disabled="disabled"
        type="checkbox"
        v-bind="$attrs"
        :true-value="customValue ? null : trueValue"
        :false-value="customValue ? null : falseValue"
        :value="customValue"
        v-indeterminate="indeterminate"
        v-model.lazy="checkboxModel"
      />
    </template>
    <template #svgs>
      <div :class="style['cdr-checkbox__svg-box']">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <path
            role="presentation"
            d="M9.673 18.669h.001L19.766 6.644a1 1 0 10-1.532-1.286l-9.3
            11.085-3.169-3.776a1 1 0 10-1.532 1.286l3.875 4.618a.999.999 0 001.565.099z"
          />
        </svg>
      </div>
    </template>
    <!-- @slot Readable text for the label element -->
    <slot />
  </cdr-label-wrapper>
</template>

<style lang="scss" module src="./styles/CdrCheckbox.module.scss" />
