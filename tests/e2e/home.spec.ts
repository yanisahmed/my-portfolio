import { expect, test } from '@playwright/test';

test.describe('Home page', () => {
  test('renders the hero and every landing section', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Yanis Ahmed/);

    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toContainText(
      'I turn ideas into fast, beautiful, and functional websites.',
    );

    for (const id of ['work', 'about', 'expertise', 'experience', 'contact']) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
  });

  test('exposes the main landmark and skips link', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('main#main')).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Skip to content' }),
    ).toBeAttached();
    await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible();
  });

  test('publishes Person structured data', async ({ page }) => {
    await page.goto('/');
    const jsonLd = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const combined = jsonLd.join(' ');
    expect(combined).toContain('"@type":"Person"');
    expect(combined).toContain('"@type":"WebSite"');
  });

  test('desktop nav anchors scroll to the matching section', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Primary nav links are desktop-only; mobile uses the menu');
    await page.goto('/');

    await page
      .getByRole('navigation', { name: 'Primary' })
      .getByRole('link', { name: 'Work' })
      .click();

    await expect(page).toHaveURL(/#work$/);

    // The Work section heading is visible in the viewport after the jump.
    await expect(
      page.getByRole('heading', { name: 'Projects I have built and shipped.' }),
    ).toBeInViewport();
  });
});
