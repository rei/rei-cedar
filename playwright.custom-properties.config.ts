import { defineConfig, devices } from '@playwright/test';

/**
 * Browser evidence for the per-component "Custom properties" Storybook pages.
 * The default Playwright config ignores this directory because it needs a
 * Storybook server, not the Cedar dev server.
 */
export default defineConfig({
  testDir: './test/playwright/custom-properties',
  reporter: 'list',
  timeout: 60_000,
  fullyParallel: true,
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://127.0.0.1:6007' },
    },
  ],
  webServer: {
    command: 'pnpm exec storybook dev -p 6007 --ci',
    url: 'http://127.0.0.1:6007/iframe.html',
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    stdout: 'pipe',
  },
});
