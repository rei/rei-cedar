<template>
  <CdrFilmstrip
    class="custom-data-filmstrip"
    :model="customModel"
    :adapter="adapter"
  />
</template>

<script setup lang="ts">
import CdrFilmstrip from '../../CdrFilmstrip.vue';
import { adapter } from './adapter';
import type { CustomModel } from './types';

// Replace this with your actual data. The adapter in `adapter.ts` is the only
// place that knows how to translate it into filmstrip frames.
const customModel: CustomModel = {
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
  framesVisible: 3,
};
</script>

<style lang="scss" scoped>
@use '@rei/cdr-tokens/scss' as *;

.custom-data-filmstrip {
  margin-left: -$cdr-space-one-x;
  margin-right: -$cdr-space-one-x;

  @include cdr-sm-mq-up {
    margin-left: auto;
    margin-right: auto;
  }
}
</style>
