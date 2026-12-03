import { expect, test } from '@playwright/test';

test.describe('independent preview interactions', () => {
  test('profile requires a display name before saving', async ({ page }) => {
    await page.goto('/profile');
    await page.locator('.locale-picker select').selectOption('en');
    await page.reload();

    const displayName = page.getByLabel('Display name');
    await expect(displayName).toHaveAttribute('required', '');
    await page.getByRole('button', { name: /Save on this device/ }).click();
    await expect(displayName).toBeFocused();
  });

  test('agent supports submit, refinement and reset in mock mode', async ({ page }) => {
    await page.goto('/agent');

    const prompt = 'Prepare a practical TypeScript learning plan';
    await page.getByLabel('What would you like to achieve?').fill(prompt);
    await page.getByRole('button', { name: /Create blueprint/ }).click();
    await expect(page.locator('.agent-message-user')).toContainText(prompt);
    await expect(page.getByRole('heading', { name: 'Blueprint' })).toBeVisible();

    const refinement = 'Make the plan shorter and more hands-on';
    await page.getByLabel('Refine the blueprint').fill(refinement);
    await page.getByRole('button', { name: 'Apply' }).click();
    await expect(page.locator('.agent-message-user')).toContainText(refinement);

    await page.getByRole('button', { name: 'Reset' }).click();
    await expect(page.getByText('Your plan will appear here')).toBeVisible();
  });

  test('agent mode controls expose their selected state', async ({ page }) => {
    await page.goto('/agent');
    const chatMode = page.getByRole('button', { name: 'Chat to plan' });
    const buildMode = page.getByRole('button', { name: 'Build preview' });

    await expect(chatMode).toHaveAttribute('aria-pressed', 'true');
    await buildMode.click();
    await expect(buildMode).toHaveAttribute('aria-pressed', 'true');
    await expect(chatMode).toHaveAttribute('aria-pressed', 'false');
  });
});
