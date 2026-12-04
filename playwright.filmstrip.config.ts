import { defineConfig } from '@playwright/test';

import { storybookPlaywrightConfig } from './test/storybook-playwright';

/** Browser evidence for the CdrFilmstrip Storybook stories. */
export default defineConfig(storybookPlaywrightConfig('./test/storybook-filmstrip'));
