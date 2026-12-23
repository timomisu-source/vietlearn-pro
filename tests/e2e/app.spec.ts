import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/** Fails on console errors, uncaught exceptions and anything the security policy blocks. */
function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

const onboarded = (theme: 'light' | 'dark') => JSON.stringify({ state: { onboarded: true, theme }, version: 1 });

for (const theme of ['light', 'dark'] as const) {
  test(`every page is accessible, error-free and fits the screen (${theme})`, async ({ page }) => {
    const errors = watchErrors(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript((s) => localStorage.setItem('vlp-settings', s), onboarded(theme));
    for (const path of ['/', '/welcome', '/learn', '/learn/tones', '/talk', '/play', '/explore', '/settings', '/nowhere']) {
      await page.goto(path);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(violations.map((v) => `${path} ${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${path} scrolls sideways`).toBeLessThanOrEqual(0);
    }
    expect(errors).toEqual([]);
  });
}

test('setup works by keyboard alone and is remembered', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/welcome/);
  await page.getByRole('button', { name: 'Get started' }).press('Enter');
  for (const label of ['A trip', 'Northern', 'From zero', '10 minutes']) {
    await page.getByRole('radio', { name: label }).press('Space');
    await page.getByRole('button', { name: /Continue|Start learning/ }).press('Enter');
  }
  await expect(page).toHaveURL(/learn\/tones/);
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Xin chào');
  await page.goto('/learn/tones');
  await expect(page.getByRole('radio', { name: /Northern/ })).toBeChecked();
});

test('hums a tone without errors', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/tones');
  await page.getByRole('button', { name: 'Hum the Ngã tone' }).click();
  await page.waitForTimeout(900);
  await expect(page.getByText(/didn’t play/)).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('brings progress over from the old app, then saves and restores it', async ({ page }) => {
  await page.addInitScript((s) => {
    localStorage.setItem('vlp-settings', s);
    localStorage.setItem('vl_xp', '420');
  }, onboarded('light'));
  await page.goto('/');
  await expect(page.getByText('came with you')).toBeVisible();
  await expect(page.getByText('300 XP', { exact: true })).toBeVisible();
  await page.goto('/settings');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Save a copy' }).click();
  const file = await (await download).path();
  await page.getByRole('button', { name: 'Erase progress' }).click();
  await page.getByRole('alert').getByRole('button', { name: 'Erase progress' }).click();
  await expect(page.getByText('Progress erased.')).toBeVisible();
  await page.getByLabel('Progress file').setInputFiles(file);
  await page.getByRole('button', { name: 'Replace progress' }).click();
  await expect(page.getByText('Progress restored.')).toBeVisible();
  await page.goto('/');
  await expect(page.getByText('300 XP', { exact: true })).toBeVisible();
});

test('opens offline after the first visit', async ({ page, context }) => {
  await page.addInitScript((s) => localStorage.setItem('vlp-settings', s), onboarded('light'));
  await page.goto('/');
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await context.setOffline(true);
  await page.goto('/learn/tones');
  await expect(page.getByRole('heading', { name: 'One syllable, six words' })).toBeVisible();
});
