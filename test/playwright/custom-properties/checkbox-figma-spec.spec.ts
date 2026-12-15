import { test, expect } from '@playwright/test';

// Row geometry from the Figma cdr-checkbox spec (Size x Spacing variants):
// default rows are 34/38/38px and compact rows 26/30/30px for small/medium/large,
// with a 16/16/20px figure centered in the row and an 8px gap to the label.
const STORY = 'components-checkbox--checked';
const cases = [
  ['small', '', 34, 16],
  ['medium', '', 38, 16],
  ['large', '', 38, 20],
  ['small', 'compact', 26, 16],
  ['medium', 'compact', 30, 16],
  ['large', 'compact', 30, 20],
] as const;

for (const [size, modifier, rowHeight, figure] of cases) {
  test(`Checkbox ${size} ${modifier || 'default'} matches the Figma row geometry`, async ({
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
      { id: STORY, args: { size, modifier } },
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
