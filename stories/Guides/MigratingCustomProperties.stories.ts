import type { Meta, StoryObj } from '@storybook/vue3';
import { defineComponent, h } from 'vue';

const MigratingCustomPropertiesView = defineComponent({
  name: 'MigratingCustomPropertiesView',
  setup() {
    return () =>
      h('div', {
        class: 'docs-page cdr-doc-content',
        innerHTML: `
          <article>
            <h1>Migrating to Cedar Custom Properties</h1>
            <p>
              Use this guide when you already have a forked Cedar stylesheet, a deep selector, or an
              <code>!important</code> override and you want to move it onto the public
              <code>--cdr-*</code> custom properties instead. The goal is to keep your override, drop
              the brittle selector, and leave the component upgradable.
            </p>

            <h2>1. Find the hook for the property you are changing</h2>
            <p>
              Open the component's <strong>Custom properties</strong> story and find the row for the
              property you are styling. A public hook is one name per role per state:
            </p>
            <pre><code>--cdr-{component}-[{part}-]{role}[-{state}]

--cdr-button-surface
--cdr-banner-info-border
--cdr-button-surface-hover</code></pre>
            <p>
              Components cut over to the root-only contract (CdrButton is first) publish
              <code>--cdr-{component}-{role}[-{state}]</code> with no variant segment — one
              override applies to every variant of the component. Components still on the
              scoped shape (banner, toast) keep a variant segment until their own cutover;
              a real part segment (a switch handle, a select's hint slot) is permanent.
              The <strong>Resolves to</strong> column shows the semantic token the hook falls
              back to. Override the hook name, not the semantic token, so your change stays
              scoped to that component.
            </p>

            <h2>2. Choose the narrowest scope that works</h2>
            <p>
              Prefer the component instance, then a wrapper class, then a global theme. Stop as soon as
              the override covers the surface you own.
            </p>
            <pre><code>&lt;!-- One instance --&gt;
&lt;cdr-button style="--cdr-button-surface: #0067a0;"&gt;Checkout&lt;/cdr-button&gt;

&lt;!-- A themed region --&gt;
&lt;section class="checkout"&gt;
  &lt;cdr-button&gt;Checkout&lt;/cdr-button&gt;
&lt;/section&gt;

&lt;style&gt;
  .checkout {
    --cdr-button-surface: #0067a0;
    --cdr-button-text: #ffffff;
  }
&lt;/style&gt;

&lt;!-- App-wide default --&gt;
&lt;style&gt;
  :root {
    --cdr-button-surface: #0067a0;
  }
&lt;/style&gt;</code></pre>

            <h2>3. Replace the old override</h2>
            <p>
              The table maps common legacy overrides to the hook that replaces them. Use the
              Custom properties story for the full list; these are examples, not the complete set.
            </p>
            <div class="guide-table-scroll" style="overflow-x: auto; max-width: 100%;">
            <table>
              <thead>
                <tr>
                  <th>Goal</th>
                  <th>Legacy pattern</th>
                  <th>Custom property</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Button brand background</td>
                  <td><code>.cdr-button--primary { background: #0067a0 !important; }</code></td>
                  <td><code>--cdr-button-surface</code></td>
                </tr>
                <tr>
                  <td>Button label color</td>
                  <td><code>.cdr-button__text { color: #fff !important; }</code></td>
                  <td><code>--cdr-button-text</code></td>
                </tr>
                <tr>
                  <td>Input border on focus</td>
                  <td><code>.cdr-input:focus-within { border-color: …; }</code></td>
                  <td><code>--cdr-input-border-focus</code></td>
                </tr>
                <tr>
                  <td>Link color in a region</td>
                  <td><code>.promo a { color: … !important; }</code></td>
                  <td><code>--cdr-link-text</code></td>
                </tr>
                <tr>
                  <td>Banner info background</td>
                  <td><code>.cdr-banner--info { background: …; }</code></td>
                  <td><code>--cdr-banner-info-surface</code></td>
                </tr>
                <tr>
                  <td>Toast background</td>
                  <td><code>.cdr-toast { background: …; }</code></td>
                  <td><code>--cdr-toast-surface</code></td>
                </tr>
                <tr>
                  <td>Pagination label color</td>
                  <td><code>.cdr-pagination__text { color: …; }</code></td>
                  <td><code>--cdr-pagination-text</code></td>
                </tr>
              </tbody>
            </table>
            </div>

            <h2>4. Cover the states you support</h2>
            <p>
              Interactive components expose state suffixes such as <code>-hover</code>,
              <code>-focus</code>, <code>-active</code> and <code>-disabled</code>. Override the base
              hook first, then add only the states you actually need:
            </p>
            <pre><code>.checkout {
  --cdr-button-surface: #0067a0;
  --cdr-button-surface-hover: #005588;
  --cdr-button-surface-active: #004466;
  --cdr-button-surface-disabled: #c9d6dd;
}</code></pre>
            <p>
              Leave a state hook unset when the Cedar default already works. Setting it to a hard-coded
              value opts that state out of future token updates.
            </p>

            <h2>5. Remove the old override and verify</h2>
            <ol>
              <li>Delete the forked stylesheet or deep selector that the hook replaces.</li>
              <li>Search your code for <code>!important</code> on Cedar class names and migrate or remove each one.</li>
              <li>Run your app's tests and inspect the component in every state you overrode (resting, hover, focus, active, disabled).</li>
              <li>Confirm the component still reads the fallback you expect when your override is removed.</li>
            </ol>

            <h2>When not to use a custom property</h2>
            <p>
              Custom properties cover visual styling. They do not replace component props for behavior,
              content, or accessibility. If you need a new structural variant, use the component's
              documented props; if the hook you need does not exist, request it rather than reaching
              into internal classes.
            </p>

            <h2>Related guides</h2>
            <ul>
              <li><strong>Using Tokens</strong> — where custom properties fit in the token layers.</li>
              <li><strong>Component Token Contracts</strong> — how contracts generate the public hooks.</li>
              <li><strong>Component Custom properties stories</strong> — the complete hook list for each component.</li>
            </ul>
          </article>
        `,
      });
  },
});

const meta: Meta<typeof MigratingCustomPropertiesView> = {
  title: 'Guides/Migrating Custom Properties',
  component: MigratingCustomPropertiesView,
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
    actions: { disable: true },
  },
};

export default meta;
type Story = StoryObj<typeof MigratingCustomPropertiesView>;

export const Overview: Story = {};
