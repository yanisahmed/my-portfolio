import { expect, test } from '@playwright/test';

test.describe('Not found', () => {
  test('unknown route renders the 404 page', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist');
    expect(response?.status()).toBe(404);

    await expect(
      page.getByRole('heading', { level: 1, name: 'This page does not exist.' }),
    ).toBeVisible();

    await page.getByRole('link', { name: 'Back to home' }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});
