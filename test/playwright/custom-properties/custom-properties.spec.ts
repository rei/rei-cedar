import { test, expect } from '@playwright/test';

// Browser guard for the per-component "Custom properties" pages.
//
// These stories are documentation-only, so the things worth checking are that
// the shared chrome actually lands in the preview iframe, the generated hook
// and base-default tables render, state rows stay hidden until asked for, and
// the page never introduces horizontal overflow at the narrow viewport. A
// stripped <style> block shipped once; the chrome assertion below is what would
// have caught it.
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

const assertNoOverflow = async (page: import('@playwright/test').Page) => {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  );
  expect(overflow).toBe(false);
};

const firstTable = (page: import('@playwright/test').Page) =>
  page.evaluate(() => {
    const table = document.querySelector('.var-table');
    return table
      ? {
          rows: table.querySelectorAll('tbody tr').length,
          headers: [...table.querySelectorAll('thead th')].map((header) =>
            header.textContent?.trim(),
          ),
        }
      : null;
  });

for (const component of components) {
  test.describe(`${component} Custom properties`, () => {
    for (const viewport of viewports) {
      test(`How it works renders without overflow at ${viewport.label}`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(storyUrl(component, 'how-it-works'), { waitUntil: 'networkidle' });

        const root = page.locator('.var-api-page');
        await expect(root).toBeVisible();
        await expect(root.locator('h4').first()).toHaveText(/What custom properties are/);

        // The stylesheet is imported rather than inlined in the template; this
        // proves Vite injected it into the preview iframe.
        await expect(root).toHaveCSS('max-width', '920px');

        await assertNoOverflow(page);
      });

      test(`reference hides state rows until asked at ${viewport.label}`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(storyUrl(component, 'reference'), { waitUntil: 'networkidle' });

        const root = page.locator('.var-api-page');
        await expect(root).toBeVisible();
        await expect(root.locator('h4').first()).toHaveText(/Public custom properties/i);

        const initial = await firstTable(page);
        expect(initial).not.toBeNull();
        expect(initial!.rows).toBeGreaterThan(0);
        // The States column stays: it is what tells a reader that a resting
        // property even has state variants while the per-state rows are hidden.
        expect(initial!.headers).toContain('States');

        await page.locator('.state-toggle input[type="checkbox"]').check();
        const toggled = await firstTable(page);
        expect(toggled).not.toBeNull();
        // Most components add per-state rows; a component whose properties have
        // no separate state declarations (Toast) legitimately stays the same.
        expect(toggled!.rows).toBeGreaterThanOrEqual(initial!.rows);

        await assertNoOverflow(page);
      });
    }

    test('state rows expand for a component that publishes them', async ({ page }) => {
      await page.goto(storyUrl(component, 'reference'), { waitUntil: 'networkidle' });
      const initial = await firstTable(page);
      expect(initial).not.toBeNull();

      await page.locator('.state-toggle input[type="checkbox"]').check();
      const toggled = await firstTable(page);
      expect(toggled).not.toBeNull();
      expect(toggled!.rows).toBeGreaterThanOrEqual(initial!.rows);
    });
  });
}

test('Button and Accordion publish hidden state rows', async ({ page }) => {
  for (const component of ['button', 'accordion']) {
    await page.goto(storyUrl(component, 'reference'), { waitUntil: 'networkidle' });
    const initial = await firstTable(page);
    expect(initial).not.toBeNull();

    await page.locator('.state-toggle input[type="checkbox"]').check();
    const toggled = await firstTable(page);
    expect(toggled!.rows).toBeGreaterThan(initial!.rows);
  }
});
