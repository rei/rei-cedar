import { test, expect } from '@playwright/test';

// Browser guard for the Foundations documentation page and the Storybook
// navigation IA. The 2026-11-24 content-design assessment settled a
// component-first nav order (Introduction → Release Notes → Foundations →
// Guides → Components); .storybook/preview.ts documents the rationale and this
// suite pins the rendered result so the order cannot drift silently.
//
// Run with: pnpm exec playwright test --config playwright.foundations.config.ts

const viewports = [
  { label: '375x812', width: 375, height: 812 },
  { label: '768x1024', width: 768, height: 1024 },
  { label: '1280x800', width: 1280, height: 800 },
  { label: '1920x1080', width: 1920, height: 1080 },
];

const NAV_ORDER = ['introduction', 'release-notes', 'foundations', 'guides', 'components'];

for (const viewport of viewports) {
  test(`Foundations overview renders without overflow at ${viewport.label}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/iframe.html?id=foundations-overview--docs&viewMode=docs', {
      waitUntil: 'networkidle',
    });

    const heading = page.getByRole('heading', { level: 1, name: 'Cedar Foundations' });
    await expect(heading).toBeVisible();

    const body = page.locator('body');
    await expect(body).toContainText('docs/FOUNDATIONS.md');
    await expect(body).toContainText('0.1.1-DRAFT');
    // No internal tracker path may leak into consumer-facing copy.
    await expect(body).not.toContainText('docs/tickets/');
    // The planned-sections table cites the doc by section.
    await expect(body).toContainText('Drafted — §1.4');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflow).toBe(false);
  });
}

test('sidebar follows the component-first navigation order', async ({ page }) => {
  await page.goto('/?path=/docs/foundations-overview--docs', { waitUntil: 'networkidle' });

  const sidebar = page.locator('[data-item-id]');
  await sidebar.first().waitFor({ state: 'visible', timeout: 30_000 });

  const ids = await sidebar.evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute('data-item-id') ?? ''),
  );

  // Top-level sections appear in index.json as "<name>--docs" or own the
  // stories under them; compare the first occurrence of each expected root.
  const positions = NAV_ORDER.map((root) =>
    ids.findIndex((id) => id.toLowerCase().startsWith(root)),
  );
  for (const [index, position] of positions.entries()) {
    expect(
      positions[index],
      `expected a "${NAV_ORDER[index]}" entry in the sidebar`,
    ).toBeGreaterThan(-1);
  }
  const sorted = [...positions].sort((a, b) => a - b);
  expect(positions).toEqual(sorted);
});
