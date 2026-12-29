import { test, expect, type Page } from '@playwright/test';

// Browser guard for the Design panel (`.storybook/design/DesignPanel.ts`).
//
// The panel is the interactive half of the custom-properties surface: the docs
// page documents the flat CSS API, the panel lets a developer try it against a
// real story. It renders through the same ArgsTable the Controls tab uses, so
// asserting on `.docblock-argstable` also proves the two panels stay visually
// identical.
//
// Run with: pnpm exec playwright test --config playwright.custom-properties.config.ts

const PANEL = '#storybook-panel-root';

const openStory = async (page: Page, id: string) => {
  await page.goto(`/?path=/story/${id}`, { waitUntil: 'load' });
  // The manager renders the panel only after the story has been prepared.
  await expect(page.locator(`${PANEL} [role="tab"]`).first()).toBeVisible({
    timeout: 30_000,
  });
};

for (const [story, label] of [
  ['components-button--primary', 'Primary'],
  ['components-button--secondary', 'Secondary'],
  ['components-button--icon-only', 'Icon only'],
  ['components-banner--default', 'Banner'],
  ['components-caption--default', 'Caption'],
  ['components-chip--default', 'Chip'],
  ['components-card--product-card', 'Card'],
  ['components-link--default', 'Link'],
  ['components-accordion--default', 'a story without parameters.design'],
] as const) {
  test(`Design tab is present on ${label}`, async ({ page }) => {
    await openStory(page, story);
    const design = page.locator(`${PANEL} [role="tab"]`, { hasText: 'Design' });
    await expect(design).toHaveCount(
      /^components-(button|banner|caption|chip|card|link)/.test(story) ? 1 : 0,
    );
  });
}

test('Button panel lists the flat API and overrides the preview', async ({ page }) => {
  await openStory(page, 'components-button--primary');
  await page.locator(`${PANEL} [role="tab"]`, { hasText: 'Design' }).click();

  // The flat list: every public property of the component, rendered by the
  // Controls table. No variant picker, no grouping. The Controls panel stays
  // mounted (hidden) beside this one, so scope to the visible table.
  // 29 rows = the 20 published color names (4 roles × 5 states) plus the 9
  // hand-authored layout rows; the count pins the enumerated API.
  const table = page.locator(`${PANEL} .docblock-argstable:visible`);
  await expect(table).toBeVisible();
  expect(await table.locator('tbody tr').count()).toBe(29);

  // A color row's select starts on the story's own value.
  const surfaceRow = table
    .locator('tbody tr')
    .filter({ has: page.locator('td', { hasText: /^--cdr-button-surface$/ }) });
  await expect(surfaceRow.locator('select')).toHaveValue('var(--cdr-action-surface-brand)');

  // Choosing a sibling token overrides the property on the preview element.
  await surfaceRow.locator('select').selectOption('var(--cdr-action-surface-neutral-bold)');
  const frame = page.frames().find((f) => f.url().includes('iframe.html'))!;
  await expect
    .poll(async () =>
      frame.evaluate(() => document.getElementById('cedar-design-overrides')?.textContent ?? ''),
    )
    .toContain('--cdr-button-surface: var(--cdr-action-surface-neutral-bold)');

  // ArgsTable's own reset button clears the override and restores the default.
  // The hidden Controls panel has one too, so address the visible one.
  await page.locator(`${PANEL} button[aria-label="Reset controls"]:visible`).click();
  await expect(surfaceRow.locator('select')).toHaveValue('var(--cdr-action-surface-brand)');
  await expect
    .poll(async () =>
      frame.evaluate(() => document.getElementById('cedar-design-overrides')?.textContent ?? ''),
    )
    .not.toContain('--cdr-button-surface');
});

test("Variant stories start the panel on that variant's own values", async ({ page }) => {
  // The public API is one root name per role per state, so a variant story
  // passes its Cedar fallbacks as the panel defaults; its selects must start
  // on the values the rendered button actually uses.
  await openStory(page, 'components-button--secondary');
  await page.locator(`${PANEL} [role="tab"]`, { hasText: 'Design' }).click();

  const table = page.locator(`${PANEL} .docblock-argstable:visible`);
  const surfaceRow = table
    .locator('tbody tr')
    .filter({ has: page.locator('td', { hasText: /^--cdr-button-surface$/ }) });
  await expect(surfaceRow.locator('select')).toHaveValue('var(--cdr-action-surface-neutral-faint)');
  const textHoverRow = table
    .locator('tbody tr')
    .filter({ has: page.locator('td', { hasText: /^--cdr-button-text-hover$/ }) });
  await expect(textHoverRow.locator('select')).toHaveValue('var(--cdr-action-text-neutral-bold)');
});

