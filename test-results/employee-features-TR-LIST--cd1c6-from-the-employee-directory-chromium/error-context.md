# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: employee-features.spec.ts >> TR-LIST / TR-PF / TR-DASH / TR-EXP feature coverage >> CSV and Excel exports are downloadable from the employee directory
- Location: tests\employee-features.spec.ts:27:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://127.0.0.1:5114/Employee
Call log:
  - navigating to "http://127.0.0.1:5114/Employee", waiting until "load"

```

# Test source

```ts
  1  | import { expect } from '@playwright/test';
  2  | import { BasePage } from './BasePage';
  3  | import { EmployeeData } from '../types';
  4  | 
  5  | export class EmployeeListPage extends BasePage {
  6  |   readonly table = this.page.locator('.employee-table-card table');
  7  |   readonly rows = this.table.locator('tbody tr');
  8  |   readonly nameFilter = this.page.locator('input[name="searchTerm"]');
  9  |   readonly emailFilter = this.page.locator('input[name="emailTerm"]');
  10 |   readonly gradeFilter = this.page.locator('select[name="gradeFilter"]');
  11 |   readonly searchButton = this.page.getByRole('button', { name: /^search$/i });
  12 |   readonly newEmployee = this.page.getByRole('link', { name: /new employee/i });
  13 | 
> 14 |   async goto(): Promise<void> { await this.page.goto('/Employee'); }
     |                                                 ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://127.0.0.1:5114/Employee
  15 | 
  16 |   async search(filters: { name?: string; email?: string; grade?: string }): Promise<void> {
  17 |     if (filters.name !== undefined) await this.nameFilter.fill(filters.name);
  18 |     if (filters.email !== undefined) await this.emailFilter.fill(filters.email);
  19 |     if (filters.grade !== undefined) await this.gradeFilter.selectOption(filters.grade);
  20 |     await this.searchButton.click();
  21 |   }
  22 | 
  23 |   rowForEmail(email: string) { return this.rows.filter({ hasText: email }); }
  24 |   rowForName(name: string) { return this.rows.filter({ hasText: name }); }
  25 | 
  26 |   async expectEmployeeVisible(employee: Pick<EmployeeData, 'name' | 'email'>): Promise<void> {
  27 |     const row = this.rowForEmail(employee.email);
  28 |     await expect(row).toBeVisible();
  29 |     await expect(row).toContainText(employee.name);
  30 |   }
  31 | 
  32 |   async expectNoEmployees(): Promise<void> {
  33 |     await expect(this.page.locator('.empty-state')).toContainText('No employees found');
  34 |   }
  35 | 
  36 |   async openCreate(): Promise<void> { await this.newEmployee.click(); }
  37 |   async openEdit(email: string): Promise<void> { await this.rowForEmail(email).getByRole('link', { name: /edit/i }).click(); }
  38 |   async openDelete(email: string): Promise<void> { await this.rowForEmail(email).getByRole('link', { name: /delete/i }).click(); }
  39 |   async openDetails(email: string): Promise<void> { await this.rowForEmail(email).getByRole('link', { name: /details/i }).click(); }
  40 | }
  41 | 
```