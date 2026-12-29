import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Input on the kitchen sink dev page (src/dev/KitchenSink.vue renders every
// component's examples, including src/components/input/examples/Inputs.vue).
// Colors are the Figma input component values, reconciled with design's 2026-12-25
// semantic-token exploration (docs/figma/mapping/input.md); tokens resolve to oklch() in the
// browser, so both sides are painted onto a canvas and compared as sRGB.
const SINK = 'http://localhost:3000/rei-cedar/#/kitchen-sink';
const SECTION = '.kitchen-sink-section:has(#required-with-icon)';

const toRgb = (page: Page, color: string) =>
  page.evaluate((value) => {
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 1, 1);
    ctx.fillStyle = value;
    ctx.fillRect(0, 0, 1, 1);
    return Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3));
  }, color);

const expectColor = async (page: Page, actual: string, hex: string) => {
  const [a, e] = [await toRgb(page, actual), await toRgb(page, hex)];
  a.forEach((channel, i) =>
    expect(Math.abs(channel - e[i]), `${actual} vs ${hex}`).toBeLessThanOrEqual(1),
  );
};

const openSink = async (page: Page, palette = 'default') => {
  await page.goto(`${SINK}?palette=${palette}`);
  await expect(page.locator(SECTION)).toBeVisible();
};

const style = (page: Page, selector: string) =>
  page.evaluate((sel) => {
    const root = document.querySelector(sel)!;
    const el = root.matches('input,textarea') ? root : root.querySelector('input,textarea')!;
    const c = getComputedStyle(el);
    return {
      color: c.color,
      fill: c.fill,
      background: c.backgroundColor,
      shadowColor: c.boxShadow.split(' 0px')[0],
    };
  }, selector);

test.describe('input on the kitchen sink', () => {
  test('rest and disabled fields match the Figma text, icon and border colors', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await openSink(page);

    const rest = await style(page, '#required-with-icon');
    await expectColor(page, rest.color, '#171613'); // typed text (--input-text-filled)
    await expectColor(page, rest.fill, '#8E887D'); // rest icon (control icon neutral-prominent)
    await expectColor(page, rest.shadowColor, '#8E887D'); // --input-border

    await expectColor(page, rest.background, 'rgba(244, 240, 230, 0.149)'); // natural-faint, translucent

    await page.locator('#required-with-icon').focus();
    await expect
      .poll(async () => (await style(page, '#required-with-icon')).shadowColor)
      .not.toBe(rest.shadowColor);
    const focused = await style(page, '#required-with-icon');
    await expectColor(page, focused.shadowColor, '#171613'); // 2px neutral-intense ring
    await expectColor(page, focused.background, '#F1F0ED'); // selection neutral-subtle

    const disabled = await style(page, '[data-backstop="input-disabled"]');
    await expectColor(page, disabled.background, '#FCFCFB'); // neutral-faint (warm-grey-010)
    await expectColor(page, disabled.color, '#B4AFA6'); // disabled value text
    await expectColor(page, disabled.shadowColor, '#CECAC3'); // disabled border (neutral-faint)
  });

  test('in-field buttons are boxed and darken on hover', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await openSink(page);
    // "Form with Two Buttons" has a map button and a close button inside the field.
    const buttons = page.locator('[class*="cdr-input-wrap"]:has(#form-example) .cdr-input__button');
    const close = buttons.nth(1);
    await close.scrollIntoViewIfNeeded();
    const read = () =>
      close.evaluate((el) => {
        const c = getComputedStyle(el);
        return { background: c.backgroundColor, shadow: c.boxShadow.split(' 0px')[0] };
      });
    const rest = await read();
    await expectColor(page, rest.background, '#F7F7F5'); // control surface neutral-subtle
    await expectColor(page, rest.shadow, '#8E887D'); // control border neutral
    await close.hover();
    await page.waitForTimeout(400); // CdrButton transitions its shadow
    await expectColor(page, (await read()).shadow, '#4C473E'); // control border neutral-bold
    const [map, closeBox] = await buttons.evaluateAll((els) =>
      els.map((el) => el.getBoundingClientRect()),
    );
    expect(closeBox.left - map.right).toBe(-1); // one shared border
  });

  for (const width of [375, 768, 1280, 1920]) {
    test(`the input fields and labels stay inside the viewport at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await openSink(page);
      // Other kitchen-sink sections overflow narrow screens on their own, so this
      // checks the Input section's own elements rather than the page width.
      const result = await page.evaluate((sel) => {
        const section = document.querySelector(sel) as HTMLElement;
        const limit = document.documentElement.clientWidth + 0.5;
        const visible = [...section.querySelectorAll('input, textarea, label')].filter(
          (el) => (el as HTMLElement).offsetParent !== null,
        );
        return {
          section: section.scrollWidth - section.clientWidth,
          count: visible.length,
          outside: visible
            .filter((el) => el.getBoundingClientRect().right > limit)
            .map((el) => el.tagName + ':' + (el.textContent || el.id).trim().slice(0, 30)),
        };
      }, SECTION);
      expect(result.count).toBeGreaterThan(10);
      expect(result.section).toBeLessThanOrEqual(0);
      expect(result.outside).toEqual([]);
    });
  }

  for (const palette of ['default', 'sandstone']) {
    test(`input examples have no accessibility violations (${palette} palette)`, async ({
      page,
    }) => {
      await openSink(page, palette);
      const results = await new AxeBuilder({ page })
        .include(SECTION)
        .withTags(['wcag2a', 'wcag2aa', 'wcag22a', 'wcag22aa', 'best-practice'])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
});
