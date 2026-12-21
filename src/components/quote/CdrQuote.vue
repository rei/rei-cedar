<script setup lang="ts">
import { useCssModule, computed } from 'vue';
import mapClasses from '../../utils/mapClasses';
import type { CdrQuoteProps } from './types';

/** Short excerpt used to emphasize content or break up a large body of text */
defineOptions({
  name: 'CdrQuote',
});

const props = withDefaults(defineProps<CdrQuoteProps>(), {
  tag: 'blockquote',
  modifier: '',
});

defineSlots<{
  'default'(props: Record<string, never>): any;
}>();

const style = useCssModule();
const baseClass = 'cdr-quote';
const summaryClass = 'cdr-quote__summary';
const citationClass = 'cdr-quote__citation';
const modifierClass = computed(() => (props.modifier ? `${baseClass}--${props.modifier}` : ''));
</script>

<template>
  <component
    :is="tag"
    :class="mapClasses(style, baseClass, modifierClass)"
  >
    <component
      :is="tag === 'q' ? 'span' : 'p'"
      :class="style[summaryClass]"
      v-if="summary"
    >
      {{ summary }}
    </component>
    <slot />
    <cite
      v-if="citation"
      :class="style[citationClass]"
    >
      {{ citation }}
    </cite>
  </component>
</template>

<style lang="scss" module src="./styles/CdrQuote.module.scss" />
