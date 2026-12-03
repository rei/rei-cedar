import { test, expect } from '@playwright/test';

// Browser guard for the "Guides" documentation stories.
//
// These pages are static documentation rendered inside Storybook's preview
// iframe, so the checks are: the page mounts, the expected heading is present,
// no placeholder text ships, and the page does not scroll horizontally at any
// supported viewport. Run with:
//   pnpm exec playwright test --config playwright.guides.config.ts --project=chromium

const guides = [
  {
    id: 'guides-using-tokens--overview',
    heading: 'Using Tokens with Cedar Components',
  },
  {
    id: 'guides-component-token-contracts--overview',
    heading: 'Component Token Contracts',
  },
  {
    id: 'guides-migrating-custom-properties--overview',
    heading: 'Migrating to Cedar Custom Properties',
  },
];

const viewports = [
  { label: '375x812', width: 375, height: 812 },
  { label: '768x1024', width: 768, height: 1024 },
  { label: '1280x800', width: 1280, height: 800 },
  { label: '1920x1080', width: 1920, height: 1080 },
];

for (const guide of guides) {
  test.describe(guide.heading, () => {
    for (const viewport of viewports) {
      test(`renders without overflow at ${viewport.label}`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(`/iframe.html?id=${guide.id}&viewMode=story`, {
          waitUntil: 'networkidle',
        });

        const article = page.locator('.docs-page article');
        await expect(article).toBeVisible();
        await expect(article.locator('h1')).toHaveText(guide.heading);

        await expect(article).not.toContainText(/TODO|Pending|placeholder/i);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        );
        expect(overflow).toBe(false);
      });
    }
  });
}

test('migration guide maps real custom properties', async ({ page }) => {
  await page.goto('/iframe.html?id=guides-migrating-custom-properties--overview&viewMode=story', {
    waitUntil: 'networkidle',
  });

  const article = page.locator('.docs-page article');
  await expect(article.locator('table tbody tr')).toHaveCount(7);
  await expect(article).toContainText('--cdr-button-surface');
  await expect(article).toContainText('--cdr-banner-info-surface');
  await expect(article).toContainText('--cdr-toast-surface');
});
