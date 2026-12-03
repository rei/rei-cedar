import { defineConfig, devices } from '@playwright/test';

/**
 * Browser evidence for the Foundations documentation page and the Storybook
 * navigation order. The default Playwright config targets the Cedar dev
 * server, so this suite uses its own Storybook webServer and lives outside
 * test/playwright/.
 */
export default defineConfig({
  testDir: './test/storybook-foundations',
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
