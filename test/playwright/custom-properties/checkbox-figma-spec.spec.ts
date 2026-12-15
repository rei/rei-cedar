import { test, expect } from '@playwright/test';

// Row geometry from the Figma cdr-checkbox spec (Size x Spacing variants):
// default rows are 34/38/38px and compact rows 26/30/30px for small/medium/large,
// with a 16/16/20px figure centered in the row and an 8px gap to the label.
const STORY = 'components-checkbox--checked';
const cases = [
  ['small', false, 34, 16],
  ['medium', false, 38, 16],
  ['large', false, 38, 20],
  ['small', true, 26, 16],
  ['medium', true, 30, 16],
  ['large', true, 30, 20],
] as const;

for (const [size, compact, rowHeight, figure] of cases) {
  test(`Checkbox ${size} ${
    compact ? 'compact' : 'default'
  } matches the Figma row geometry`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${STORY}&viewMode=story`, { waitUntil: 'load' });
    await page.locator('label').first().waitFor();
    await page.evaluate(
      ({ id, args }) =>
        (window as any).__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', {
          storyId: id,
          updatedArgs: args,
        }),
      { id: STORY, args: { size, compact } },
    );
    await expect
      .poll(() =>
        page.evaluate(() => document.querySelector('label')!.getBoundingClientRect().height),
      )
      .toBe(rowHeight);

    const geometry = await page.evaluate(() => {
      const label = document.querySelector('label')!;
      const figureEl = label.querySelector('[class*="cdr-label-wrapper__figure"]')!;
      const content = label.querySelector('[class*="cdr-label-wrapper__content"]')!;
      const l = label.getBoundingClientRect();
      const f = figureEl.getBoundingClientRect();
      const c = content.getBoundingClientRect();
      return {
        width: f.width,
        radius: getComputedStyle(figureEl).borderRadius,
        topGap: f.top - l.top,
        bottomGap: l.bottom - f.bottom,
        gap: c.left - f.right,
        paddingRight: getComputedStyle(label).paddingRight,
      };
    });
    expect(geometry.width).toBe(figure);
    expect(geometry.radius).toBe('4px');
    expect(geometry.topGap).toBe(geometry.bottomGap);
    expect(geometry.gap).toBe(8);
    expect(geometry.paddingRight).toBe('8px');
  });
}

for (const size of ['small', 'medium', 'large'] as const) {
  test(`Checkbox ${size} check mark stays centered when its size is overridden`, async ({
    page,
  }) => {
    await page.goto(`/iframe.html?id=${STORY}&viewMode=story`, { waitUntil: 'load' });
    await page.locator('label').first().waitFor();
    await page.evaluate(
      ({ id, args }) =>
        (window as any).__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', {
          storyId: id,
          updatedArgs: args,
        }),
      { id: STORY, args: { size } },
    );
    await page.evaluate(() => {
      const root = document.querySelector<HTMLElement>('[class*="cdr-checkbox_"]')!;
      root.style.setProperty('--cdr-checkbox-svg-width', '1.2rem');
      root.style.setProperty('--cdr-checkbox-svg-height', '1.2rem');
    });
    const offset = await page.evaluate(() => {
      const label = document.querySelector('label')!;
      const f = label
        .querySelector('[class*="cdr-label-wrapper__figure"]')!
        .getBoundingClientRect();
      const s = label.querySelector('svg')!.getBoundingClientRect();
      return {
        width: s.width,
        x: s.left + s.width / 2 - (f.left + f.width / 2),
        y: s.top + s.height / 2 - (f.top + f.height / 2),
      };
    });
    expect(offset.width).toBe(12);
    expect(Math.abs(offset.x)).toBeLessThan(0.01);
    expect(Math.abs(offset.y)).toBeLessThan(0.01);
  });
}
