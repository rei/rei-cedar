<template>
  <CdrFilmstrip
    :model="model"
    :adapter="adapter"
    @arrow-click="emit('arrow-click', $event)"
    @scroll-navigate="emit('scroll-navigate', $event)"
    @resize="emit('resize', $event)"
    @aria-message="emit('aria-message', $event)"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import CdrFilmstrip from '../../CdrFilmstrip.vue';
import { focusAdapter, noArrowsAdapter, type StatesModel } from './adapters';

const props = withDefaults(defineProps<{ variant?: 'focus' | 'no-arrows' }>(), {
  variant: 'focus',
});

const emit = defineEmits<{
  (e: 'arrow-click', payload: unknown): void;
  (e: 'scroll-navigate', payload: unknown): void;
  (e: 'resize', payload: unknown): void;
  (e: 'aria-message', payload: unknown): void;
}>();

const model: StatesModel = {
  items: [
    { id: '1', title: 'Trail running', cta: 'Shop trail', href: '/c/trail-running' },
    { id: '2', title: 'Hiking boots', cta: 'Shop boots', href: '/c/hiking-boots' },
    { id: '3', title: 'Camp kitchen', cta: 'Shop camp', href: '/c/camp-kitchen' },
    { id: '4', title: 'Climbing gear', cta: 'Shop climb', href: '/c/climbing' },
    { id: '5', title: 'Cycling', cta: 'Shop bike', href: '/c/cycling' },
    { id: '6', title: 'Winter sports', cta: 'Shop snow', href: '/c/winter-sports' },
  ],
};

const adapter = computed(() => (props.variant === 'no-arrows' ? noArrowsAdapter : focusAdapter));
</script>
