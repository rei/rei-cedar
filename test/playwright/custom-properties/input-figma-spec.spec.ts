import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Input against the Figma input component export and design's 2026-12-25 semantic-token
// explorations for the primary and secondary backgrounds (docs/figma/mapping/input.md).
// Tokens resolve to oklch() in the browser, so both sides are painted onto a white canvas
// and compared as sRGB, within one unit per channel for rounding. Painting over white also
// lets the translucent primary rest surface be compared.
const toRgb = (page: Page, color: string) =>
  page.evaluate((value) => {
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 1, 1);
    ctx.fillStyle = value;
    ctx.fillRect(0, 0, 1, 1);
    return Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3));
  }, color);

const expectColor = async (page: Page, actual: string, expected: string) => {
  const [a, e] = [await toRgb(page, actual), await toRgb(page, expected)];
  a.forEach((channel, i) =>
    expect(Math.abs(channel - e[i]), `${actual} vs ${expected}`).toBeLessThanOrEqual(1),
  );
};

const openStory = async (page: Page, id: string) => {
  await page.goto(`/iframe.html?id=components-input--${id}&viewMode=story`, { waitUntil: 'load' });
  await page.locator('input, textarea').first().waitFor();
};

const styleOf = (field: Locator, pseudo?: string) =>
  field.evaluate((el, p) => {
    const c = getComputedStyle(el, p ?? null);
    return {
      color: c.color,
      fill: c.fill,
      background: c.backgroundColor,
      // The field draws its border as an inset box-shadow; the color comes first.
      shadowColor: c.boxShadow.split(' 0px')[0],
      shadow: c.boxShadow,
    };
  }, pseudo);

const fieldStyle = (page: Page, pseudo?: string) =>
  styleOf(page.locator('input, textarea').first(), pseudo);

// The `States` stories lay out placeholder fields (rest, active, disabled, error) in the
// first row and typed-value fields in the second. The first row carries data-state.
const stateField = (page: Page, kind: 'placeholder' | 'value', state: string) =>
  kind === 'placeholder'
    ? page.locator(`[data-state="${state}"] input`)
    : page.locator('input').nth(['rest', 'active', 'disabled', 'error'].indexOf(state) + 4);

const PRIMARY = { rest: 'rgba(244, 240, 230, 0.149)', active: '#F1F0ED', disabled: '#FCFCFB' };
const SECONDARY = { rest: '#FCFCFB', active: '#FFFFFF', disabled: '#FCFCFB' };

test('Input rest state matches the Figma typed text, icon and border', async ({ page }) => {
  await openStory(page, 'default');
  const field = await fieldStyle(page);
  await expectColor(page, field.color, '#171613'); // --input-text-filled
  // Figma's --input-icon-action is #605A4F, but design's exploration uses control icon
  // neutral-prominent for the rest icon; Input ships the latter (docs/figma/mapping/input.md).
  await expectColor(page, field.fill, '#8E887D');
  await expectColor(page, field.shadowColor, '#8E887D'); // --input-border
  await expectColor(page, field.background, PRIMARY.rest); // translucent natural-faint
});

test('Input placeholder matches Figma text-placeholder', async ({ page }) => {
  await openStory(page, 'with-placeholder');
  await expectColor(page, (await fieldStyle(page, '::placeholder')).color, '#746E63');
});

test('Input disabled placeholder matches Figma text-label-disabled', async ({ page }) => {
  const id = 'components-input--with-placeholder';
  await openStory(page, 'with-placeholder');
  await page.evaluate(
    ({ storyId }) =>
      (window as any).__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', {
        storyId,
        updatedArgs: { disabled: true },
      }),
    { storyId: id },
  );
  await expect(page.locator('input').first()).toBeDisabled();
  await expectColor(page, (await fieldStyle(page, '::placeholder')).color, '#B4AFA6');
});

