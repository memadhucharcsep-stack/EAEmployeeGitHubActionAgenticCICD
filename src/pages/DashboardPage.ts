import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  async goto(): Promise<void> { await this.page.goto('/Home/Dashboard'); }
  async expectKpi(label: string, value?: string): Promise<void> {
    const card = this.page.locator('.stat-card').filter({ hasText: label });
    await expect(card).toBeVisible();
    if (value) await expect(card).toContainText(value);
  }
  async expectAnalytics(): Promise<void> {
    expect(await this.page.locator('.panel').count()).toBeGreaterThan(0);
    await expect(this.page.locator('body')).toContainText('Age Distribution');
    await expect(this.page.locator('body')).toContainText('Grade Breakdown');
  }
}
