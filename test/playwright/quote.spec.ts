import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const storybookUrl = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007';

for (const width of [320, 375, 768, 1280, 1920]) {
  test(`inline quote stays in its sentence at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${storybookUrl}/iframe.html?id=components-quote--inline-quote&viewMode=story`);
    const quote = page.locator('q');
    await expect(quote).toBeVisible();
    await expect(quote.locator('p')).toHaveCount(0);
    await expect(quote).toHaveCSS('display', 'inline');
    await expect(quote).toHaveCSS('padding', '0px');
    await expect(quote.locator('span')).toHaveCSS('display', 'inline');
    await expect(quote.locator('cite')).toHaveCSS('display', 'inline');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    const audit = await new AxeBuilder({ page })
      .include('#storybook-root')
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .analyze();
    expect(audit.violations).toEqual([]);
  });
}

test('quote body uses semantic text and preserves the scoped override', async ({ page }) => {
  await page.goto(`${storybookUrl}/iframe.html?id=components-quote--default&viewMode=story`);
  const summary = page.locator('blockquote > p');
  await expect(summary).toBeVisible();
  const colors = await summary.evaluate((element) => {
    const probe = document.createElement('span');
    probe.style.color = 'var(--cdr-text-neutral-prominent)';
    element.append(probe);
    const result = {
      actual: getComputedStyle(element).color,
      expected: getComputedStyle(probe).color,
    };
    probe.remove();
    return result;
  });
  expect(colors.actual).toBe(colors.expected);
  await page.locator('blockquote').evaluate((element) => {
    element.style.setProperty('--cdr-quote-content-text-color', '#123456');
  });
  await expect(summary).toHaveCSS('color', 'rgb(18, 52, 86)');
});
