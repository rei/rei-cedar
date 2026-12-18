<script setup lang="ts">
import { computed, ref } from 'vue';
import { hookTableRows, renderTable, type VarRow } from './customPropertiesDoc';

/**
 * Reference half of a "Custom properties" page: the generated property table
 * plus the hand-authored base defaults.
 *
 * Both tables render once and re-render from `showStates`, rather than being
 * rendered twice and toggled with `v-show`. State-suffixed properties are
 * hidden until asked for, because they triple the table and most readers are
 * looking for the resting property.
 */

const props = withDefaults(
  defineProps<{
    component: string;
    /** Hand-authored layout/typography rows (base defaults are not published hooks). */
    baseDefaults?: VarRow[];
    baseLabel?: string;
    baseDescription?: string;
    /** Component-specific sentence for the generated table. */
    hookDescription?: string;
  }>(),
  {
    baseDefaults: () => [],
    baseLabel: 'Base defaults',
    baseDescription: '',
    hookDescription:
      'Every custom property this component exposes — what it resolves to, its state variants, and what it styles. State properties are hidden by default.',
  },
);

const showStates = ref(false);

const hookTableHtml = computed(() =>
  renderTable(
    ['Custom property', 'Resolves to', 'States', 'What it styles'],
    hookTableRows(props.component),
    showStates.value,
  ),
);

const baseTableHtml = computed(() =>
  renderTable(['Custom property', 'Resolves to'], props.baseDefaults, false),
);
</script>

<template>
  <div class="var-api-page">
    <h4>Public custom properties</h4>
    <p>{{ hookDescription }}</p>
    <label class="state-toggle">
      <input
        v-model="showStates"
        type="checkbox"
      />
      Show state properties
    </label>
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div v-html="hookTableHtml" />

    <template v-if="baseDefaults.length">
      <h4>{{ baseLabel }}</h4>
      <p v-if="baseDescription">
        {{ baseDescription }}
      </p>
      <!-- eslint-disable-next-line vue/no-v-html -->
      <div v-html="baseTableHtml" />
    </template>
  </div>
</template>
