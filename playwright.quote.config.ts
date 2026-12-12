import { defineConfig, devices } from '@playwright/test';

/**
 * Browser evidence for the CdrQuote Figma v9 mapping. The default Playwright
 * config targets the Cedar dev server, so this suite uses its own Storybook
 * webServer and is excluded there.
 */
const storybookPort = process.env.STORYBOOK_PORT ?? '6007';
const storybookUrl = process.env.STORYBOOK_URL ?? `http://127.0.0.1:${storybookPort}`;

export default defineConfig({
  testDir: './test/playwright',
  testMatch: '**/quote.spec.ts',
  reporter: 'list',
  timeout: 60_000,
  fullyParallel: true,
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], baseURL: storybookUrl },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], baseURL: storybookUrl },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], baseURL: storybookUrl },
    },
  ],
  webServer: {
    command: `pnpm exec storybook dev -p ${storybookPort} --ci`,
    url: `${storybookUrl}/iframe.html`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    stdout: 'pipe',
  },
});
