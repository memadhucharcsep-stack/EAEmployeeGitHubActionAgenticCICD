import { test, expect } from '../src/fixtures/test';
import { Navigation } from '../src/pages/Navigation';
import { LoginPage } from '../src/pages/LoginPage';

test.describe('TR-NAV / TR-AUTH smoke coverage', () => {
  test('public navigation exposes the documented pages', async ({ page }) => {
    const nav = new Navigation(page);
    await page.goto('/');
    await expect(page).toHaveTitle(/EAEmployee/i);
    await nav.expectSignedOutActions();
    await nav.openEmployees();
    await expect(page).toHaveURL(/\/Employee/);
    await nav.openDashboard();
    await expect(page).toHaveURL(/Dashboard/);
    await nav.openAbout();
    await expect(page).toHaveURL(/About/);
  });

  test('invalid administrator login shows a generic error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(process.env.ADMIN_USERNAME ?? 'admin', 'definitely-not-the-password');
    await login.expectInvalidLogin();
  });

  test('administrator can sign in and sign out', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(process.env.ADMIN_USERNAME ?? 'admin', process.env.ADMIN_PASSWORD ?? 'password');
    await expect(page.getByRole('button', { name: /logout/i })).toBeVisible();
    await page.getByRole('button', { name: /logout/i }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});
