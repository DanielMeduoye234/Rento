import { test, expect } from '@playwright/test';

test.describe('RENTO property and room tour flow', () => {
  test('opens and closes the mobile navigation drawer', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile-chrome', 'Mobile-only navigation check.');

    await page.goto('/');
    const menuButton = page.getByRole('button', { name: 'Open navigation menu' });
    await expect(menuButton).toBeVisible();
    await menuButton.click();

    const navigation = page.getByRole('navigation', { name: 'Mobile navigation' });
    await expect(navigation.getByRole('link', { name: 'Explore homes' })).toBeVisible();
    await expect(navigation.getByRole('button', { name: 'customer' })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(navigation).toBeHidden();
  });

  test('moves through the four-step hero journey and opens the full tour', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/RENTO/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Walk in before you check in');
    await expect(page.locator('.arrival-step')).toHaveCount(4);

    await page.locator('.arrival-step').filter({ hasText: 'Kitchen' }).click();
    await expect(page.locator('.room-journey').getByText('Stone Island Kitchen', { exact: true })).toBeVisible();

    await page.getByRole('link', { name: /Explore all 9 rooms/ }).click();
    await expect(page).toHaveURL(/\/pods\/obsidian-cliff-villa\/walkthrough/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Grand Entrance Foyer');
    await expect(page.getByRole('list', { name: 'All rooms in this property' }).getByRole('button')).toHaveCount(9);
  });

  test('opens a requested room directly and follows a connected-room control', async ({ page }) => {
    await page.goto('/pods/obsidian-cliff-villa/walkthrough?room=r_kitchen');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Stone Island Kitchen');
    await page.getByRole('button', { name: 'Continue to Dining Room' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Ocean Dining Room');
  });

  test('starts the booking flow from a current property', async ({ page }) => {
    await page.goto('/pods/obsidian-cliff-villa/configure');
    await page.getByRole('button', { name: 'Reserve Estate Stay' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Review Logistics & Pricing');
  });
});
