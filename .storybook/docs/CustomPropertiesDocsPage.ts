import React from 'react';
import { Primary, Stories, Title } from '@storybook/addon-docs/blocks';

/**
 * Docs page for the per-component "Custom properties" entries.
 *
 * The default Storybook docs page adds the component's props/slots table and
 * repeats the first story (Primary + Stories). Neither belongs on a page about
 * CSS custom properties, so render the title, the Overview canvas once, and
 * then the remaining stories with their headings.
 *
 * Written with createElement rather than JSX because this Storybook build does
 * not enable JSX for .storybook TypeScript files.
 */
export default function CustomPropertiesDocsPage() {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(Title),
    React.createElement(Primary),
    React.createElement(Stories, {
      includePrimary: false,
      title: 'Live playground and reference',
    }),
  );
}
