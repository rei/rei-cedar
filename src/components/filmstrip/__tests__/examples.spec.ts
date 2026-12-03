import { describe, expect, expectTypeOf, it } from 'vitest';
import { mount } from '@vue/test-utils';
import { adapter as lifestyleAdapter } from '../examples/Lifestyle/adapter';
import LifestyleExample from '../examples/Lifestyle/Example.vue';
import CdrFilmstripEngine from '../CdrFilmstripEngine.vue';
import BasePicture from '../examples/Lifestyle/BasePicture.vue';
import LifestyleFrame from '../examples/Lifestyle/LifestyleFrame.vue';
import { adapter as productAdapter } from '../examples/ProductRecommendation/adapter';
import { adapter as customAdapter } from '../examples/CustomData/adapter';
import CustomFrame from '../examples/CustomData/CustomFrame.vue';
import FocusFrame from '../examples/States/FocusFrame.vue';
import type { CustomModel } from '../examples/CustomData/types';
import type { ImageObject, Lifestyle } from '../examples/Lifestyle';
import type { ProductRecommendation } from '../examples/ProductRecommendation';
import { CdrFilmstripEventKey } from '../../../types/symbols';

describe('filmstrip example adapters', () => {
  it('types source models separately from frame props', () => {
    expectTypeOf(lifestyleAdapter).parameter(0).toEqualTypeOf<Partial<Lifestyle>>();
    expectTypeOf(productAdapter).parameter(0).toEqualTypeOf<Partial<ProductRecommendation>>();
    expectTypeOf(customAdapter).parameter(0).toEqualTypeOf<Partial<CustomModel>>();
  });

  it('maps lifestyle frames and applies layout defaults', () => {
    const frame = {
      cta: { target: '/camping', text: 'Shop camping' },
      media: { src: '/camping.jpg', alt: 'A campsite' },
    };

    const config = lifestyleAdapter({ frames: [frame], frameStyle: 'lifestyle-square' });

    expect(config).toMatchObject({
      description: 'Lifestyle filmstrip',
      filmstripId: 'lifestyle',
      responsiveFrames: { xs: 2, md: 3, lg: 4 },
      focusSelector: '[data-focus]',
    });
    expect(config.frames).toEqual([
      {
        key: 'lifestyle-frame-0',
        props: { ...frame, frameStyle: 'lifestyle-square' },
      },
    ]);
  });

  it('lets the lifestyle example update responsive frame counts', async () => {
    const wrapper = mount(LifestyleExample, {
      props: { responsiveFrames: { xs: 2, sm: 2, md: 3, lg: 4 } },
    });
    const engine = wrapper.findComponent(CdrFilmstripEngine);
    expect(engine.props('responsiveFrames')).toEqual({ xs: 2, sm: 2, md: 3, lg: 4 });

    await wrapper.setProps({ responsiveFrames: { xs: 3, sm: 3, md: 4, lg: 5 } });
    expect(engine.props('responsiveFrames')).toEqual({ xs: 3, sm: 3, md: 4, lg: 5 });
  });

  it('maps product frames and placement metadata', () => {
    const item = {
      analyticsConfig: {
        linkName: 'Tent',
        location: 'homepage',
        products: '123',
        rrMessage: 'Recommended',
        rrPlacementName: 'homepage',
        rrStrategy: 'similar',
      },
      brand: 'REI Co-op',
      href: '/product/123',
      id: '123',
      name: 'Tent',
      price: { base: 199, isRange: false },
      rating: { average: 4.5, count: 10 },
      rrClickUrl: '/track/123',
    };

    const config = productAdapter({
      items: [item],
      placementName: 'homepage',
    });

    expect(config).toMatchObject({
      description: 'Product filmstrip',
      filmstripId: 'product-homepage',
      dataAttributes: { 'data-placement-name': 'homepage' },
      useDefaultResizeStrategy: true,
    });
    expect(config.frames).toEqual([{ key: 'product-frame-0', props: item }]);
  });

  it('maps custom data frames and selects the custom frame component', () => {
    const item = {
      category: 'Shelter',
      description: '3-person, 4-season tent',
      id: 'tent-1',
      imageUrl: '/tent.jpg',
      title: 'Tent',
    };

    const config = customAdapter({ items: [item], framesVisible: 5 });

    expect(config).toMatchObject({
      component: CustomFrame,
      description: 'Custom data example',
      filmstripId: 'custom-data-example',
      responsiveFrames: { xs: 1, sm: 2, md: 2, lg: 5 },
    });
    expect(config.frames).toEqual([
      {
        key: 'custom-data-frame-tent-1',
        props: {
          category: 'Shelter',
          description: '3-person, 4-season tent',
          imageUrl: '/tent.jpg',
          title: 'Tent',
        },
      },
    ]);
  });

  it('uses safe defaults for invalid frame collections', () => {
    expect(lifestyleAdapter({ frames: null as unknown as Lifestyle['frames'] }).frames).toEqual([]);
    expect(
      productAdapter({
        items: null as unknown as ProductRecommendation['items'],
      }).frames,
    ).toEqual([]);
    expect(productAdapter({}).filmstripId).toBe('product-unknown');
    expect(customAdapter({ items: null as unknown as CustomModel['items'] }).frames).toEqual([]);
  });
});

