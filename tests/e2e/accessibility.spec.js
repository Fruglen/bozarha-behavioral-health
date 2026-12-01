import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const requiredRoutes = [
  '/',
  '/services',
  '/your-visit',
  '/schedule-appointment',
  '/website-privacy',
  '/crisis-support',
];

async function expectVisibleFocus(locator) {
  await expect(locator).toBeFocused();
  const focusStyle = await locator.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      boxShadow: style.boxShadow,
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth,
    };
  });

  expect(
    focusStyle.boxShadow !== 'none'
      || (focusStyle.outlineStyle !== 'none' && focusStyle.outlineWidth !== '0px'),
  ).toBe(true);
}

async function tabTo(page, locator, limit = 20) {
  for (let index = 0; index < limit; index += 1) {
    await page.keyboard.press('Tab');
    if (await locator.evaluate((element) => element === document.activeElement)) return;
  }
  throw new Error(`Unable to reach ${await locator.evaluate((element) => element.outerHTML)} with the keyboard.`);
}

for (const route of requiredRoutes) {
  test(`${route} has no serious or critical axe violations`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator('main h1')).toBeVisible();

    const results = await new AxeBuilder({ page }).analyze();
    const materialViolations = results.violations.filter(({ impact }) => impact === 'serious' || impact === 'critical');

    expect(materialViolations, JSON.stringify(materialViolations, null, 2)).toEqual([]);
  });
}

test('desktop header CTA, accordion, and scheduling links are keyboard reachable with visible focus', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-chromium', 'Desktop navigation is hidden at the mobile breakpoint.');

  await page.goto('/');
  const headerCta = page.locator('header').getByRole('link', { name: 'Schedule Appointment' });
  await tabTo(page, headerCta);
  await expectVisibleFocus(headerCta);

  await page.goto('/your-visit');
  const accordion = page.getByRole('button', { name: 'What should I bring?' });
  await tabTo(page, accordion);
  await expectVisibleFocus(accordion);
  await page.keyboard.press('Enter');
  await expect(accordion).toHaveAttribute('aria-expanded', 'true');

  await page.goto('/schedule-appointment');
  const controls = page.locator('main a');
  const count = await controls.count();
  expect(count).toBeGreaterThan(0);
  await tabTo(page, controls.first());

  for (let index = 0; index < count; index += 1) {
    const control = controls.nth(index);
    await expectVisibleFocus(control);
    if (index < count - 1) await page.keyboard.press('Tab');
  }
});

test('mobile menu supports keyboard focus, activation, containment, and Escape recovery', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile-chromium', 'The menu button is mobile-only.');

  await page.goto('/');
  const menuButton = page.getByRole('button', { name: 'Open menu' });
  await tabTo(page, menuButton);
  await expectVisibleFocus(menuButton);
  await page.keyboard.press('Enter');

  const dialog = page.getByRole('dialog', { name: 'Site menu' });
  await expect(dialog).toBeVisible();
  const closeButton = page.getByRole('button', { name: 'Close menu' });
  await expectVisibleFocus(closeButton);
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('link', { name: 'Bozarha Behavioral Health home' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('link', { name: 'Schedule Appointment' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(menuButton).toBeFocused();
});

test('route navigation resets the viewport and preserves accessible hash targeting below the sticky header', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-chromium', 'Desktop header links provide the deterministic route-reset path.');

  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(500);
  await page.locator('header').getByRole('link', { name: 'Services' }).click();
  await expect(page).toHaveURL('/services');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(2);
  await expect(page.locator('#main-content')).toBeFocused();

  await page.goto('/');
  const adultCareLink = page.locator('a[href="/services#adult-care"]');
  await adultCareLink.scrollIntoViewIfNeeded();
  await adultCareLink.click();
  await expect(page).toHaveURL('/services#adult-care');

  const target = page.locator('#adult-care');
  await expect(target).toBeFocused();
  const geometry = await page.evaluate(() => {
    const header = document.querySelector('.site-header').getBoundingClientRect();
    const destination = document.getElementById('adult-care').getBoundingClientRect();
    return { headerBottom: header.bottom, targetTop: destination.top };
  });
  expect(geometry.targetTop).toBeGreaterThanOrEqual(geometry.headerBottom);
  expect(geometry.targetTop - geometry.headerBottom).toBeLessThan(48);
});
