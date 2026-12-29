import { test, expect } from '../src/fixtures/test';
import { EmployeeData } from '../src/types';

test.describe.serial('TR-CREATE / TR-DUP / TR-EDIT / TR-DEL employee lifecycle', () => {
  const suffix = `${Date.now()}-${Math.floor(Math.random() * 10_000)}`;
  const employee: EmployeeData = {
    name: `Playwright Employee ${suffix}`,
    email: `playwright.${suffix}@example.test`,
    age: 42,
    salary: 75000,
    durationWorked: 24,
    grade: 2,
    welcomeEmail: true,
    pfAccountSetup: true,
    itEquipment: false
  };

  test.afterAll(async ({ browser }) => {
    const page = await browser.newPage();
    try {
      await page.goto('/Account/Login');
      await page.locator('#UserName').fill(process.env.ADMIN_USERNAME ?? 'admin');
      await page.locator('#Password').fill(process.env.ADMIN_PASSWORD ?? 'password');
      await page.getByRole('button', { name: /sign in/i }).click();
      await page.goto('/Employee');
      const row = page.locator('tbody tr').filter({ hasText: employee.email });
      if (await row.count()) {
        await row.getByRole('link', { name: /delete/i }).click();
        await page.getByRole('button', { name: /confirm|delete/i }).click();
      }
    } finally { await page.close(); }
  });

  test('administrator creates a valid employee with onboarding selections', async ({ adminLogin, employeeList, employeeForm }) => {
    await employeeList.goto();
    await employeeList.openCreate();
    await employeeForm.fill(employee);
    await employeeForm.submitAndWait();
    await expect(employeeForm.page).toHaveURL(/\/Employee(?:\?|$)/);
    await employeeList.search({ email: employee.email });
    await employeeList.expectEmployeeVisible(employee);
  });

  test('duplicate email is rejected without creating a second employee', async ({ employeeList, employeeForm }) => {
    await employeeList.goto();
    await employeeList.openCreate();
    await employeeForm.fill(employee);
    await employeeForm.submitAndWait();
    await employeeForm.expectDuplicateResponse();
  });

  test('administrator edits the employee and retains the updated record', async ({ employeeList, employeeForm }) => {
    await employeeList.goto();
    await employeeList.search({ email: employee.email });
    await employeeList.openEdit(employee.email);
    await employeeForm.name.fill(`${employee.name} Updated`);
    await employeeForm.salary.fill('80000');
    await employeeForm.submitAndWait();
    await employeeList.search({ email: employee.email });
    await employeeList.expectEmployeeVisible({ name: `${employee.name} Updated`, email: employee.email });
  });

  test('administrator confirms deletion', async ({ employeeList, page }) => {
    await employeeList.goto();
    await employeeList.search({ email: employee.email });
    await employeeList.openDelete(employee.email);
    await expect(page.locator('body')).toContainText(employee.email);
    await page.getByRole('button', { name: /delete|confirm/i }).click();
    await employeeList.search({ email: employee.email });
    await employeeList.expectNoEmployees();
  });
});
