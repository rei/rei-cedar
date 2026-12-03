import { defineConfig } from '@playwright/test';

import { storybookPlaywrightConfig } from './test/storybook-playwright';

/**
 * Browser evidence for the Foundations documentation page and the Storybook
 * navigation order.
 */
export default defineConfig(storybookPlaywrightConfig('./test/storybook-foundations'));
