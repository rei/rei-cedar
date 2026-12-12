import { devices } from '@playwright/test';

/**
 * Shared Playwright config for Storybook-backed suites.
 *
 * The default Playwright config targets the Cedar dev server; suites that
 * need rendered Storybook pages each get a config built from this factory so
 * the server, base URL, browser, and timings are defined exactly once. Each
 * config file becomes one line:
 *
 *   export default defineConfig(storybookPlaywrightConfig('./test/<suite>'));
 */
export const STORYBOOK_BASE_URL = 'http://127.0.0.1:6007';

export function storybookPlaywrightConfig(testDir: string) {
  return {
    testDir,
    reporter: 'list',
    timeout: 60_000,
    fullyParallel: true,
    projects: [
      {
        name: 'chromium',
        use: { ...devices['Desktop Chrome'], baseURL: STORYBOOK_BASE_URL },
      },
    ],
    webServer: {
      command: 'pnpm exec storybook dev -p 6007 --ci',
      url: `${STORYBOOK_BASE_URL}/iframe.html`,
      reuseExistingServer: !process.env.CI,
      timeout: 180_000,
      stdout: 'pipe',
    },
  };
}
