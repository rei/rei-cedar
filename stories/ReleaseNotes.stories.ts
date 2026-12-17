import type { Meta, StoryObj } from '@storybook/vue3';
import { defineComponent, h } from 'vue';
import { releaseNotesData } from '../.storybook/generated/release-notes.generated';
import { markdownToHtml } from '../.storybook/release-notes/markdown-to-html';

const meta: Meta = {
  title: 'Release Notes',
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
    actions: { disable: true },
  },
};

export default meta;

// Helper to create a story for a release note
const createReleaseNoteStory = (version: string, markdown: string): StoryObj => ({
  name: version,
  render: () => {
    const html = markdownToHtml(markdown);
    const ReleaseNotesView = defineComponent({
      name: 'ReleaseNotesView',
      setup() {
        return () =>
          h('div', {
            class: 'docs-page cdr-doc-content',
            innerHTML: `
              <article>
                ${html}
                <p class="release-notes-meta">Cedar is supported one major version back from the current release. For questions or help upgrading, reach out in the <strong>#cedar-user-support</strong> Slack channel.</p>
              </article>
            `,
          });
      },
    });
    return ReleaseNotesView;
  },
});

// Files are sorted oldest-first, so later entries win when versions collide.
const releaseNotesByVersion = new Map(
  releaseNotesData.allReleaseNotes.map((note) => [note.version, note]),
);

const getReleaseNote = (version: string): string =>
  releaseNotesByVersion.get(version)?.markdown ?? '';

// Export each version already present in releaseNotes/ as a named story.
export const V17_1_1: StoryObj = createReleaseNoteStory(
  '17.1.1-rc.1',
  getReleaseNote('17.1.1-rc.1'),
);

export const V17_0_0: StoryObj = createReleaseNoteStory('17.0.0', getReleaseNote('17.0.0'));

V17_1_1.storyName = '17.1.1-rc.1';
V17_0_0.storyName = '17.0.0';
