<template>
  <div>
    <h2>container</h2>
    <h3>container static</h3>
    <cdr-container>
      <div class="cdr-docs-w-full cdr-docs-border">container</div>
    </cdr-container>
    <br />
    <div class="tokens-container">
      <div class="cdr-docs-w-full cdr-docs-border">container (mixin)</div>
    </div>

    <h3>container fluid</h3>
    <cdr-container modifier="fluid">
      <div class="cdr-docs-w-full cdr-docs-border">container fluid</div>
    </cdr-container>

    <br />
    <div class="tokens-container-fluid">
      <div class="cdr-docs-w-full cdr-docs-border">container fluid (mixin)</div>
    </div>
  </div>
</template>

<script>
import * as Components from 'srcdir/lib';

export default {
  name: 'Container',
  components: {
    ...Components,
  },
};
</script>

<style lang="scss">
@use '@rei/cdr-tokens/scss' as tokens;

.tokens-container {
  @include tokens.cdr-container;
}

.tokens-container-fluid {
  @include tokens.cdr-container-fluid;
}
</style>
