import type { CdrFilmstripAdapter, CdrFilmstripConfig, CdrFilmstripFrame } from '../../interfaces';
import FocusFrame from './FocusFrame.vue';

export interface StatesItem {
  id: string;
  title: string;
  cta: string;
  href: string;
}

export interface StatesModel {
  items: StatesItem[];
}

export interface FocusFrameProps {
  title: string;
  cta: string;
  href: string;
}

const toFrames = (items: StatesItem[]): CdrFilmstripFrame<FocusFrameProps>[] =>
  items.map((item) => ({
    key: `states-frame-${item.id}`,
    props: { title: item.title, cta: item.cta, href: item.href },
  }));

/**
 * Frames with a real primary action, a visible focus target, and the scroll
 * viewport in the tab order. Use this shape whenever your frames contain
 * interactive content.
 */
export const focusAdapter: CdrFilmstripAdapter<FocusFrameProps, StatesModel> = (model) => {
  const { items = [] } = model;

  return {
    component: FocusFrame,
    frames: toFrames(items),
    filmstripId: 'states-focus',
    description: 'Frames with a primary action',
    framesGap: 24,
    framesToShow: 3,
    framesToScroll: 2,
    focusSelector: '[data-focus]',
    viewportTabindex: '0',
  } satisfies CdrFilmstripConfig<FocusFrameProps, StatesModel>;
};

/** The same frames without the built-in navigation buttons. */
export const noArrowsAdapter: CdrFilmstripAdapter<FocusFrameProps, StatesModel> = (model) => {
  const { items = [] } = model;

  return {
    component: FocusFrame,
    frames: toFrames(items),
    filmstripId: 'states-no-arrows',
    description: 'Frames without built-in arrows',
    framesGap: 24,
    framesToShow: 3,
    framesToScroll: 2,
    focusSelector: '[data-focus]',
    isShowingArrows: false,
  } satisfies CdrFilmstripConfig<FocusFrameProps, StatesModel>;
};

/** An empty model: the filmstrip renders nothing, including the heading slot. */
export const emptyAdapter: CdrFilmstripAdapter<FocusFrameProps, StatesModel> = (model) => {
  const { items = [] } = model;

  return {
    component: FocusFrame,
    frames: toFrames(items.slice(0, 0)),
    filmstripId: 'states-empty',
    description: 'No frames',
  } satisfies CdrFilmstripConfig<FocusFrameProps, StatesModel>;
};
