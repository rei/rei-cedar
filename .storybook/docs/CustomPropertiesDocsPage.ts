import React from 'react';
import { Description, Stories, Title } from '@storybook/addon-docs/blocks';

/**
 * Docs page for the per-component "Custom properties" entries.
 *
 * Follows the standard docs contract: title, lede (the component description
 * set in each page's `parameters.docs.description.component`), then every story
 * under its own heading — Reference first, then How it works. The default
 * Storybook page adds the component's props/slots table and repeats the first
 * story, neither of which belongs on a page about CSS custom properties.
 *
 * Live overrides are not this page's job: the Design tab on the component's own
 * stories handles them, so the page stays a pure reference.
 *
 * Written with createElement rather than JSX because this Storybook build does
 * not enable JSX for .storybook TypeScript files.
 */
export default function CustomPropertiesDocsPage() {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(Title),
    React.createElement(Description),
    // `title: null` suppresses the block's own "Stories" heading; the page's
    // section headings are the story names, so a bare "Stories" heading would
    // be an orphan. A non-string title is rendered as-is, so an empty fragment
    // removes the heading.
    React.createElement(Stories, {
      title: React.createElement(React.Fragment),
      includePrimary: true,
    }),
  );
}
