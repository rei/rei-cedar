<template>
  <div class="custom-data-example">
    <div class="custom-data-example__copy">
      <p class="custom-data-example__eyebrow">How to hook up custom data</p>
      <p class="custom-data-example__body">
        Pass your app data as
        <code>model</code>
        and your translation function as
        <code>adapter</code>
        . The adapter maps each item to a frame with a stable
        <code>key</code>
        and the props your frame component expects. Cedar renders the frames; your data shape stays
        yours.
      </p>
    </div>

    <CdrFilmstrip
      class="custom-data-filmstrip"
      :model="customModel"
      :adapter="adapter"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import CdrFilmstrip from '../../CdrFilmstrip.vue';
import { adapter } from './adapter';
import type { CustomModel } from './types';

const props = withDefaults(
  defineProps<{
    /** Number of frames visible at the large breakpoint. */
    framesVisible?: number;
  }>(),
  {
    framesVisible: 3,
  },
);

// Replace this with your actual data. The adapter in `adapter.ts` is the only
// place that knows how to translate it into filmstrip frames.
const customModel = computed<CustomModel>(() => ({
  items: [
    {
      id: '1',
      title: 'Hiking Boots',
      description: 'Waterproof and comfortable for long trails',
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
      category: 'Footwear',
    },
    {
      id: '2',
      title: 'Backpack',
      description: '60L capacity with rain cover',
      imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',
      category: 'Gear',
    },
    {
      id: '3',
      title: 'Tent',
      description: '3-person, 4-season tent',
      imageUrl: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&h=300&fit=crop',
      category: 'Shelter',
    },
    {
      id: '4',
      title: 'Sleeping Bag',
      description: 'Rated for 0°F, synthetic fill',
      imageUrl: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=400&h=300&fit=crop',
      category: 'Sleeping',
    },
    {
      id: '5',
      title: 'Headlamp',
      description: '300 lumens, rechargeable',
      imageUrl: 'https://images.unsplash.com/photo-1578562266373-4a3d756b23e5?w=400&h=300&fit=crop',
      category: 'Lighting',
    },
  ],
  framesVisible: props.framesVisible,
}));
</script>

<style lang="scss" scoped>
@use '@rei/cdr-tokens/scss' as *;

.custom-data-example {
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

.custom-data-filmstrip {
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
