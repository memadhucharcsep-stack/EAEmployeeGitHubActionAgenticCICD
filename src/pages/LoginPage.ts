import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly username = this.page.locator('#UserName');
  readonly password = this.page.locator('#Password');
  readonly rememberMe = this.page.locator('#RememberMe');
  readonly signIn = this.page.getByRole('button', { name: /sign in/i });

  async goto(): Promise<void> {
    await this.page.goto('/Account/Login');
  }

  async login(username: string, password: string, rememberMe = false): Promise<void> {
    await this.goto();
    await this.username.fill(username);
    await this.password.fill(password);
    if (rememberMe) await this.rememberMe.check();
    await this.signIn.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async expectInvalidLogin(): Promise<void> {
    await expect(this.page.locator('body')).toContainText('Invalid login attempt.');
  }
}