test('Chip panel lists the flat API and overrides the preview', async ({ page }) => {
  await openStory(page, 'components-chip--default');
  await page.locator(`${PANEL} [role="tab"]`, { hasText: 'Design' }).click();

  // 27 rows = the 22 published color names (14 default + 8 selected) plus the
  // 5 hand-authored shape/typography rows; the count pins the enumerated API.
  const table = page.locator(`${PANEL} .docblock-argstable:visible`);
  await expect(table).toBeVisible();
  expect(await table.locator('tbody tr').count()).toBe(27);

  const borderRow = table
    .locator('tbody tr')
    .filter({ has: page.locator('td', { hasText: /^--cdr-chip-border$/ }) });
  await expect(borderRow.locator('select')).toHaveValue('var(--cdr-border-neutral-prominent)');

  await borderRow.locator('select').selectOption({ index: 2 });
  const frame = page.frames().find((f) => f.url().includes('iframe.html'))!;
  await expect
    .poll(async () =>
      frame.evaluate(() => document.getElementById('cedar-design-overrides')?.textContent ?? ''),
    )
    .toMatch(/--cdr-chip-border: var\(--cdr-border-neutral-[a-z-]+\)/);
});

test('Caption panel lists the flat API and overrides the preview', async ({ page }) => {
  await openStory(page, 'components-caption--default');
  await page.locator(`${PANEL} [role="tab"]`, { hasText: 'Design' }).click();

  // 14 rows = the 2 published color names (summary text, cite text) plus the
  // 12 hand-authored layout rows; the count pins the enumerated API.
  const table = page.locator(`${PANEL} .docblock-argstable:visible`);
  await expect(table).toBeVisible();
  expect(await table.locator('tbody tr').count()).toBe(14);

  const textRow = table
    .locator('tbody tr')
    .filter({ has: page.locator('td', { hasText: /^--cdr-caption-text$/ }) });
  await expect(textRow.locator('select')).toHaveValue('var(--cdr-text-neutral-prominent)');
  const citeRow = table
    .locator('tbody tr')
    .filter({ has: page.locator('td', { hasText: /^--cdr-caption-cite-text$/ }) });
  await expect(citeRow.locator('select')).toHaveValue('var(--cdr-text-neutral)');

  await textRow.locator('select').selectOption('var(--cdr-text-neutral-bold)');
  const frame = page.frames().find((f) => f.url().includes('iframe.html'))!;
  await expect
    .poll(async () =>
      frame.evaluate(() => document.getElementById('cedar-design-overrides')?.textContent ?? ''),
    )
    .toContain('--cdr-caption-text: var(--cdr-text-neutral-bold)');
});

test('Banner status stories list only their own scope and override the root element', async ({
  page,
}) => {
  await openStory(page, 'components-banner--info');
  await page.locator(`${PANEL} [role="tab"]`, { hasText: 'Design' }).click();

  const table = page.locator(`${PANEL} .docblock-argstable:visible`);
  await expect(table).toBeVisible();
  const names = (await table.locator('tbody tr td:first-child').allTextContents()).map((n) =>
    n.trim(),
  );
  expect(names).toContain('--cdr-banner-info-surface');
  expect(names).toContain('--cdr-banner-icon-left-size');
  expect(names).not.toContain('--cdr-banner-surface');
  expect(names).not.toContain('--cdr-banner-error-surface');

  const row = table
    .locator('tbody tr')
    .filter({ has: page.locator('td', { hasText: /^--cdr-banner-icon-left-size$/ }) });
  await expect(row.locator('select')).toHaveValue('2rem');
  await row.locator('select').selectOption('2.4rem');
  const frame = page.frames().find((f) => f.url().includes('iframe.html'))!;
  await expect
    .poll(async () =>
      frame.evaluate(() => document.getElementById('cedar-design-overrides')?.textContent ?? ''),
    )
    .toContain('--cdr-banner-icon-left-size: 2.4rem');
});