test('Input disabled state matches Figma text, border and surface', async ({ page }) => {
  await openStory(page, 'disabled');
  const field = await fieldStyle(page);
  await expectColor(page, field.color, '#B4AFA6'); // disabled value text
  // Figma's component keeps the rest border (#8E887D) when disabled; design's exploration
  // uses control border neutral-faint, which Input ships.
  await expectColor(page, field.shadowColor, '#CECAC3');
  await expectColor(page, field.background, PRIMARY.disabled);
});

test('Input focus is the 2px neutral-intense ring on the selection neutral-subtle surface', async ({
  page,
}) => {
  await openStory(page, 'default');
  await page.locator('input').first().focus();
  // Figma draws the active border as 2px solid #171613 (--input-text-filled).
  await expect.poll(async () => (await fieldStyle(page)).shadow).toContain('2px inset');
  const field = await fieldStyle(page);
  await expectColor(page, field.shadowColor, '#171613');
  await expectColor(page, field.background, PRIMARY.active);
});

test('Input error state keeps the feedback surface and border', async ({ page }) => {
  await openStory(page, 'with-error');
  const field = await fieldStyle(page);
  await expectColor(page, field.background, '#FFF8F6'); // --input-error-surface
  // Figma's error border is the primitive #B33322; Input ships the semantic feedback border
  // #C33122 (accepted gap, see docs/figma/mapping/input.md).
  await expectColor(page, field.shadowColor, '#C33122');
});

for (const [story, surfaces] of [
  ['states', PRIMARY],
  ['states-on-secondary', SECONDARY],
] as const) {
  test(`Input ${story} rest, active and disabled surfaces match Figma`, async ({ page }) => {
    await openStory(page, story);
    // The story focuses the first Active field on open.
    await expect(stateField(page, 'placeholder', 'active')).toBeFocused();
    for (const kind of ['placeholder', 'value'] as const) {
      for (const state of ['rest', 'active', 'disabled'] as const) {
        const field = stateField(page, kind, state);
        if (state !== 'active') await expect(field).toBeVisible();
        // Value-row fields are never focused, so only the placeholder row shows Active.
        if (state === 'active' && kind === 'value') continue;
        await expectColor(page, (await styleOf(field)).background, surfaces[state]);
      }
    }
  });
}

test('Input helper text keeps its readable color when disabled', async ({ page }) => {
  await openStory(page, 'states');
  const helper = (state: string) =>
    page
      .locator(`[data-state="${state}"]`)
      .getByText('Helper text below.')
      .evaluate((el) => getComputedStyle(el).color);
  await expectColor(page, await helper('rest'), '#746E63'); // --input-text-placeholder
  // Figma greys the disabled helper to #B4AFA6, which is 2.2:1 on white and fails WCAG
  // 1.4.3 for informational text, so it stays #746E63 (as in design's exploration).
  await expectColor(page, await helper('disabled'), '#746E63');
});

test('Input secondary background uses the neutral-faint rest surface', async ({ page }) => {
  await openStory(page, 'secondary-background');
  await expectColor(page, (await fieldStyle(page)).background, SECONDARY.rest);
});

