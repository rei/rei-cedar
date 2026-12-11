<script setup lang="ts">
import { ref } from 'vue';
import CdrBanner from '../CdrBanner.vue';
import CdrButton from '../../button/CdrButton.vue';
import CdrLink from '../../link/CdrLink.vue';
import IconQuestionFill from '../../icon/comps/question-fill.vue';
import IconInformationFill from '../../icon/comps/information-fill.vue';
import IconWarningFill from '../../icon/comps/warning-fill.vue';
import IconErrorFill from '../../icon/comps/error-fill.vue';
import IconCheckFill from '../../icon/comps/check-fill.vue';
import IconInformationStroke from '../../icon/comps/information-stroke.vue';
import IconXLg from '../../icon/comps/x-lg.vue';

const statuses = [
  { type: 'default', icon: IconQuestionFill },
  { type: 'info', icon: IconInformationFill },
  { type: 'warning', icon: IconWarningFill },
  { type: 'error', icon: IconErrorFill },
  { type: 'success', icon: IconCheckFill },
] as const;
const options = [false, true];
const examples = options.flatMap((icon) =>
  options.flatMap((dismiss) =>
    options.flatMap((body) => options.map((info) => ({ icon, dismiss, body, info }))),
  ),
);
const dismissed = ref<Record<string, boolean>>({});

const describeExample = (example: (typeof examples)[number]) =>
  [
    example.icon ? 'Status icon' : 'No status icon',
    example.dismiss ? 'dismissible' : '',
    example.body ? 'attached content' : '',
    example.info ? 'information action' : '',
  ]
    .filter(Boolean)
    .join(', ');
</script>

<template>
  <section
    class="banner-examples"
    aria-labelledby="banner-examples-heading"
  >
    <h2 id="banner-examples-heading">Banner</h2>
    <p>
      Visual examples of all 16 optional-slot combinations for each status, using the current API.
      Each example includes message text. Empty and image-only banners are not presented as approved
      patterns; content requirements and announcement behavior await separate design validation.
    </p>
    <cdr-button @click="dismissed = {}">Reset banner examples</cdr-button>
    <div class="banner-examples__statuses">
      <section
        v-for="status in statuses"
        :key="status.type"
        :aria-label="status.type + ' banners'"
      >
        <h3>{{ status.type }}</h3>
        <div class="banner-examples__variations">
          <template
            v-for="(example, index) in examples"
            :key="index"
          >
            <div
              v-if="!dismissed[status.type + index]"
              :data-banner-example="status.type + '-' + index"
            >
              <h4 class="banner-examples__label">{{ describeExample(example) }}</h4>
              <cdr-banner :type="status.type">
                <template
                  v-if="example.icon"
                  #icon-left
                >
                  <component :is="status.icon" />
                </template>
                <span>
                  <strong class="banner-examples__lead">
                    Praesent dapibus, neque id cursus faucibus:
                  </strong>
                  tortor neque egestas augue, eu vulputate magna eros eu erat.
                </span>
                <template
                  v-if="example.dismiss"
                  #icon-right
                >
                  <cdr-button
                    :icon-only="true"
                    :aria-label="'Dismiss ' + status.type + ' banner ' + (index + 1)"
                    @click="dismissed[status.type + index] = true"
                  >
                    <template #icon><icon-x-lg /></template>
                  </cdr-button>
                </template>
                <template
                  v-if="example.body"
                  #message-body
                >
                  <span>
                    Praesent dapibus, neque id cursus faucibus, tortor neque egestas augue, eu
                    vulputate magna eros eu erat. Aliquam
                    <cdr-link href="#/links">erat volutpat</cdr-link>
                    . Nam dui mi, tincidunt quis, accumsan porttitor.
                  </span>
                </template>
                <template
                  v-if="example.info"
                  #info-action
                >
                  <cdr-link
                    href="#/banner"
                    :aria-label="'View ' + status.type + ' banner examples'"
                  >
                    <icon-information-stroke />
                  </cdr-link>
                </template>
              </cdr-banner>
            </div>
          </template>
        </div>
      </section>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '@rei/cdr-tokens/scss' as tokens;

.banner-examples {
  &__lead {
    font-weight: 500;
  }

  &__statuses {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 30rem), 1fr));
    gap: tokens.$cdr-space-two-x;
  }

  &__variations {
    display: grid;
    gap: tokens.$cdr-space-one-x;
  }

  &__label {
    @include tokens.cdr-text-utility-sans-200;

    margin: 0 0 tokens.$cdr-space-half-x;
  }
}
</style>
