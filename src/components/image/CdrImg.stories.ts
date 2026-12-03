import type { Meta, StoryObj } from '@storybook/vue3';
import CdrImg from './CdrImg.vue';
import {
  imageFitOptions,
  imageLoadingOptions,
  imageRadiusOptions,
} from '../../types/componentOptions';

const meta: Meta<typeof CdrImg> = {
  title: 'Components/Img',
  component: CdrImg,
  tags: ['autodocs'],
  args: {
    src: 'https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md',
    alt: 'Outdoor landscape',
    loading: 'lazy',
  },
  argTypes: {
    fit: {
      control: 'select',
      options: imageFitOptions,
      description: 'Object fit of the image, passes value to CSS object-fit property',
      table: {
        type: { summary: imageFitOptions.join(' | ') },
      },
    },
    radius: {
      control: 'select',
      options: imageRadiusOptions,
      description: 'Border radius of the image',
      table: {
        type: { summary: `${imageRadiusOptions.join(' | ')} | string` },
      },
    },
    loading: {
      control: 'select',
      options: imageLoadingOptions,
      description: 'Value for loading attribute',
      table: {
        type: { summary: imageLoadingOptions.join(' | ') },
        defaultValue: { summary: 'lazy' },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CdrImg>;

export const Default: Story = {
  render: (args) => ({
    components: { CdrImg },
    setup() {
      return { args };
    },
    template: '<CdrImg v-bind="args" class="cdr-docs-wide" />',
  }),
};

export const AspectRatios: Story = {
  render: () => ({
    components: { CdrImg },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <div>
          <p class="cdr-docs-note">16:9 (Landscape)</p>
          <CdrImg 
            src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
            alt="Landscape" 
            ratio="16/9"
            class="cdr-docs-wide cdr-docs-panel--sky"
          />
        </div>
        
        <div>
          <p class="cdr-docs-note">4:3 (Standard)</p>
          <CdrImg 
            src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
            alt="Standard" 
            ratio="4/3"
            class="cdr-docs-wide cdr-docs-panel--sky"
          />
        </div>
        
        <div>
          <p class="cdr-docs-note">1:1 (Square)</p>
          <CdrImg 
            src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
            alt="Square" 
            ratio="1/1"
            class="cdr-docs-narrow cdr-docs-panel--sky"
          />
        </div>
      </div>
    `,
  }),
};

export const ObjectFit: Story = {
  render: () => ({
    components: { CdrImg },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <div>
          <p class="cdr-docs-note">Cover (default)</p>
          <CdrImg 
            src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
            alt="Cover" 
            ratio="4/1"
            fit="cover"
            class="cdr-docs-wide"
          />
        </div>
        
        <div>
          <p class="cdr-docs-note">Contain</p>
          <CdrImg 
            src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
            alt="Contain" 
            ratio="4/1"
            fit="contain"
            class="cdr-docs-wide cdr-docs-panel--sky"
          />
        </div>
      </div>
    `,
  }),
};

export const ObjectPosition: Story = {
  render: () => ({
    components: { CdrImg },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <div>
          <p class="cdr-docs-note">Center (default)</p>
          <CdrImg 
            src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
            alt="Center" 
            ratio="4/1"
            fit="cover"
            position="center"
            class="cdr-docs-wide"
          />
        </div>
        
        <div>
          <p class="cdr-docs-note">Top</p>
          <CdrImg 
            src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
            alt="Top" 
            ratio="4/1"
            fit="cover"
            position="top"
            class="cdr-docs-wide"
          />
        </div>
        
        <div>
          <p class="cdr-docs-note">Bottom Left</p>
          <CdrImg 
            src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
            alt="Bottom left" 
            ratio="4/1"
            fit="cover"
            position="bottom left"
            class="cdr-docs-wide"
          />
        </div>
        
        <div>
          <p class="cdr-docs-note">Custom (10% 75%)</p>
          <CdrImg 
            src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
            alt="Custom position" 
            ratio="4/1"
            fit="cover"
            position="10% 75%"
            class="cdr-docs-wide"
          />
        </div>
      </div>
    `,
  }),
};

export const BorderRadius: Story = {
  render: () => ({
    components: { CdrImg },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <div>
          <p class="cdr-docs-note">Soft (token)</p>
          <CdrImg 
            src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
            alt="Soft radius" 
            radius="soft"
            class="cdr-docs-narrow"
          />
        </div>
        
        <div>
          <p class="cdr-docs-note">Softer (token)</p>
          <CdrImg 
            src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
            alt="Softer radius" 
            radius="softer"
            class="cdr-docs-narrow"
          />
        </div>
        
        <div>
          <p class="cdr-docs-note">Round (token)</p>
          <CdrImg 
            src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
            alt="Round" 
            radius="round"
            ratio="1/1"
            class="cdr-docs-width-300"
          />
        </div>
        
        <div>
          <p class="cdr-docs-note">Custom (33%)</p>
          <CdrImg 
            src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
            alt="Custom radius" 
            radius="33%"
            class="cdr-docs-narrow"
          />
        </div>
      </div>
    `,
  }),
};

export const Combined: Story = {
  render: () => ({
    components: { CdrImg },
    template: `
      <div class="story-spacing story-spacing--vertical">
        <div>
          <p class="cdr-docs-note">
            Square aspect ratio + Round border + Cover fit
          </p>
          <CdrImg 
            src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
            alt="Combined properties" 
            ratio="1/1"
            fit="cover"
            radius="round"
            position="center"
            class="cdr-docs-width-300"
          />
        </div>
        
        <div>
          <p class="cdr-docs-note">
            16:9 aspect ratio + Soft border + Cover fit + Top position
          </p>
          <CdrImg 
            src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
            alt="Combined properties" 
            ratio="16/9"
            fit="cover"
            radius="soft"
            position="top"
            class="cdr-docs-wide"
          />
        </div>
      </div>
    `,
  }),
};

export const ResponsiveImage: Story = {
  render: () => ({
    components: { CdrImg },
    template: `
      <div>
        <p class="cdr-docs-note cdr-docs-note--block">
          This image uses srcset for responsive loading. The browser will choose the appropriate size.
        </p>
        <CdrImg 
          src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
          srcset="
            https://www.rei.com/dam/gerlach_090622_0135_web_sm.jpeg?t=ea16by9md 400w,
            https://www.rei.com/dam/gerlach_090622_0135_web_md.jpeg?t=ea16by9md 800w,
            https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md 1200w
          "
          sizes="(max-width: 600px) 400px, (max-width: 1000px) 800px, 1200px"
          alt="Responsive image" 
          ratio="16/9"
          class="cdr-docs-fluid"
        />
      </div>
    `,
  }),
};

export const LazyLoading: Story = {
  render: () => ({
    components: { CdrImg },
    template: `
      <div>
        <p class="cdr-docs-note cdr-docs-note--block">
          This image uses lazy loading. It will only load when it comes into the viewport.
        </p>
        <div class="cdr-docs-stage-full">
          <p>Scroll down to see the lazy-loaded image</p>
        </div>
        <CdrImg 
          src="https://www.rei.com/dam/gerlach_090622_0135_web_lg.jpeg?t=ea16by9md" 
          alt="Lazy loaded image" 
          loading="lazy"
          ratio="16/9"
          class="cdr-docs-wide"
        />
      </div>
    `,
  }),
};
