import { test, expect } from '@playwright/test';

test.describe('RENTO AI Concierge', () => {
  test('should load AI Concierge and display suggested prompts', async ({ page }) => {
    await page.goto('/concierge');
    await expect(page.locator('h1')).toContainText('RENTO AI Concierge');
    
    // Check suggested prompt button exists
    const promptBtn = page.locator('text=Find stargazing pods in Aspen under $500/night');
    await expect(promptBtn).toBeVisible();
  });
});
