<template>
  <div data-backstop="buttons">
    <div
      class="button-example inset"
      data-backstop="cdr-button--icon"
    >
      <h3>CdrButton + CdrIcon Comps</h3>
      <cdr-button size="large">
        <template #icon-left>
          <icon-check-lg inherit-color />
        </template>
        Large and Icon
      </cdr-button>
      <cdr-button
        tag="a"
        href="https://rei.com"
        size="large"
      >
        <template #icon-left>
          <icon-check-lg inherit-color />
        </template>
        Anchor and Icon
      </cdr-button>

      <cdr-button size="medium">
        <template #icon-left>
          <icon-check-lg inherit-color />
        </template>
        Medium and Icon
      </cdr-button>
      <cdr-button size="small">
        <template #icon-left>
          <icon-check-lg
            inherit-color
            size="small"
          />
        </template>
        Small and Icon
      </cdr-button>
      <cdr-button size="small">
        <template #icon-left>
          <icon-check-sm inherit-color />
        </template>
        Small (different) Icon
      </cdr-button>

      <br />

      <cdr-button size="large">
        <template #icon-right>
          <icon-check-lg inherit-color />
        </template>
        Large and Icon
      </cdr-button>
      <cdr-button
        tag="a"
        href="https://rei.com"
        size="large"
      >
        <template #icon-right>
          <icon-check-lg inherit-color />
        </template>
        Anchor and Icon
      </cdr-button>

      <cdr-button size="medium">
        <template #icon-right>
          <icon-check-lg inherit-color />
        </template>
        Medium and Icon
      </cdr-button>
      <cdr-button size="small">
        <template #icon-right>
          <icon-check-lg
            inherit-color
            size="small"
          />
        </template>
        Small and Icon
      </cdr-button>
      <cdr-button size="small">
        <template #icon-right>
          <icon-check-sm inherit-color />
        </template>
        Small (different) Icon
      </cdr-button>

      <br />

      <cdr-button size="large">
        <template #icon-left>
          <icon-check-lg inherit-color />
        </template>
        Large and left Icon
      </cdr-button>

      <cdr-button size="large">
        <template #icon-right>
          <icon-check-lg inherit-color />
        </template>
        Large and right Icon
      </cdr-button>
    </div>
    <div class="button-example inset">
      <h3>Using a sprite</h3>
      <cdr-button
        size="large"
        modifier="secondary"
      >
        <template #icon-left>
          <cdr-icon
            inherit-color
            use="#download"
          />
        </template>
        Button and Icon
      </cdr-button>
      <cdr-button
        size="large"
        modifier="secondary"
        disabled
      >
        <template #icon-left>
          <cdr-icon
            inherit-color
            use="#download"
          />
        </template>
        Button and Icon
      </cdr-button>
      <cdr-button
        size="medium"
        modifier="secondary"
      >
        <template #icon-left>
          <cdr-icon
            inherit-color
            use="#twitter"
          />
        </template>
        Twitter
      </cdr-button>
      <cdr-button
        size="small"
        modifier="secondary"
      >
        <template #icon-left>
          <cdr-icon
            inherit-color
            use="#instagram"
          />
        </template>
        Instagram
      </cdr-button>
    </div>
    <div class="button-example inset">
      <cdr-button size="large large@xs medium@sm small@lg">
        <template #icon-left>
          <cdr-icon
            use="#clock"
            inherit-color
          />
        </template>
        Responsive Left
      </cdr-button>

      <cdr-button size="large large@xs medium@sm small@lg">
        Responsive Right
        <template #icon-right>
          <cdr-icon
            use="#clock"
            inherit-color
          />
        </template>
      </cdr-button>
    </div>
    <div class="button-example inset">
      <cdr-button
        size="large"
        :full-width="true"
      >
        <template #icon-left>
          <cdr-icon
            use="#clock"
            inherit-color
          />
        </template>
        Full Width Icon Left
      </cdr-button>
      <cdr-button
        class="stack"
        size="large"
        :full-width="true"
      >
        <template #icon-right>
          <cdr-icon
            use="#clock"
            inherit-color
          />
        </template>
        Full Width Icon Right
      </cdr-button>
    </div>
    <div class="button-example inset">
      <div
        class="button-text-wrap"
        style="max-width: 300px"
      >
        <cdr-button
          size="medium"
          modifier="secondary"
        >
          <template #icon-left>
            <cdr-icon
              inherit-color
              use="#twitter"
            />
          </template>
          <!-- eslint-disable-next-line -->
          The text of this button will wrap onto multiple lines (with icon on the left)!
        </cdr-button>

        <cdr-button
          size="medium"
          modifier="secondary"
          class="stack"
        >
          <template #icon-right>
            <cdr-icon
              inherit-color
              use="#twitter"
            />
          </template>
          <!-- eslint-disable-next-line -->
          The text of this button will wrap onto multiple lines (with icon on the right)!
        </cdr-button>
      </div>
    </div>
    <div class="button-example inset">
      <h3>Icon only button</h3>
      <cdr-button
        :icon-only="true"
        aria-label="Check our Twitter feed"
        data-backstop="cdr-button--icon-only"
      >
        <template #icon>
          <icon-twitter inherit-color />
        </template>
      </cdr-button>
      <cdr-button
        icon-only
        aria-label="Close"
      >
        <template #icon>
          <icon-x-lg inherit-color />
        </template>
      </cdr-button>
      <cdr-button
        tag="a"
        href="https://rei.com"
        :icon-only="true"
        aria-label="This link goes elsewhere"
      >
        <template #icon>
          <icon-external-link inherit-color />
        </template>
      </cdr-button>
      <cdr-button
        :icon-only="true"
        aria-label="Play"
      >
        <template #icon>
          <icon-play-fill inherit-color />
        </template>
      </cdr-button>
      <cdr-button
        :icon-only="true"
        aria-label="Play (disabled)"
        disabled
      >
        <template #icon>
          <icon-play-fill inherit-color />
        </template>
      </cdr-button>
    </div>
    <div class="button-example inset dark">
      <cdr-button
        :icon-only="true"
        :with-background="true"
        aria-label="A Twitter button"
        data-backstop="cdr-button--icon-only-with-background"
      >
        <template #icon>
          <icon-twitter inherit-color />
        </template>
      </cdr-button>
      <cdr-button
        icon-only
        :with-background="true"
        aria-label="Close"
      >
        <template #icon>
          <icon-x-lg inherit-color />
        </template>
      </cdr-button>
      <cdr-button
        tag="a"
        href="https://rei.com"
        :icon-only="true"
        :with-background="true"
        aria-label="An external link"
      >
        <template #icon>
          <icon-external-link inherit-color />
        </template>
      </cdr-button>
      <cdr-button
        icon-only
        :with-background="true"
        aria-label="Play"
      >
        <template #icon>
          <icon-play-fill inherit-color />
        </template>
      </cdr-button>
      <cdr-button
        icon-only
        aria-label="Play (disabled)"
        :with-background="true"
        disabled
      >
        <template #icon>
          <icon-play-fill inherit-color />
        </template>
      </cdr-button>
    </div>
  </div>
</template>

<script>
import * as Components from 'srcdir/lib';

export default {
  name: 'ButtonIconComps',
  components: {
    ...Components,
  },
};
</script>
