import { expect, test } from '@playwright/test';

test.describe('Accessibility and motion preferences', () => {
  test('respects reduced motion: content is static and fully visible', async ({
    browser,
  }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();

    // A hydration mismatch would surface as a React error in the console.
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');

    // The hero headline must be readable, not hidden behind a reveal clip.
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'functional websites',
    );

    // A scroll-revealed paragraph must be at full opacity.
    const paragraph = page
      .locator('#about p')
      .filter({ hasText: 'My background is in Computer Science' });
    await paragraph.scrollIntoViewIfNeeded();
    await expect(paragraph).toBeVisible();
    const opacity = await paragraph.evaluate(
      (el) => getComputedStyle(el).opacity,
    );
    expect(Number(opacity)).toBe(1);

    expect(errors).toEqual([]);

    await context.close();
  });

  test('interactive controls are reachable by keyboard', async ({ page }) => {
    await page.goto('/');
    // The skip link is the first focusable element in the document.
    await page.keyboard.press('Tab');
    await expect(
      page.getByRole('link', { name: 'Skip to content' }),
    ).toBeFocused();
  });

  test('documents do not scroll horizontally on a narrow viewport', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/');
    const overflow = await page.evaluate(() => {
      const doc = document.documentElement;
      return doc.scrollWidth - doc.clientWidth;
    });
    expect(overflow).toBeLessThanOrEqual(1);
  });
});

