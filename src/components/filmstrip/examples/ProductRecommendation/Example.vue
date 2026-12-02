<template>
  <div class="product-recommendation-example">
    <div class="product-recommendation-example__copy">
      <p class="product-recommendation-example__eyebrow">Product recommendation adapter</p>
      <p class="product-recommendation-example__body">
        This example passes recommendation data as
        <code>model</code>
        and a product-specific
        <code>adapter</code>
        . The adapter maps items to product frames and keeps placement metadata for analytics
        handlers. Use Controls to change the model inputs.
      </p>
    </div>

    <CdrFilmstrip
      class="product-recommendation-filmstrip"
      :model="ProductRecommendationModelData"
      :adapter="ProductRecommendationAdapter"
      @frame-click="onFrameClick"
      @arrow-click="handleArrowClick"
      @aria-message="handleAriaMessage"
      @scroll-navigate="handleScrollNavigate"
      @resize="emit('resize', $event)"
    />
    <p
      class="product-recommendation-filmstrip__announcement"
      aria-live="polite"
      aria-atomic="true"
    >
      {{ announcement }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import CdrFilmstrip from '../../CdrFilmstrip.vue';
import ProductRecommendationModel from './mock.json';
import { onFrameClick, onArrowClick, onScrollNavigate } from './handlers';
import ProductRecommendationAdapter from './adapter';
import type { ProductRecommendation } from '.';

const emit = defineEmits<{
  (e: 'arrow-click', payload: unknown): void;
  (e: 'aria-message', payload: unknown): void;
  (e: 'scroll-navigate', payload: unknown): void;
  (e: 'resize', payload: unknown): void;
}>();

const props = withDefaults(
  defineProps<{
    /** Number of recommendation items to show. */
    itemCount?: number;
    /** Placement name passed through model/analytics metadata. */
    placementName?: string;
    /** Strategy value passed through model/analytics metadata. */
    strategy?: string;
  }>(),
  {
    itemCount: 6,
    placementName: 'pdp-product-recs',
    strategy: 'recently-viewed',
  },
);

const ProductRecommendationModelData = computed<Partial<ProductRecommendation>>(() => {
  const base = ProductRecommendationModel as Partial<ProductRecommendation>;
  return {
    ...base,
    placementName: props.placementName,
    strategy: props.strategy,
    items: (base.items ?? []).slice(0, props.itemCount),
  };
});

const announcement = ref('');

/** Connects engine status messages to the example's polite live region. */
const handleAriaMessage = (message: unknown) => {
  if (typeof message === 'string') {
    announcement.value = message;
  }
  emit('aria-message', message);
};

const handleArrowClick = (payload: unknown) => {
  onArrowClick(payload);
  emit('arrow-click', payload);
};

const handleScrollNavigate = (payload: unknown) => {
  onScrollNavigate(payload);
  emit('scroll-navigate', payload);
};
</script>

<style lang="scss" scoped>
@use '@rei/cdr-tokens/scss' as *;

.product-recommendation-example {
  display: grid;
  gap: $cdr-space-one-x;

  &__copy {
    max-width: 70ch;
  }

  &__eyebrow {
    @include cdr-text-utility-sans-strong-200;
    margin: 0 0 $cdr-space-quarter-x;
  }

  &__body {
    @include cdr-text-body-300;
    margin: 0;

    code {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.95em;
    }
  }
}

.product-recommendation-filmstrip {
  width: 100%;
  min-width: 0;
  margin-left: -$cdr-space-one-x;
  margin-right: -$cdr-space-one-x;

  @include cdr-sm-mq-up {
    margin-left: auto;
    margin-right: auto;
  }

  &__announcement {
    @include cdr-display-sr-only;
  }
}
</style>
