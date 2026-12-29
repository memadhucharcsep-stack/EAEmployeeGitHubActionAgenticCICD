import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class DetailsPage extends BasePage {
  async goto(): Promise<void> { await this.page.goto('/EmployeeDetails'); }
  async openPf(email: string): Promise<void> {
    await this.page.locator('tbody tr').filter({ hasText: email }).getByRole('link', { name: /pf contribution/i }).click();
  }
  async openCompany(email: string): Promise<void> {
    await this.page.locator('tbody tr').filter({ hasText: email }).getByRole('link', { name: /company contribution/i }).click();
  }
  async expectAmount(amount: string): Promise<void> { await expect(this.page.locator('.amount')).toContainText(amount); }
}
