// Preview-side half of the Design panel.
//
// The panel lives in the manager frame; the component it themes lives in the
// preview iframe. The panel sends the chosen custom properties over the
// channel, and this module writes them into a single stylesheet.
//
// The declaration must be `!important` and must target the component element:
// Cedar sets each hook on the component itself (the docs-only `*.hooks.scss`
// shows the `--cdr-x: var(--cdr-x, fallback)` shape), so a value inherited from
// `body` or any ancestor is shadowed. An element-level `!important` rule is the
// only stylesheet mechanism that wins, and it is what inline `style` produces
// for a consumer.

import { addons } from 'storybook/preview-api';
import { STORY_CHANGED } from 'storybook/internal/core-events';

const STYLE_ID = 'cedar-design-overrides';
const DESIGN_EVENT = 'cedar/design/set';

const SAFE_PROPERTY = /^--[a-z0-9-]+$/;
const SAFE_VALUE = /^[^;{}<>]+$/;
const SAFE_SELECTOR = /^[^{}<>]+$/;

interface DesignEvent {
  selector?: string;
  values?: Record<string, string>;
}

function stylesheet(): HTMLStyleElement {
  const existing = document.getElementById(STYLE_ID);
  if (existing instanceof HTMLStyleElement) return existing;

  const element = document.createElement('style');
  element.id = STYLE_ID;
  document.head.appendChild(element);
  return element;
}

function apply({ selector, values = {} }: DesignEvent): void {
  const target = stylesheet();

  const rules =
    selector && SAFE_SELECTOR.test(selector)
      ? Object.entries(values)
          .filter(([property, value]) => SAFE_PROPERTY.test(property) && SAFE_VALUE.test(value))
          .map(([property, value]) => `${selector} { ${property}: ${value} !important; }`)
      : [];

  target.textContent = rules.join('\n');
}

addons.getChannel().on(DESIGN_EVENT, apply);

// A story change (including navigating to a Docs page, where the panel is not
// mounted) must not leave one story's overrides on the next.
addons.getChannel().on(STORY_CHANGED, () => apply({}));
