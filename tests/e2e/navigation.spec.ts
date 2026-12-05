import { expect, test } from '@playwright/test';

test.describe('Navigation', () => {
  test('desktop primary links are present', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Desktop-only assertion');
    await page.goto('/');

    const nav = page.getByRole('navigation', { name: 'Primary' });
    for (const label of ['Work', 'About', 'Expertise', 'Experience', 'Contact']) {
      await expect(
        nav.getByRole('link', { name: label, exact: true }),
      ).toBeVisible();
    }
  });

  test('mobile menu opens, focuses inside, closes on Escape, and links work', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'Mobile-only assertion');
    await page.goto('/');

    const trigger = page.getByRole('button', { name: 'Open menu' });
    await trigger.click();

    const dialog = page.getByRole('dialog', { name: 'Site navigation' });
    await expect(dialog).toBeVisible();

    // Focus settles inside the panel.
    await expect
      .poll(() => dialog.evaluate((el) => el.contains(document.activeElement)))
      .toBe(true);

    // Following a link closes the menu.
    await dialog.getByRole('link', { name: 'About' }).click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/#about$/);
  });

  test('mobile menu closes on Escape', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Mobile-only assertion');
    await page.goto('/');

    await page.getByRole('button', { name: 'Open menu' }).click();
    const dialog = page.getByRole('dialog', { name: 'Site navigation' });
    await expect(dialog).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('back-to-top appears after scrolling and returns to the top', async ({
    page,
  }) => {
    await page.goto('/');
    const button = page.getByRole('button', { name: 'Back to top' });
    await expect(button).toHaveClass(/opacity-0/);

    await page.evaluate(() => window.scrollTo(0, 2000));
    await expect(button).toHaveClass(/opacity-100/, { timeout: 10_000 });

    await button.click();
    await expect
      .poll(() => page.evaluate(() => window.scrollY), { timeout: 10_000 })
      .toBeLessThan(60);
  });
});
