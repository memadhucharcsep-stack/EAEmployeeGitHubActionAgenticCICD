# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke.spec.ts >> TR-NAV / TR-AUTH smoke coverage >> public navigation exposes the documented pages
- Location: tests\smoke.spec.ts:6:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://127.0.0.1:5114/
Call log:
  - navigating to "http://127.0.0.1:5114/", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '../src/fixtures/test';
  2  | import { Navigation } from '../src/pages/Navigation';
  3  | import { LoginPage } from '../src/pages/LoginPage';
  4  | 
  5  | test.describe('TR-NAV / TR-AUTH smoke coverage', () => {
  6  |   test('public navigation exposes the documented pages', async ({ page }) => {
  7  |     const nav = new Navigation(page);
> 8  |     await page.goto('/');
     |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://127.0.0.1:5114/
  9  |     await expect(page).toHaveTitle(/EAEmployee/i);
  10 |     await nav.expectSignedOutActions();
  11 |     await nav.openEmployees();
  12 |     await expect(page).toHaveURL(/\/Employee/);
  13 |     await nav.openDashboard();
  14 |     await expect(page).toHaveURL(/Dashboard/);
  15 |     await nav.openAbout();
  16 |     await expect(page).toHaveURL(/About/);
  17 |   });
  18 | 
  19 |   test('invalid administrator login shows a generic error', async ({ page }) => {
  20 |     const login = new LoginPage(page);
  21 |     await login.login(process.env.ADMIN_USERNAME ?? 'admin', 'definitely-not-the-password');
  22 |     await login.expectInvalidLogin();
  23 |   });
  24 | 
  25 |   test('administrator can sign in and sign out', async ({ page }) => {
  26 |     const login = new LoginPage(page);
  27 |     await login.login(process.env.ADMIN_USERNAME ?? 'admin', process.env.ADMIN_PASSWORD ?? 'password');
  28 |     await expect(page.getByRole('button', { name: /logout/i })).toBeVisible();
  29 |     await page.getByRole('button', { name: /logout/i }).click();
  30 |     await expect(page).toHaveURL(/\/$/);
  31 |   });
  32 | });
  33 | 
```