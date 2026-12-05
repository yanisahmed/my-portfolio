import { expect, test } from '@playwright/test';

test.describe('Projects and case studies', () => {
  test('work section links through to a case study', async ({ page }) => {
    await page.goto('/');
    const work = page.locator('#work');
    await work.scrollIntoViewIfNeeded();

    await work.getByRole('link', { name: /CV Builder/ }).first().click();
    await expect(page).toHaveURL(/\/projects\/cv-builder$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('CV Builder');
  });

  test('case study shows problem, contribution, features and tech', async ({
    page,
  }) => {
    await page.goto('/projects/cv-builder');

    await expect(page.getByRole('heading', { name: 'The problem' })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'My contribution' }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Verified features' }),
    ).toBeVisible();

    await expect(page.getByRole('link', { name: /View live/ })).toHaveAttribute(
      'href',
      'https://buildmycv-pro.vercel.app/',
    );
  });

  test('breadcrumb is present and the next-project link wraps around', async ({
    page,
  }) => {
    await page.goto('/projects/daily-hisab');

    const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' });
    await expect(breadcrumb).toBeVisible();

    // Last project links forward to the first, wrapping around.
    await page.getByRole('link', { name: /CV Builder/ }).click();
    await expect(page).toHaveURL(/\/projects\/cv-builder$/);
  });

  test('every project slug resolves', async ({ page }) => {
    for (const slug of [
      'cv-builder',
      'law-firm-website',
      'event-management',
      'daily-hisab',
    ]) {
      const response = await page.goto(`/projects/${slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    }
  });
});
