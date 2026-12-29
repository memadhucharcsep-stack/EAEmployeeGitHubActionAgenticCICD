import { expect, Page } from '@playwright/test';

export class Navigation {
  constructor(private readonly page: Page) {}

  link(name: string) { return this.page.getByRole('link', { name: new RegExp(name, 'i') }).first(); }
  async openHome() { await this.link('Home').click(); }
  async openEmployees() { await this.link('Employees').click(); }
  async openDashboard() { await this.link('Dashboard').click(); }
  async openAbout() { await this.link('About').click(); }
  async expectSignedOutActions() {
    await expect(this.link('Login')).toBeVisible();
    await expect(this.link('Register')).toBeVisible();
  }
  async logout() {
    await this.page.getByRole('button', { name: /logout/i }).click();
  }
}
