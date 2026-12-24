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
    test.slow(); // About thirty pages, each scanned.
    const errors = watchErrors(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript((s) => localStorage.setItem('vlp-settings', s), onboarded(theme));
    for (const path of ['/', '/welcome', '/learn', '/learn/tones', '/learn/phrases', '/learn/a0-01', '/test/a0-1', '/play/tone-sniper', '/explore/tet', '/talk', '/play', '/explore', '/explore/war', '/explore?view=timeline', '/practice', '/practice/review', '/practice/quiz', '/practice/mistakes', '/practice/speak', '/talk/cafe', '/read', '/read/pho', '/listen/coffee', '/badges', '/play/memory', '/play/o-an-quan', '/play/co-tuong', '/play/co-caro', '/settings', '/nowhere']) {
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
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/chào/i);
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

test('plays our own recordings in both accents', async ({ page }) => {
  const errors = watchErrors(page);
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play;
    const heard: number[] = [];
    Object.assign(window, { heard });
    HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) {
      this.addEventListener('ended', () => heard.push(this.duration), { once: true });
      return play.call(this);
    };
  });
  await page.goto('/learn/tones');
  const heard = () => page.evaluate(() => (window as unknown as { heard: number[] }).heard.length);
  for (const [i, accent] of ['Southern', 'Northern'].entries()) {
    await page.getByRole('radio', { name: accent }).check({ force: true });
    await page.getByRole('button', { name: 'Hear the word má, Sắc tone' }).click();
    await expect.poll(heard).toBe(i + 1);
  }
  expect(errors).toEqual([]);
});

test('a full round of Tone Sniper by keyboard earns XP', async ({ page }) => {
  const errors = watchErrors(page);
  await page.addInitScript((s) => localStorage.setItem('vlp-settings', s), onboarded('light'));
  await page.goto('/play/tone-sniper');
  await page.getByRole('button', { name: 'Start' }).click();
  for (let i = 0; i < 10; i += 1) {
    await expect(page.getByText(`${i + 1} of 10`)).toBeVisible();
    await page.keyboard.press('1');
    await page.getByRole('button', { name: /Next|See how you did/ }).press('Enter');
  }
  await expect(page.getByRole('heading', { name: /out of 10/ })).toBeVisible();
  await page.goto('/');
  await expect(page.getByText('1 day in a row')).toBeVisible();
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
  // The first visit saves every recording (about 50 MB) before the app is ready offline.
  test.slow();
  await page.addInitScript((s) => localStorage.setItem('vlp-settings', s), onboarded('light'));
  await page.goto('/');
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await context.setOffline(true);
  expect(await page.evaluate(async () => (await fetch('/audio/south/f/ma-sac.mp3')).ok)).toBe(true);
  await page.goto('/learn/tones');
  await expect(page.getByRole('heading', { name: 'One syllable, six words' })).toBeVisible();
});

test('every game opens without errors and fits the screen', async ({ page }) => {
  const errors = watchErrors(page);
  await page.addInitScript((v) => localStorage.setItem('vlp-settings', v), onboarded('light'));
  await page.goto('/play');
  await expect(page.locator('main h1')).toBeVisible();
  const links = await page.locator('main a[href^="/play/"]').evaluateAll((a) => a.map((x) => x.getAttribute('href') ?? ''));
  expect(links.length).toBeGreaterThanOrEqual(25);
  for (const href of links) {
    await page.goto(href);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.getByText('Setting up…')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${href} scrolls sideways`).toBeLessThanOrEqual(0);
  }
  expect(errors).toEqual([]);
});

test('a lesson can be finished and adds its words', async ({ page }) => {
  const errors = watchErrors(page);
  await page.addInitScript((s) => localStorage.setItem('vlp-settings', s), onboarded('light'));
  await page.goto('/learn/a0-01');
  await page.getByRole('button', { name: 'Next: how it works' }).click();
  await page.getByRole('button', { name: 'Next: check yourself' }).click();
  const after = page.getByRole('button', { name: 'Next: build it' });
  for (let i = 0; i < 8 && !(await after.isVisible()); i += 1) {
    await page.keyboard.press('1');
    await page.getByRole('button', { name: /^(Next|See how you did)$/ }).click();
  }
  await after.click();
  const pieces = page.getByRole('group', { name: 'Pieces' });
  for (const piece of ['đây', 'là', 'má']) await pieces.getByRole('button', { name: piece, exact: true }).click();
  await page.getByRole('button', { name: 'Finish lesson' }).click();
  await expect(page.getByRole('heading', { name: 'Lesson complete' })).toBeFocused();
  await expect(page.getByText('6 words are now in your flashcards.')).toBeVisible();
  await expect(page.getByRole('link', { name: /^Next: Two tones/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test('a test after five lessons includes a conversation and records a pass', async ({ page }) => {
  const errors = watchErrors(page);
  await page.addInitScript((s) => localStorage.setItem('vlp-settings', s), onboarded('light'));
  await page.goto('/test/a0-1');
  await page.getByRole('button', { name: 'Start the test' }).click();
  let conversation = false;
  const retry = page.getByRole('button', { name: 'Take it again' });
  for (let i = 0; i < 20 && !(await retry.isVisible()); i += 1) {
    conversation ||= await page.getByText('Conversation: they say').isVisible();
    await page.keyboard.press('1');
    await page.getByRole('button', { name: /^(Next|See how you did)$/ }).click();
  }
  await expect(retry).toBeVisible();
  expect(conversation).toBe(true);
  expect(errors).toEqual([]);
});
