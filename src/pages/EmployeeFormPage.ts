import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { EmployeeData } from '../types';

export class EmployeeFormPage extends BasePage {
  readonly name = this.page.locator('#Name');
  readonly email = this.page.locator('#Email');
  readonly age = this.page.locator('#Age');
  readonly salary = this.page.locator('#Salary');
  readonly durationWorked = this.page.locator('#DurationWorked');
  readonly grade = this.page.locator('#Grade');
  readonly welcomeEmail = this.page.locator('#IsWelcomeEmailSent');
  readonly pfSetup = this.page.locator('#IsPFAccountSetupCompleted');
  readonly equipment = this.page.locator('#IsITEquipmentAssigned');
  readonly submit = this.page.getByRole('button', { name: /create employee|save changes|save/i });

  async fill(employee: EmployeeData): Promise<void> {
    await this.name.fill(employee.name);
    await this.email.fill(employee.email);
    await this.age.fill(String(employee.age));
    await this.salary.fill(String(employee.salary));
    await this.durationWorked.fill(String(employee.durationWorked));
    await this.grade.selectOption(String(employee.grade));
    if (employee.welcomeEmail !== undefined) await this.setCheckbox(this.welcomeEmail, employee.welcomeEmail);
    if (employee.pfAccountSetup !== undefined) await this.setCheckbox(this.pfSetup, employee.pfAccountSetup);
    if (employee.itEquipment !== undefined) await this.setCheckbox(this.equipment, employee.itEquipment);
  }

  private async setCheckbox(locator: Locator, checked: boolean): Promise<void> {
    if (checked) await locator.check(); else await locator.uncheck();
  }

  async submitAndWait(): Promise<void> {
    await this.submit.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async expectValidationError(): Promise<void> {
    await expect(this.page.locator('.text-danger').first()).toBeVisible();
  }

  async expectDuplicateResponse(): Promise<void> {
    await expect(this.page.locator('body')).toContainText(/already exists|duplicate|Edit Existing/i);
  }
}
