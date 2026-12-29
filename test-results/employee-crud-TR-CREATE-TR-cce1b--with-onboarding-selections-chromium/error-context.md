# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: employee-crud.spec.ts >> TR-CREATE / TR-DUP / TR-EDIT / TR-DEL employee lifecycle >> administrator creates a valid employee with onboarding selections
- Location: tests\employee-crud.spec.ts:34:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://127.0.0.1:5114/Account/Login
Call log:
  - navigating to "http://127.0.0.1:5114/Account/Login", waiting until "load"

```

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://127.0.0.1:5114/Account/Login
Call log:
  - navigating to "http://127.0.0.1:5114/Account/Login", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '../src/fixtures/test';
  2  | import { EmployeeData } from '../src/types';
  3  | 
  4  | test.describe.serial('TR-CREATE / TR-DUP / TR-EDIT / TR-DEL employee lifecycle', () => {
  5  |   const suffix = `${Date.now()}-${Math.floor(Math.random() * 10_000)}`;
  6  |   const employee: EmployeeData = {
  7  |     name: `Playwright Employee ${suffix}`,
  8  |     email: `playwright.${suffix}@example.test`,
  9  |     age: 42,
  10 |     salary: 75000,
  11 |     durationWorked: 24,
  12 |     grade: 2,
  13 |     welcomeEmail: true,
  14 |     pfAccountSetup: true,
  15 |     itEquipment: false
  16 |   };
  17 | 
  18 |   test.afterAll(async ({ browser }) => {
  19 |     const page = await browser.newPage();
  20 |     try {
> 21 |       await page.goto('/Account/Login');
     |                  ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://127.0.0.1:5114/Account/Login
  22 |       await page.locator('#UserName').fill(process.env.ADMIN_USERNAME ?? 'admin');
  23 |       await page.locator('#Password').fill(process.env.ADMIN_PASSWORD ?? 'password');
  24 |       await page.getByRole('button', { name: /sign in/i }).click();
  25 |       await page.goto('/Employee');
  26 |       const row = page.locator('tbody tr').filter({ hasText: employee.email });
  27 |       if (await row.count()) {
  28 |         await row.getByRole('link', { name: /delete/i }).click();
  29 |         await page.getByRole('button', { name: /confirm|delete/i }).click();
  30 |       }
  31 |     } finally { await page.close(); }
  32 |   });
  33 | 
  34 |   test('administrator creates a valid employee with onboarding selections', async ({ adminLogin, employeeList, employeeForm }) => {
  35 |     await employeeList.goto();
  36 |     await employeeList.openCreate();
  37 |     await employeeForm.fill(employee);
  38 |     await employeeForm.submitAndWait();
  39 |     await expect(employeeForm.page).toHaveURL(/\/Employee(?:\?|$)/);
  40 |     await employeeList.search({ email: employee.email });
  41 |     await employeeList.expectEmployeeVisible(employee);
  42 |   });
  43 | 
  44 |   test('duplicate email is rejected without creating a second employee', async ({ employeeList, employeeForm }) => {
  45 |     await employeeList.goto();
  46 |     await employeeList.openCreate();
  47 |     await employeeForm.fill(employee);
  48 |     await employeeForm.submitAndWait();
  49 |     await employeeForm.expectDuplicateResponse();
  50 |   });
  51 | 
  52 |   test('administrator edits the employee and retains the updated record', async ({ employeeList, employeeForm }) => {
  53 |     await employeeList.goto();
  54 |     await employeeList.search({ email: employee.email });
  55 |     await employeeList.openEdit(employee.email);
  56 |     await employeeForm.name.fill(`${employee.name} Updated`);
  57 |     await employeeForm.salary.fill('80000');
  58 |     await employeeForm.submitAndWait();
  59 |     await employeeList.search({ email: employee.email });
  60 |     await employeeList.expectEmployeeVisible({ name: `${employee.name} Updated`, email: employee.email });
  61 |   });
  62 | 
  63 |   test('administrator confirms deletion', async ({ employeeList, page }) => {
  64 |     await employeeList.goto();
  65 |     await employeeList.search({ email: employee.email });
  66 |     await employeeList.openDelete(employee.email);
  67 |     await expect(page.locator('body')).toContainText(employee.email);
  68 |     await page.getByRole('button', { name: /delete|confirm/i }).click();
  69 |     await employeeList.search({ email: employee.email });
  70 |     await employeeList.expectNoEmployees();
  71 |   });
  72 | });
  73 | 
```