test('Input clear and lock controls work in the complex story', async ({ page }) => {
  await openStory(page, 'complex-with-controls');
  const field = page.locator('input');
  await expect(field).toHaveValue('User Input');
  await expect(field).toHaveAttribute('type', 'text');

  const lock = page.getByRole('button', { name: 'Hide value' });
  await expect(lock).toHaveAttribute('aria-pressed', 'false');
  await lock.click();
  await expect(field).toHaveAttribute('type', 'password');
  await expect(page.getByRole('button', { name: 'Show value' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );

  await page.getByRole('button', { name: 'Clear field' }).click();
  await expect(field).toHaveValue('');
});

const controlStyle = (button: Locator) =>
  button.evaluate((el) => {
    const c = getComputedStyle(el);
    // First shadow is the border ring; the pressed state adds a second, inner ring.
    const rings = c.boxShadow.split(/,(?![^()]*\))/).map((r) => r.trim());
    return {
      background: c.backgroundColor,
      fill: c.fill,
      ringColor: rings[0].split(' 0px')[0],
      ringWidth: /0px 0px (\d+)px inset/.exec(rings[0])?.[1],
    };
  });

// CdrButton transitions its shadow, so wait for the ring to reach its final width.
const settled = async (button: Locator, ringWidth: string) => {
  await expect.poll(async () => (await controlStyle(button)).ringWidth).toBe(ringWidth);
  await button.page().waitForTimeout(300);
  return controlStyle(button);
};

test('Input in-field buttons follow the PrivacyVis_IconButton states', async ({ page }) => {
  await openStory(page, 'complex-with-controls');
  const clear = page.getByRole('button', { name: 'Clear field' });

  // Rest: neutral-subtle surface, 1px neutral border, prominent icon.
  let style = await controlStyle(clear);
  await expectColor(page, style.background, '#F7F7F5');
  await expectColor(page, style.ringColor, '#8E887D');
  expect(style.ringWidth).toBe('1');
  await expectColor(page, style.fill, '#8E887D');

  // Hover: 3px bold border, intense icon, same surface.
  await clear.hover();
  style = await settled(clear, '3');
  await expectColor(page, style.ringColor, '#4C473E');
  await expectColor(page, style.fill, '#4C473E');
  await expectColor(page, style.background, '#F7F7F5');

  // Pressed: prominent surface, 3px neutral border, light icon.
  const box = (await clear.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  style = await settled(clear, '3');
  await expectColor(page, style.ringColor, '#8E887D');
  await expectColor(page, style.background, '#8E887D');
  await expectColor(page, style.fill, '#F7F7F5');
  await page.mouse.up();
});

test('Input first of two in-field buttons has no box at rest but gains it on hover', async ({
  page,
}) => {
  await openStory(page, 'complex-with-controls');
  const lock = page.getByRole('button', { name: /Hide value|Show value/ });
  const rest = await lock.evaluate((el) => {
    const c = getComputedStyle(el);
    return { background: c.backgroundColor, shadow: c.boxShadow };
  });
  expect(rest.shadow).toBe('none');
  expect(rest.background).toBe('rgba(0, 0, 0, 0)');

  await lock.hover();
  const hovered = await settled(lock, '3');
  await expectColor(page, hovered.ringColor, '#4C473E');
  await expectColor(page, hovered.background, '#F7F7F5');
});

test('Input in-field buttons show the hover border on keyboard focus', async ({ page }) => {
  await openStory(page, 'complex-with-controls');
  await page.locator('input').focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  const clear = page.getByRole('button', { name: 'Clear field' });
  await expect(clear).toBeFocused();
  const style = await settled(clear, '3');
  await expectColor(page, style.ringColor, '#4C473E');
});

test('Input in-field buttons share one border where they meet', async ({ page }) => {
  await openStory(page, 'complex-with-controls');
  const boxes = await page
    .locator('.cdr-input__button')
    .evaluateAll((els) => els.map((el) => el.getBoundingClientRect()));
  expect(boxes).toHaveLength(2);
  expect(boxes[1].left - boxes[0].right).toBe(-1);
});

for (const id of [
  'default',
  'with-placeholder',
  'required',
  'with-error',
  'disabled',
  'hidden-label',
  'large-size',
  'textarea',
  'password',
  'input-types',
  'secondary-background',
  'states',
  'states-on-secondary',
  'with-icons',
  'helpers-and-actions',
  'complex-with-controls',
]) {
  test(`Input story ${id} has no accessibility violations`, async ({ page }) => {
    await openStory(page, id);
    await page.waitForLoadState('networkidle');
    const results = await new AxeBuilder({ page })
      .include('#storybook-root')
      .withTags(['wcag2a', 'wcag2aa', 'wcag22a', 'wcag22aa', 'best-practice'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}
