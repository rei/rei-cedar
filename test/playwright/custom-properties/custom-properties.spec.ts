import { test, expect } from '@playwright/test';

// Browser guard for the per-component "Custom properties" pages.
//
// These stories are documentation-only, so the things worth checking are that
// the shared chrome actually lands in the preview iframe, the generated hook
// and base-default tables render, and the page never introduces horizontal
// overflow at the narrow viewport. A stripped <style> block shipped once; the
// chrome assertion below is what would have caught it.
//
// Run with: pnpm exec playwright test --config playwright.custom-properties.config.ts

const components = [
  'accordion',
  'banner',
  'button',
  'caption',
  'card',
  'checkbox',
  'input',
  'link',
  'pagination',
  'radio',
  'select',
  'switch',
  'toast',
];

const viewports = [
  { label: '375x812', width: 375, height: 812 },
  { label: '768x1024', width: 768, height: 1024 },
  { label: '1280x800', width: 1280, height: 800 },
  { label: '1920x1080', width: 1920, height: 1080 },
];

const storyUrl = (component: string, story: string) =>
  `/iframe.html?id=components-${component}-custom-properties--${story}&viewMode=story`;

for (const component of components) {
  test.describe(`${component} Custom properties`, () => {
    for (const viewport of viewports) {
      test(`overview renders without overflow at ${viewport.label}`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(storyUrl(component, 'overview'), { waitUntil: 'networkidle' });

        const root = page.locator('.var-api-page');
        await expect(root).toBeVisible();
        await expect(root.locator('h2').first()).toHaveText(/What custom properties are/);

        // The stylesheet is imported rather than inlined in the template; this
        // proves Vite injected it into the preview iframe.
        await expect(root).toHaveCSS('max-width', '920px');

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        );
        expect(overflow).toBe(false);
      });

      test(`reference tables and state toggle work at ${viewport.label}`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(storyUrl(component, 'reference'), { waitUntil: 'networkidle' });

        const root = page.locator('.var-api-page');
        await expect(root).toBeVisible();
        // Older pages title the section "Public custom properties"; newer ones
        // just "Custom properties". Both shapes must keep rendering a table.
        await expect(root.locator('h2').first()).toHaveText(/custom properties/i);

        const visibleTable = () =>
          page.evaluate(() => {
            const table = [...document.querySelectorAll('.var-table')].find(
              (node) => node.getClientRects().length > 0,
            );
            return table
              ? {
                  rows: table.querySelectorAll('tbody tr').length,
                  headers: [...table.querySelectorAll('thead th')].map((header) =>
                    header.textContent?.trim(),
                  ),
                }
              : null;
          });

        const initial = await visibleTable();
        expect(initial).not.toBeNull();
        expect(initial!.rows).toBeGreaterThan(0);

        // Two valid DOM shapes ship today: paired v-show tables that render the
        // state column by default, and a single reactive table that hides it
        // behind the toggle. Whichever shape a page uses, the toggle must flip
        // the presence of the "States" column.
        const hadStates = initial!.headers.includes('States');

        await page.locator('.state-toggle input[type="checkbox"]').click();
        const toggled = await visibleTable();
        expect(toggled).not.toBeNull();
        expect(toggled!.headers.includes('States')).toBe(!hadStates);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        );
        expect(overflow).toBe(false);
      });
    }
  });
}
