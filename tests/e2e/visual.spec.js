import { expect, test } from '@playwright/test';

const requiredRoutes = [
  '/',
  '/services',
  '/your-visit',
  '/schedule-appointment',
  '/website-privacy',
  '/crisis-support',
];

async function settlePage(page, route) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(route);
  await page.addStyleTag({
    content: '*, *::before, *::after { animation: none !important; caret-color: transparent !important; transition: none !important; }',
  });
  await page.evaluate(() => document.fonts.ready);
}

test('required routes have no horizontal overflow', async ({ page }) => {
  for (const route of requiredRoutes) {
    await settlePage(page, route);
    const widths = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    expect(widths, `${route} overflowed at this project viewport`).toEqual({
      clientWidth: widths.clientWidth,
      scrollWidth: widths.clientWidth,
    });
  }
});

test('homepage remains overflow-free at the narrow 320px mobile edge', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-chromium', 'Narrow-edge regression runs once.');

  await page.setViewportSize({ width: 320, height: 700 });
  await settlePage(page, '/');
  const widths = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(widths).toEqual({ clientWidth: 320, scrollWidth: 320 });
});

test('tablet header switches modes before the centered brand can overlap navigation', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-chromium', 'Viewport-boundary regression runs once.');

  for (const width of [900, 960, 1189]) {
    await page.setViewportSize({ width, height: 800 });
    await settlePage(page, '/');
    await expect(page.getByRole('navigation', { name: 'Primary' })).toBeHidden();
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
  }

  await page.setViewportSize({ width: 1191, height: 800 });
  await settlePage(page, '/');
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeHidden();

  const brandBox = await page.locator('.site-header__brand').boundingBox();
  const rightGroupBox = await page.locator('.site-nav__group--end').boundingBox();
  expect(brandBox).not.toBeNull();
  expect(rightGroupBox).not.toBeNull();
  expect(rightGroupBox.x - (brandBox.x + brandBox.width)).toBeGreaterThanOrEqual(16);
});

test('reduced-motion mode keeps the hero visible without loading WebGL', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const reveal = page.locator('.v2-hero__copy');
  await expect(reveal).toBeVisible();
  const motion = await reveal.evaluate((element) => {
    const style = getComputedStyle(element);
    return { opacity: style.opacity, transform: style.transform, transitionDuration: style.transitionDuration };
  });
  expect(motion.opacity).toBe('1');
  expect(motion.transform).toBe('none');
  expect(parseFloat(motion.transitionDuration)).toBeLessThanOrEqual(0.001);
  await expect(page.locator('.nature-scene__room')).toBeVisible();
  await expect(page.locator('.nature-scene canvas')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
});

test('captures the desktop homepage evidence', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-chromium', 'Desktop-only evidence capture.');
  await settlePage(page, '/');
  await page.screenshot({ path: 'artifacts/home-desktop-first-viewport.png' });
  await page.screenshot({ path: 'artifacts/home-desktop.png', fullPage: true });

  await page.setViewportSize({ width: 1536, height: 1024 });
  await settlePage(page, '/');
  await page.screenshot({ path: 'artifacts/home-desktop-concept-native.png' });

  await page.setViewportSize({ width: 853, height: 1844 });
  await settlePage(page, '/');
  await page.screenshot({ path: 'artifacts/home-mobile-concept-native.png' });
});

test('captures the mobile homepage and appointment evidence', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile-chromium', 'Mobile-only evidence capture.');
  test.setTimeout(60_000);
  await settlePage(page, '/');
  await page.screenshot({ path: 'artifacts/home-mobile-first-viewport.png', scale: 'css' });
  await page.screenshot({ path: 'artifacts/home-mobile.png', fullPage: true, scale: 'css' });

  await settlePage(page, '/schedule-appointment');
  await page.screenshot({ path: 'artifacts/appointment-mobile.png', fullPage: true, scale: 'css' });
});
