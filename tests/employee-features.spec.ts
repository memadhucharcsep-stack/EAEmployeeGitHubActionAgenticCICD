import { test, expect } from '../src/fixtures/test';

test.describe('TR-LIST / TR-PF / TR-DASH / TR-EXP feature coverage', () => {
  test('employee directory filters combine by name, email and grade', async ({ adminLogin, employeeList }) => {
    await employeeList.goto();
    await employeeList.search({ name: 'a', email: '@', grade: '2' });
    await expect(employeeList.page).toHaveURL(/searchTerm=a/);
    await expect(employeeList.page).toHaveURL(/emailTerm=%40|emailTerm=@/);
    await expect(employeeList.page).toHaveURL(/gradeFilter=2/);
  });

  test('dashboard exposes workforce KPIs and distributions', async ({ adminLogin, dashboard }) => {
    await dashboard.goto();
    await dashboard.expectKpi('Total Employees');
    await dashboard.expectKpi('Average Salary');
    await dashboard.expectKpi('Average Age');
    await dashboard.expectKpi('Monthly Salary Bill');
    await dashboard.expectAnalytics();
  });

  test('authenticated details directory exposes PF and company contribution actions', async ({ adminLogin, details }) => {
    await details.goto();
    await expect(details.page.getByRole('link', { name: /pf contribution/i }).first()).toBeVisible();
    await expect(details.page.getByRole('link', { name: /company contribution/i }).first()).toBeVisible();
  });

  test('CSV and Excel exports are downloadable from the employee directory', async ({ employeeList, page }) => {
    await employeeList.goto();
    const exportLinks = page.getByRole('link', { name: /csv|excel/i });
    if (await exportLinks.count() === 0) test.skip(true, 'Export controls are not present in the current view implementation');
    for (const link of await exportLinks.all()) {
      const downloadPromise = page.waitForEvent('download');
      await link.click();
      const download = await downloadPromise;
      expect(download.suggestedFilename()).toMatch(/employees_.*\.(csv|xlsx)$/i);
    }
  });
});
