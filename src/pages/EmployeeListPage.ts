import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { EmployeeData } from '../types';

export class EmployeeListPage extends BasePage {
  readonly table = this.page.locator('.employee-table-card table');
  readonly rows = this.table.locator('tbody tr');
  readonly nameFilter = this.page.locator('input[name="searchTerm"]');
  readonly emailFilter = this.page.locator('input[name="emailTerm"]');
  readonly gradeFilter = this.page.locator('select[name="gradeFilter"]');
  readonly searchButton = this.page.getByRole('button', { name: /^search$/i });
  readonly newEmployee = this.page.getByRole('link', { name: /new employee/i });

  async goto(): Promise<void> { await this.page.goto('/Employee'); }

  async search(filters: { name?: string; email?: string; grade?: string }): Promise<void> {
    if (filters.name !== undefined) await this.nameFilter.fill(filters.name);
    if (filters.email !== undefined) await this.emailFilter.fill(filters.email);
    if (filters.grade !== undefined) await this.gradeFilter.selectOption(filters.grade);
    await this.searchButton.click();
  }

  rowForEmail(email: string) { return this.rows.filter({ hasText: email }); }
  rowForName(name: string) { return this.rows.filter({ hasText: name }); }

  async expectEmployeeVisible(employee: Pick<EmployeeData, 'name' | 'email'>): Promise<void> {
    const row = this.rowForEmail(employee.email);
    await expect(row).toBeVisible();
    await expect(row).toContainText(employee.name);
  }

  async expectNoEmployees(): Promise<void> {
    await expect(this.page.locator('.empty-state')).toContainText('No employees found');
  }

  async openCreate(): Promise<void> { await this.newEmployee.click(); }
  async openEdit(email: string): Promise<void> { await this.rowForEmail(email).getByRole('link', { name: /edit/i }).click(); }
  async openDelete(email: string): Promise<void> { await this.rowForEmail(email).getByRole('link', { name: /delete/i }).click(); }
  async openDetails(email: string): Promise<void> { await this.rowForEmail(email).getByRole('link', { name: /details/i }).click(); }
}
