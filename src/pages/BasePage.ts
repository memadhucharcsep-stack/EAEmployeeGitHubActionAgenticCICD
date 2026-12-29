import { expect, Page } from '@playwright/test';

export abstract class BasePage {
  constructor(public readonly page: Page) {}

  async expectTitleContains(text: string): Promise<void> {
    await expect(this.page).toHaveTitle(new RegExp(text, 'i'));
  }

  async expectHeading(text: string): Promise<void> {
    await expect(this.page.getByRole('heading', { name: text })).toBeVisible();
  }
}
