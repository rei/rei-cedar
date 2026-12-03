import React from 'react';
import { releaseNotesData } from '../generated/release-notes.generated';
import { markdownToHtml } from './markdown-to-html';

// Manager-frame React styles. The manager does not load cdr-reset (root is
// 16px), so px values are correct here; keep this the only place the addon
// hardcodes chrome values.
const panelStyle: React.CSSProperties = {
  padding: '16px 20px',
  fontFamily: 'Graphik, "Graphik fallback", "Helvetica Neue", sans-serif',
  lineHeight: 1.5,
};

// Manager-frame React styles. The manager root is 16px (not the 10px
// cdr-reset), so px values are the correct unit here; colors come from Cedar
// CSS variables because manager.ts imports @rei/cdr-tokens/css.
const mutedStyle: React.CSSProperties = {
  marginTop: '16px',
  color: 'var(--cdr-color-text-secondary)',
  fontSize: '12px',
};

// Manager-frame styles. The manager root is 16px (not the 10px cdr-reset), so
// px values are the correct unit here; colors come from Cedar CSS variables
// because manager.ts imports @rei/cdr-tokens/css.
const contentStyleSheet = `
.release-notes-panel h1,
.release-notes-panel h2,
.release-notes-panel h3,
.release-notes-panel h4,
.release-notes-panel h5 {
  font-family: Stuart, "Stuart fallback", Georgia, serif;
  color: var(--cdr-color-background-brand-spruce);
  line-height: 1.25;
}
.release-notes-panel h2 {
  border-top: 1px solid var(--cdr-color-background-secondary);
  padding-top: 12px;
  margin-top: 24px;
}
.release-notes-panel pre {
  background: var(--cdr-color-background-secondary);
  border: 1px solid var(--cdr-color-background-secondary);
  border-radius: 8px;
  padding: 10px;
  overflow-x: auto;
}
.release-notes-panel code {
  background: var(--cdr-color-background-secondary);
  border: 1px solid var(--cdr-color-background-secondary);
  border-radius: 4px;
  padding: 0 4px;
  font-family: Pressura, monospace;
}
.release-notes-panel table {
  width: 100%;
  border-collapse: collapse;
  margin: 10px 0;
}
.release-notes-panel th,
.release-notes-panel td {
  text-align: left;
  border: 1px solid var(--cdr-color-background-secondary);
  padding: 8px;
}
.release-notes-panel th {
  background: var(--cdr-color-background-secondary);
}
.release-notes-panel .copy-chip {
  display: inline-block;
  margin: 6px 0 12px;
  padding: 2px 8px;
  border-radius: var(--cdr-radius-round);
  background: var(--cdr-color-background-secondary);
  border: 1px solid var(--cdr-color-border-primary);
  color: var(--cdr-color-text-primary);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
}
`;

export function ReleaseNotesPanel(): React.ReactElement {
  const html = markdownToHtml(releaseNotesData.markdown);

  return React.createElement('section', { style: panelStyle }, [
    React.createElement('style', { key: 'panel-style-sheet' }, contentStyleSheet),
    React.createElement('div', {
      key: 'content',
      className: 'release-notes-panel',
      dangerouslySetInnerHTML: { __html: html },
    }),
    React.createElement(
      'div',
      { key: 'meta', style: mutedStyle },
      [
        `Selected file: ${releaseNotesData.selectedFile}`,
        `Available notes: ${releaseNotesData.availableFiles.length}`,
        `Changed files: ${releaseNotesData.changedFiles.length}`,
        `Generated: ${releaseNotesData.generatedAt}`,
      ].join(' | '),
    ),
  ]);
}
