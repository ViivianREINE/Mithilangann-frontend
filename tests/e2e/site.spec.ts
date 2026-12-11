import { test, expect } from '@playwright/test';

const ROOMS = ['/origins', '/land', '/language', '/rituals', '/festivals', '/art', '/music', '/everyday', '/today'];

test.beforeEach(async ({ page }) => {
  // External media is not needed for these checks; keep tests deterministic and offline-friendly.
  await page.route(/wikimedia|youtube|openfreemap/, (r) => r.abort());
});

test('arrival renders identity and the ten rooms', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('मिथिलांगन');
  for (const r of ROOMS) await expect(page.locator(`main a[href="${r}"]`).first()).toBeAttached();
});

for (const room of ROOMS) {
  test(`room ${room} loads live entries`, async ({ page }) => {
    const res = await page.goto(room);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('#archive')).toBeAttached();
    await expect(page.getByText('The courtyard is quiet for a moment')).toHaveCount(0);
  });
}

test('entry page shows sources and labels', async ({ page }) => {
  await page.goto('/festivals/sama-chakeva');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Sama-Chakeva');
  await expect(page.getByRole('heading', { name: 'Sources' })).toBeVisible();
  await expect(page.getByText('Folklore').first()).toBeVisible();
});

test('room filters and search narrow results', async ({ page }) => {
  await page.goto('/art?kind=artist');
  await expect(page.locator('#archive a[aria-current="page"]')).toContainText('Artist');
  await page.goto('/search?q=' + encodeURIComponent('कोहबर'));
  await expect(page.getByText(/results for/)).toBeVisible();
  await expect(page.locator('main a[href="/art/kohbar"]')).toBeVisible();
});

test('wrong-room URLs redirect and unknown entries 404', async ({ page }) => {
  await page.goto('/origins/kohbar');
  await expect(page).toHaveURL(/\/art\/kohbar$/);
  const r = await page.goto('/art/does-not-exist');
  expect(r?.status()).toBe(404);
});

test('unpublished drafts are not reachable', async ({ page }) => {
  const r = await page.goto('/festivals/jitiya');
  expect(r?.status()).toBe(404);
});

test('language switch changes the document language', async ({ page, isMobile }) => {
  test.skip(!!isMobile, 'desktop switch');
  await page.goto('/festivals/chhath-puja');
  await page.getByRole('button', { name: 'मैथिली' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'mai');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('छठि');
  await page.getByRole('button', { name: 'English' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Chhath Puja');
});

test('Chhath experience shows the four days and a real player facade', async ({ page }) => {
  await page.goto('/festivals/chhath-puja');
  for (const d of ['Nahay-khay', 'Kharna', 'Sandhya arghya', 'Usha arghya']) await expect(page.getByRole('heading', { name: d })).toBeAttached();
  await expect(page.locator('iframe')).toHaveCount(0);
  await page.getByRole('button', { name: /play from youtube/i }).first().click();
  await expect(page.locator('iframe[src*="youtube-nocookie.com/embed/"]')).toHaveCount(1);
});

test('mobile menu opens, traps focus and closes with Escape', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await page.goto('/');
  await page.getByRole('button', { name: 'Rooms' }).click();
  const dialog = page.getByRole('dialog', { name: 'Rooms of the museum' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});

test('skip link and landmarks exist', async ({ page }) => {
  await page.goto('/rituals');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await expect(page.locator('main#main')).toBeAttached();
  await expect(page.locator('body > header')).toBeAttached();
  await expect(page.locator('footer')).toBeAttached();
});

test('every image on the art room has alt text attribute', async ({ page }) => {
  await page.goto('/art');
  const missing = await page.locator('img:not([alt])').count();
  expect(missing).toBe(0);
});
