<template>
  <div class="focus-frame">
    <h3 class="focus-frame__title">{{ title }}</h3>
    <!-- The engine hands every frame a managed tabindex ('0' on the frame it
         keeps focused, '-1' on the rest). Binding it to the primary action makes
         that action the single roving tab stop instead of the card root. -->
    <cdr-link
      class="focus-frame__cta"
      data-focus
      modifier="standalone"
      :href="href"
      :tabindex="tabindex"
    >
      {{ cta }}
    </cdr-link>
  </div>
</template>

<script setup lang="ts">
import { CdrLink } from '../../../../lib';

interface Props {
  title: string;
  cta: string;
  href: string;
  /** Managed roving tabindex supplied by CdrFilmstripEngine. */
  tabindex?: string;
}

defineProps<Props>();
</script>

<style lang="scss" scoped>
@use '@rei/cdr-tokens/scss' as *;

.focus-frame {
  display: flex;
  flex-direction: column;
  gap: $cdr-space-one-x;
  padding: $cdr-space-one-x;
  background: $cdr-color-background-secondary;
  border-radius: $cdr-radius-softer;
  // 220px demo geometry; not a space-scale step.
  min-width: 22rem;

  &__title {
    @include cdr-text-heading-sans-400;

    margin: 0;
    color: $cdr-color-text-primary;
  }
}
</style>
