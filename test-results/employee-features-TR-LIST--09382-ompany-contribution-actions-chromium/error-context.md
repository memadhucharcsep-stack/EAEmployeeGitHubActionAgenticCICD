# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: employee-features.spec.ts >> TR-LIST / TR-PF / TR-DASH / TR-EXP feature coverage >> authenticated details directory exposes PF and company contribution actions
- Location: tests\employee-features.spec.ts:21:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://127.0.0.1:5114/Account/Login
Call log:
  - navigating to "http://127.0.0.1:5114/Account/Login", waiting until "load"

```

# Test source

```ts
  1  | import { expect } from '@playwright/test';
  2  | import { BasePage } from './BasePage';
  3  | 
  4  | export class LoginPage extends BasePage {
  5  |   readonly username = this.page.locator('#UserName');
  6  |   readonly password = this.page.locator('#Password');
  7  |   readonly rememberMe = this.page.locator('#RememberMe');
  8  |   readonly signIn = this.page.getByRole('button', { name: /sign in/i });
  9  | 
  10 |   async goto(): Promise<void> {
> 11 |     await this.page.goto('/Account/Login');
     |                     ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://127.0.0.1:5114/Account/Login
  12 |   }
  13 | 
  14 |   async login(username: string, password: string, rememberMe = false): Promise<void> {
  15 |     await this.goto();
  16 |     await this.username.fill(username);
  17 |     await this.password.fill(password);
  18 |     if (rememberMe) await this.rememberMe.check();
  19 |     await this.signIn.click();
  20 |     await this.page.waitForLoadState('domcontentloaded');
  21 |   }
  22 | 
  23 |   async expectInvalidLogin(): Promise<void> {
  24 |     await expect(this.page.locator('body')).toContainText('Invalid login attempt.');
  25 |   }
  26 | }
  27 | 
```