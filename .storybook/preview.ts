import type { Preview } from '@storybook/vue3';
import { cedarTheme } from './cedar-theme';

// Import Cedar tokens CSS (provides CSS variables, including the semantic
// foundations)
import '@rei/cdr-tokens/css';

// Import Cedar styles
import '../src/styles/cdr-reset.scss';
import '../src/styles/cdr-fonts.scss';
import '../src/styles/cdr-palette.scss';

// Custom styles for Storybook
import './storybook.scss';
import './_content.scss';

// Apply Design panel overrides inside the preview iframe
import './design/designPreview';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      theme: cedarTheme,
      toc: false,
    },
    options: {
      // Navigation IA — component-first, on purpose.
      //
      // Cedar Storybook browses the *components that consume* the design
      // vocabulary; the Tokens Storybook browses the vocabulary itself. The
      // two surfaces therefore share vocabulary, not IA: token names and
      // taxonomy terms mean the same thing in both places, but the nav order
      // follows a component consumer's path — orient (Introduction), see what
      // changed (Release Notes), learn the rules (Foundations), learn the
      // override surface (Guides), then browse components.
      //
      // Decided 2026-11-17 in 015ee9b7c and re-affirmed by the 2026-11-24
      // content-design assessment in the rei-cedar-ops repo
      // (discovery/cedar-storybook-content-design-assessment.md, "Alignment
      // with Tokens Storybook" → "Shared vocabulary, not shared IA"). Do not
      // re-litigate without a dated decision replacing it.
      storySort: {
        order: ['Introduction', 'Release Notes', 'Foundations', 'Guides', 'Components'],
      },
    },
    backgrounds: {
      default: 'cedar-primary',
      values: [
        { name: 'cedar-light', value: '#fafbf9' },
        { name: 'cedar-primary', value: '#ffffff' },
        { name: 'cedar-secondary', value: '#f7f5f3' },
        { name: 'cedar-dark', value: '#2e2e2b' },
        { name: 'cedar-spruce', value: '#1f513f' },
        { name: 'cedar-sale', value: '#c7370f' },
      ],
    },
    viewport: {
      viewports: {
        xs: {
          name: 'Extra Small (xs)',
          styles: { width: '320px', height: '568px' },
        },
        sm: {
          name: 'Small (sm)',
          styles: { width: '768px', height: '1024px' },
        },
        md: {
          name: 'Medium (md)',
          styles: { width: '992px', height: '768px' },
        },
        lg: {
          name: 'Large (lg)',
          styles: { width: '1232px', height: '900px' },
        },
      },
    },
  },
  tags: ['autodocs'],
};

export default preview;
