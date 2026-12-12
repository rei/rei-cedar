<template>
  <div class="resize-strategy-example">
    <label
      class="resize-strategy-example__label"
      for="resize-strategy-width"
    >
      Container width: {{ containerWidth }}px
      <input
        id="resize-strategy-width"
        v-model.number="containerWidth"
        class="resize-strategy-example__range"
        type="range"
        min="320"
        max="1400"
        step="10"
      />
    </label>
    <p class="resize-strategy-example__readout">
      <code>resizeStrategy</code>
      last returned
      <code>framesToShow: {{ framesToShow }}</code>
    </p>
    <div
      class="resize-strategy-example__container"
      :style="{ width: `${containerWidth}px`, maxWidth: '100%' }"
    >
      <CdrFilmstrip
        :model="model"
        :adapter="adapter"
        @resize="onResize"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import CdrFilmstrip from '../../CdrFilmstrip.vue';
import type { CdrFilmstripResizePayload } from '../../interfaces';
import { adapter, type ResizeStrategyModel } from './adapter';

const containerWidth = ref(1000);
const framesToShow = ref(3);

const model: ResizeStrategyModel = {
  items: [
    { id: '1', title: 'Trail running', cta: 'Shop trail', href: '/c/trail-running' },
    { id: '2', title: 'Hiking boots', cta: 'Shop boots', href: '/c/hiking-boots' },
    { id: '3', title: 'Camp kitchen', cta: 'Shop camp', href: '/c/camp-kitchen' },
    { id: '4', title: 'Climbing gear', cta: 'Shop climb', href: '/c/climbing' },
    { id: '5', title: 'Cycling', cta: 'Shop bike', href: '/c/cycling' },
    { id: '6', title: 'Winter sports', cta: 'Shop snow', href: '/c/winter-sports' },
  ],
};

// The resize event exposes the mutable layout refs after every policy run.
// Reading (or overriding) them here is the documented escape hatch.
const onResize = (payload: unknown): void => {
  if (payload && typeof payload === 'object' && 'framesToShow' in payload) {
    const { framesToShow: currentCount } = payload as CdrFilmstripResizePayload;
    framesToShow.value = currentCount.value;
  }
};
</script>

<style lang="scss" scoped>
@use '@rei/cdr-tokens/scss' as *;

.resize-strategy-example {
  display: flex;
  flex-direction: column;
  gap: $cdr-space-half-x;

  &__label {
    @include cdr-text-utility-sans-200;

    color: $cdr-color-text-primary;
  }

  &__range {
    display: block;
    width: 100%;
    // 360px slider width; demo control geometry.
    max-width: 36rem;
    margin-top: $cdr-space-half-x;
  }

  &__readout {
    @include cdr-text-body-300;

    margin: 0;
    color: $cdr-color-text-primary;
  }
}
</style>
