import { expect, test } from '@playwright/test';

const EMAIL = 'yanisahmed12@gmail.com';

test.describe('Contact', () => {
  test('email link uses a mailto: scheme', async ({ page }) => {
    await page.goto('/#contact');
    const link = page.getByRole('link', { name: new RegExp(EMAIL) }).first();
    await expect(link).toHaveAttribute('href', `mailto:${EMAIL}`);
  });

  test('copy button copies the email and confirms inline', async ({
    page,
    context,
  }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/#contact');

    const button = page.getByRole('button', { name: 'Copy email' });
    await button.click();

    await expect(page.getByRole('button', { name: 'Email copied' })).toBeVisible();

    const clip = await page.evaluate(() => navigator.clipboard.readText());
    expect(clip).toBe(EMAIL);
  });

  test('footer exposes the contact email', async ({ page }) => {
    await page.goto('/');
    const footer = page.getByRole('contentinfo');
    await expect(
      footer.getByRole('link', { name: new RegExp(EMAIL) }),
    ).toBeVisible();
  });
});
