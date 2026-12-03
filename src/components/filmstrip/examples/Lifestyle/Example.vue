<template>
  <div class="lifestyle-example">
    <p class="lifestyle-example__note">
      Emits
      <code>frame-click</code>
      ,
      <code>arrow-click</code>
      , and
      <code>aria-message</code>
      (when the consumer wires it). Open browser console to see handler logs.
    </p>
    <CdrFilmstrip
      class="lifestyle-filmstrip"
      :model="lifestyleModelData"
      :adapter="adapter"
      @frame-click="onFrameClick"
      @arrow-click="handleArrowClick"
      @aria-message="onAriaMessage"
      @scroll-navigate="emit('scroll-navigate', $event)"
      @resize="emit('resize', $event)"
    />
    <p
      v-if="announcement"
      class="lifestyle-example__announcement"
      aria-live="polite"
      aria-atomic="true"
    >
      {{ announcement }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import CdrFilmstrip from '../../CdrFilmstrip.vue';
import lifestyleModel from './mock.json';
import type { Lifestyle } from '.';
import type { CdrFilmstripResponsiveFrames } from '../../interfaces';
import { onFrameClick, onArrowClick } from './handlers';
import LifestyleAdapter from './adapter';

const emit = defineEmits<{
  (e: 'arrow-click', payload: unknown): void;
  (e: 'aria-message', payload: unknown): void;
  (e: 'scroll-navigate', payload: unknown): void;
  (e: 'resize', payload: unknown): void;
}>();

const lifestyleModelData = lifestyleModel as Partial<Lifestyle>;
const props = defineProps<{ responsiveFrames?: CdrFilmstripResponsiveFrames }>();
const announcement = ref('');

const onAriaMessage = (message: unknown) => {
  if (typeof message === 'string') announcement.value = message;
  emit('aria-message', message);
};

const handleArrowClick = (payload: unknown) => {
  onArrowClick(payload);
  emit('arrow-click', payload);
};

const adapter = (model: Partial<Lifestyle>) => {
  const base = LifestyleAdapter(model);
  return {
    ...base,
    ...(props.responsiveFrames && { responsiveFrames: props.responsiveFrames }),
  };
};
</script>

<style lang="scss" scoped>
@use '@rei/cdr-tokens/scss' as *;

.lifestyle-example {
  display: grid;
  gap: $cdr-space-one-x;

  &__note {
    @include cdr-text-body-300;
    margin: 0;
    code {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.95em;
    }
  }

  &__announcement {
    @include cdr-display-sr-only;
  }
}

.lifestyle-filmstrip {
  width: 100%;
  min-width: 0;
  margin-left: -$cdr-space-one-x;
  margin-right: -$cdr-space-one-x;

  @include cdr-sm-mq-up {
    margin-left: auto;
    margin-right: auto;
  }
}
</style>
