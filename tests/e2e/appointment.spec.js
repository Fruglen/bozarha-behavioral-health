import { expect, test } from '@playwright/test';

test('scheduling offers real contact and no demo intake or false confirmation', async ({ page }) => {
  const writes = [];
  page.on('request', (request) => { if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method())) writes.push(request.url()); });
  await page.goto('/schedule-appointment?preview=failure');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1, name: 'A Safe space for you' })).toBeVisible();
  await expect(main.getByRole('link', { name: 'Call to schedule' })).toHaveAttribute('href', 'tel:+12409027831');
  await expect(main.getByRole('link', { name: 'Email a general question' })).toHaveAttribute('href', 'mailto:info@bozarhabehavioralhealth.com?subject=General%20inquiry');
  await expect(main).toContainText('extension 100');
  await expect(main).toContainText('Monday to Friday, 10 a.m. to 6 p.m. Eastern Time');
  await expect(main.locator('form, input, select, textarea')).toHaveCount(0);
  await expect(main).toContainText('This website does not book or confirm appointments online.');
  await main.getByRole('link', { name: 'Good Faith Estimate' }).click();
  await expect(page).toHaveURL('/good-faith-estimate');
  await expect(page.getByRole('main')).toContainText('written Good Faith Estimate');
  expect(writes).toEqual([]);
});