test('Checkbox panel lists the flat API and starts on the v9 rest surface', async ({ page }) => {
  await openStory(page, 'components-checkbox--default');
  await page.locator(`${PANEL} [role="tab"]`, { hasText: 'Design' }).click();

  const table = page.locator(`${PANEL} .docblock-argstable:visible`);
  await expect(table).toBeVisible();

  const surfaceRow = table
    .locator('tbody tr')
    .filter({ has: page.locator('td', { hasText: /^--cdr-checkbox-control-surface$/ }) });
  await expect(surfaceRow.locator('select')).toHaveValue(
    'var(--cdr-control-surface-natural-faint)',
  );

  await surfaceRow.locator('select').selectOption('var(--cdr-control-surface-neutral-subtle)');
  const frame = page.frames().find((f) => f.url().includes('iframe.html'))!;
  await expect
    .poll(async () =>
      frame.evaluate(() => document.getElementById('cedar-design-overrides')?.textContent ?? ''),
    )
    .toContain('--cdr-checkbox-control-surface: var(--cdr-control-surface-neutral-subtle)');

  // The label and container hooks are part of the same flat API.
  for (const name of [
    '--cdr-checkbox-label-text',
    '--cdr-checkbox-container-surface-hover',
    '--cdr-checkbox-container-border-focus',
    '--cdr-checkbox-figure-radius',
  ]) {
    await expect(table.locator('tbody tr td', { hasText: new RegExp(`^${name}$`) })).toHaveCount(1);
  }
});

test('Card panel lists the flat API and overrides the preview', async ({ page }) => {
  await openStory(page, 'components-card--product-card');
  await page.locator(`${PANEL} [role="tab"]`, { hasText: 'Design' }).click();

  // 7 rows = the 4 published color names (surface, text, link text, link text
  // hover) plus the 3 hand-authored layout rows; the count pins the API.
  const table = page.locator(`${PANEL} .docblock-argstable:visible`);
  await expect(table).toBeVisible();
  expect(await table.locator('tbody tr').count()).toBe(7);

  const surfaceRow = table
    .locator('tbody tr')
    .filter({ has: page.locator('td', { hasText: /^--cdr-card-surface$/ }) });
  await expect(surfaceRow.locator('select')).toHaveValue('var(--cdr-surface-neutral-trace)');

  await surfaceRow.locator('select').selectOption('var(--cdr-surface-brand)');
  const frame = page.frames().find((f) => f.url().includes('iframe.html'))!;
  await expect
    .poll(async () =>
      frame.evaluate(() => document.getElementById('cedar-design-overrides')?.textContent ?? ''),
    )
    .toContain('--cdr-card-surface: var(--cdr-surface-brand)');
});

test('Link panel lists the flat API and overrides the preview', async ({ page }) => {
  await openStory(page, 'components-link--default');
  await page.locator(`${PANEL} [role="tab"]`, { hasText: 'Design' }).click();

  // 34 rows = the 20 published color names (10 default + 10 neutral) plus the 14
  // hand-authored layout rows; the count pins the enumerated API.
  const table = page.locator(`${PANEL} .docblock-argstable:visible`);
  await expect(table).toBeVisible();
  expect(await table.locator('tbody tr').count()).toBe(34);

  const textRow = table
    .locator('tbody tr')
    .filter({ has: page.locator('td', { hasText: /^--cdr-link-text$/ }) });
  await expect(textRow.locator('select')).toHaveValue('var(--cdr-action-text-trigger)');
  const hoverRow = table
    .locator('tbody tr')
    .filter({ has: page.locator('td', { hasText: /^--cdr-link-text-hover$/ }) });
  await expect(hoverRow.locator('select')).toHaveValue('var(--cdr-action-text-trigger)');
  const activeRow = table
    .locator('tbody tr')
    .filter({ has: page.locator('td', { hasText: /^--cdr-link-text-active$/ }) });
  await expect(activeRow.locator('select')).toHaveValue('var(--cdr-action-text-trigger-faint)');

  await textRow.locator('select').selectOption('var(--cdr-action-text-trigger-bold)');
  const frame = page.frames().find((f) => f.url().includes('iframe.html'))!;
  await expect
    .poll(async () =>
      frame.evaluate(() => document.getElementById('cedar-design-overrides')?.textContent ?? ''),
    )
    .toContain('--cdr-link-text: var(--cdr-action-text-trigger-bold)');
});

test('Standalone link starts the panel on its own decoration values', async ({ page }) => {
  await openStory(page, 'components-link--standalone');
  await page.locator(`${PANEL} [role="tab"]`, { hasText: 'Design' }).click();

  const table = page.locator(`${PANEL} .docblock-argstable:visible`);
  const decorationRow = table
    .locator('tbody tr')
    .filter({ has: page.locator('td', { hasText: /^--cdr-link-text-decoration$/ }) });
  await expect(decorationRow.locator('select')).toHaveValue('none');
  const hoverRow = table
    .locator('tbody tr')
    .filter({ has: page.locator('td', { hasText: /^--cdr-link-text-decoration-hover$/ }) });
  await expect(hoverRow.locator('select')).toHaveValue('underline');
});
