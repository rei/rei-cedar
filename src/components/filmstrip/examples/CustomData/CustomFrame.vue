<template>
  <div class="custom-frame">
    <!-- Decorative image: the title, category, and description below carry the
         content, so the alt text stays empty instead of repeating them. -->
    <img
      :src="imageUrl"
      alt=""
      class="custom-frame__image"
    />
    <div class="custom-frame__content">
      <span class="custom-frame__category">{{ category }}</span>
      <h3 class="custom-frame__title">{{ title }}</h3>
      <p class="custom-frame__description">{{ description }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  /**
   * CdrFilmstripEngine passes every frame a managed roving tabindex. This
   * frame is static content with no primary action, so the prop is declared
   * to keep the value off the root element and never rendered — a static card
   * must not become a tab stop or show a focus ring.
   */
  tabindex?: string;
}

defineProps<Props>();
</script>

<style lang="scss" scoped>
@use '@rei/cdr-tokens/scss' as *;

.custom-frame {
  display: flex;
  flex-direction: column;
  gap: $cdr-space-half-x;
  padding: $cdr-space-one-x;
  background: $cdr-color-background-secondary;
  border-radius: $cdr-radius-softer;
  // 200px demo geometry; not a space-scale step.
  min-width: 20rem;
  transition: box-shadow $cdr-duration-2-x $cdr-timing-function-ease;

  &:hover {
    box-shadow: $cdr-prominence-raised;
  }

  &__image {
    width: 100%;
    // 150px demo image height.
    height: 15rem;
    object-fit: cover;
    border-radius: $cdr-radius-softer;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: $cdr-space-quarter-x;
  }

  &__category {
    @include cdr-text-utility-sans-200;
    color: $cdr-color-text-secondary;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  &__title {
    @include cdr-text-heading-sans-400;
    color: $cdr-color-text-primary;
    margin: 0;
  }

  &__description {
    @include cdr-text-body-300;
    color: $cdr-color-text-secondary;
    margin: 0;
  }
}
</style>
