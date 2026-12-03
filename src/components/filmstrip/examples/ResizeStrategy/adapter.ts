import type { CdrFilmstripAdapter, CdrFilmstripConfig, CdrFilmstripFrame } from '../../interfaces';
import FocusFrame from '../States/FocusFrame.vue';
import type { FocusFrameProps, StatesItem, StatesModel } from '../States/adapters';

export interface ResizeStrategyModel extends StatesModel {
  items: StatesItem[];
}

/**
 * The cut points below are deliberately NOT Cedar's breakpoints: a resize
 * strategy lets the host page own the policy entirely.
 */
const framesToShowFor = (containerWidth: number): number => {
  if (containerWidth < 480) return 1;
  if (containerWidth < 900) return 2;
  return 3;
};

const toFrames = (items: StatesItem[]): CdrFilmstripFrame<FocusFrameProps>[] =>
  items.map((item) => ({
    key: `resize-strategy-frame-${item.id}`,
    props: { title: item.title, cta: item.cta, href: item.href },
  }));

export const adapter: CdrFilmstripAdapter<FocusFrameProps, ResizeStrategyModel> = (model) => {
  const { items = [] } = model;

  return {
    component: FocusFrame,
    frames: toFrames(items),
    filmstripId: 'resize-strategy-example',
    description: 'Custom resize strategy example',
    framesGap: 24,
    // No responsiveFrames here: while a resizeStrategy exists it is the only
    // responsive policy, and Cedar's default breakpoint counts never run.
    resizeStrategy: ({ containerWidth }) => {
      const framesToShow = framesToShowFor(containerWidth);
      return {
        framesToShow,
        framesToScroll: Math.max(framesToShow - 1, 1),
      };
    },
    focusSelector: '[data-focus]',
  } satisfies CdrFilmstripConfig<FocusFrameProps, ResizeStrategyModel>;
};
