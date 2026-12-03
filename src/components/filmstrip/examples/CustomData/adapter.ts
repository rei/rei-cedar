import type { CdrFilmstripAdapter, CdrFilmstripConfig, CdrFilmstripFrame } from '../../interfaces';
import CustomFrame from './CustomFrame.vue';
import type { CustomFrameProps, CustomModel } from './types';

/**
 * Translates the example's custom model into the filmstrip rendering contract.
 *
 * An adapter keeps the consumer's data shape unchanged: it maps each item to a
 * frame with a stable key and the props the frame component needs, then returns
 * layout, accessibility, and focus settings for the shared engine.
 */
export const adapter: CdrFilmstripAdapter<CustomFrameProps, CustomModel> = (model) => {
  const { items = [], framesVisible = 3 } = model;

  const frames: CdrFilmstripFrame<CustomFrameProps>[] = Array.isArray(items)
    ? items.map((item) => ({
        key: `custom-data-frame-${item.id}`,
        props: {
          title: item.title,
          description: item.description,
          imageUrl: item.imageUrl,
          category: item.category,
        },
      }))
    : [];

  return {
    component: CustomFrame,
    frames,
    filmstripId: 'custom-data-example',
    description: 'Custom data example',
    framesGap: 24,
    responsiveFrames: {
      xs: 1,
      sm: 2,
      md: 2,
      lg: framesVisible,
    },
    // No focusSelector here: these frames are static content with no primary
    // action. Set focusSelector (and mark the action) only when frames contain
    // interactive elements — see the Keyboard focus story.
  } satisfies CdrFilmstripConfig<CustomFrameProps, CustomModel>;
};
