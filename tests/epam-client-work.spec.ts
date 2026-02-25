import { test, expect } from '@playwright/test';

/**
 * EPAM - Client Work navigation test
 *
 * Steps:
 * 1. Navigate to https://www.epam.com/
 * 2. Select "Services" from the header menu
 * 3. Click "Explore Our Client Work"
 * 4. Verify "Client Work" text visible
 */

test.describe('EPAM - Client Work navigation', () => {
  test('should navigate from Services to Client Work and validate content', async ({ page }) => {
    // Navigate to EPAM homepage
    await page.goto('https://www.epam.com/', { waitUntil: 'domcontentloaded' });

    // Ensure header is visible
    const header = page.locator('header');
    await expect(header).toBeVisible({ timeout: 10_000 });

    // Click the "Services" header item
    const services = page.getByRole('link', { name: /^Services$/i });
    await expect(services).toBeVisible({ timeout: 10_000 });
    await services.click();

    // Wait for the "Explore Our Client Work" link to appear
    const exploreLink = page.getByRole('link', { name: /Explore Our Client Work/i });
    await expect(exploreLink).toBeVisible({ timeout: 15_000 });
    await exploreLink.click();

    // Verify the "Client Work" text is visible on the page
    const clientWorkText = page.locator('text=Client Work');
    await expect(clientWorkText).toBeVisible({ timeout: 15_000 });
  });
});