describe('lifestyle frame focus', () => {
  it('applies the managed tabindex to the primary action', () => {
    const wrapper = mount(LifestyleFrame, {
      props: {
        cta: { target: '/camping', text: 'Shop camping' },
        frameStyle: 'lifestyle-square',
        media: { src: '/camping.jpg', alt: 'A campsite' },
        tabindex: '0',
      },
      global: {
        provide: {
          [CdrFilmstripEventKey as symbol]: () => undefined,
        },
      },
    });

    expect(wrapper.attributes('tabindex')).toBeUndefined();
    expect(wrapper.find('[data-focus]').attributes('tabindex')).toBe('0');
  });
});

describe('custom data frame focus', () => {
  it('stays out of the tab order and keeps the image decorative', () => {
    const wrapper = mount(CustomFrame, {
      props: {
        category: 'Shelter',
        description: '3-person, 4-season tent',
        imageUrl: '/tent.jpg',
        title: 'Tent',
      },
    });

    // Static content with no action: no focus target, no cursor affordance,
    // and the alt text does not repeat the visible title and description.
    expect(wrapper.attributes('data-focus')).toBeUndefined();
    expect(wrapper.attributes('tabindex')).toBeUndefined();
    expect(wrapper.find('img').attributes('alt')).toBe('');
  });

  it('captures the managed roving tabindex without rendering it', () => {
    const wrapper = mount(CustomFrame, {
      props: {
        category: 'Shelter',
        description: '3-person, 4-season tent',
        imageUrl: '/tent.jpg',
        title: 'Tent',
        tabindex: '0',
      },
    });

    // Declaring the prop keeps the engine's roving value off the root
    // element, so a static card never becomes a tab stop.
    expect(wrapper.attributes('tabindex')).toBeUndefined();
  });
});

describe('states example focus', () => {
  it('applies the managed tabindex to the frame primary action', () => {
    const wrapper = mount(FocusFrame, {
      props: { title: 'Trail running', cta: 'Shop trail', href: '/c/trail-running', tabindex: '0' },
    });

    expect(wrapper.attributes('tabindex')).toBeUndefined();
    expect(wrapper.find('[data-focus]').attributes('tabindex')).toBe('0');
  });

  it('marks the primary action for the adapter focus selector', () => {
    const wrapper = mount(FocusFrame, {
      props: { title: 'Trail running', cta: 'Shop trail', href: '/c/trail-running' },
    });

    expect(wrapper.find('[data-focus]').exists()).toBe(true);
  });
});

describe('lifestyle responsive picture', () => {
  const image = (size: string): ImageObject => ({
    alt: `${size} image`,
    attribution: null,
    caption: null,
    imageType: 'jpg',
    renditions: {
      original: { src: `/${size}.jpg`, width: 800, height: 600 },
      vertical: null,
      wide: { src: `/${size}-wide.jpg`, width: 1200, height: 600 },
    },
  });
  const images = {
    xs: image('xs'),
    sm: image('sm'),
    md: image('md'),
    lg: image('lg'),
  };

  it('builds responsive srcsets and forwards image loading attributes', () => {
    const wrapper = mount(BasePicture, {
      props: {
        alt: 'Camp',
        fetchPriority: 'high',
        images,
        lazyLoad: false,
      },
    });

    expect(wrapper.findAll('source')).toHaveLength(7);
    expect(wrapper.find('source').attributes('srcset')).toContain('/xs.jpg?im=Resize,width=350');
    expect(wrapper.find('img').attributes()).toMatchObject({
      alt: 'Camp',
      fetchpriority: 'high',
      src: '/lg.jpg',
    });
    expect(wrapper.find('img').attributes('loading')).toBeUndefined();
  });

  it('uses art-directed sources without resize parameters', () => {
    const wrapper = mount(BasePicture, {
      props: {
        images,
        useBannerCrop: true,
        useResizing: false,
      },
    });

    expect(wrapper.findAll('source')).toHaveLength(4);
    expect(wrapper.find('source').attributes('srcset')).toBe('/xs-wide.jpg');
    expect(wrapper.find('img').attributes('src')).toBe('/lg-wide.jpg');
  });
});
