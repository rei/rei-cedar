import { defineConfig } from '@playwright/test';

import { storybookPlaywrightConfig } from './test/storybook-playwright';

/** Browser evidence for the "Guides" Storybook pages. */
export default defineConfig(storybookPlaywrightConfig('./test/storybook-guides'));
