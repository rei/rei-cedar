import { test, expect } from '@playwright/test';

const storybookUrl = process.env.STORYBOOK_URL ?? 'http://localhost:6006';
const variants = ['default', 'info', 'warning', 'success', 'error'];

for (const width of [375, 768, 1280]) {
  test(`banner status icons at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 800 });
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(`${storybookUrl}/iframe.html?id=components-banner--all-types&viewMode=story`);

    for (const variant of variants) {
      const banner = page.locator(`[class*="cdr-banner--${variant}_"]`);
      const icon = banner.locator('[class*="cdr-banner__icon-left_"] svg');
      await expect(icon).toBeVisible();
      await expect(icon).toHaveCSS('width', '20px');
      await expect(icon).toHaveCSS('height', '20px');
      const colors = await icon.evaluate(
        (element, status) => {
          const resolved = document.createElement('span');
          resolved.style.color = `var(--cdr-feedback-icon-${status})`;
          element.parentElement!.append(resolved);
          const colors = {
            fill: getComputedStyle(element).fill,
            expected: getComputedStyle(resolved).color,
          };
          resolved.remove();
          return colors;
        },
        variant === 'default' ? 'natural' : variant,
      );
      expect(colors.fill).toBe(colors.expected);
    }

    await expect(page.locator('[class*="cdr-banner--default_"] path')).toHaveAttribute(
      'd',
      /M12 2c5\.523/,
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
    expect(errors).toEqual([]);
    await page.screenshot({ path: testInfo.outputPath(`banner-${width}.png`), fullPage: true });
  });

  test(`Figma banner examples at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 1000 });
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(
      `${storybookUrl}/iframe.html?id=components-banner--figma-examples&viewMode=story`,
    );
    await expect(page.locator('#banner-examples strong')).toHaveCount(30);
    await expect(page.locator('[class*="cdr-banner__message-body_"]')).toHaveCount(10);
    await expect(page.locator('[class*="cdr-banner__message-body_"] a')).toHaveCount(10);
    await expect(page.locator('#banner-examples strong').first()).toHaveCSS('font-weight', '500');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await page.screenshot({
      path: testInfo.outputPath(`figma-examples-${width}.png`),
      fullPage: true,
    });

    const info = page.getByRole('link', {
      name: 'More information about info banner 1',
      exact: true,
    });
    await info.focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#banner-details-info4$/);
    await expect(page.locator('#banner-details-info4')).toBeInViewport();

    const dismiss = page.getByRole('button', { name: 'Dismiss info banner 2', exact: true });
    await dismiss.focus();
    await page.keyboard.press('Space');
    await expect(dismiss).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test(`kitchen-sink banner variations at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('http://localhost:3000/rei-cedar/#/kitchen-sink');
    const examples = page.getByRole('region', { name: 'Banner', exact: true });
    await expect(examples.locator('[data-banner-example]')).toHaveCount(80);
    await expect(examples.getByText('This is the legacy banner API example')).toHaveCount(0);
    await expect(examples.locator('[class*="cdr-banner__icon-left_"]')).toHaveCount(40);
    await expect(examples.locator('[class*="cdr-banner__message-body_"]')).toHaveCount(40);
    await expect(examples.locator('[class*="cdr-banner__info-action_"]')).toHaveCount(40);
    const messages = examples.locator('[class*="cdr-banner__message_"]');
    await expect(messages).toHaveCount(80);
    await expect(messages.first().locator('strong')).toHaveCSS('font-weight', '500');
    await expect(messages.first()).toHaveCSS('font-weight', '400');
    await expect(messages).toHaveText(Array.from({ length: 80 }, () => /Praesent dapibus/));
    expect(await examples.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(
      true,
    );
    await examples
      .locator('[data-banner-example]')
      .first()
      .screenshot({ path: testInfo.outputPath(`kitchen-sink-banner-${width}.png`) });
    const dismiss = examples.getByRole('button', { name: 'Dismiss info banner 5', exact: true });
    await dismiss.focus();
    await page.keyboard.press('Space');
    await expect(examples.locator('[data-banner-example]')).toHaveCount(79);
    await examples.getByRole('button', { name: 'Reset banner examples', exact: true }).click();
    await expect(examples.locator('[data-banner-example]')).toHaveCount(80);
  });
}
