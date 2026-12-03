import { defineConfig } from '@playwright/test';

import { storybookPlaywrightConfig } from './test/storybook-playwright';

/**
 * Browser evidence for the per-component "Custom properties" Storybook pages.
 * The default Playwright config ignores this directory because it needs a
 * Storybook server, not the Cedar dev server.
 */
export default defineConfig(storybookPlaywrightConfig('./test/playwright/custom-properties'));
