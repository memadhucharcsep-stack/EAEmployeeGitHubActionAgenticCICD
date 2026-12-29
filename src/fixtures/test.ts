import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EmployeeListPage } from '../pages/EmployeeListPage';
import { EmployeeFormPage } from '../pages/EmployeeFormPage';
import { DetailsPage } from '../pages/DetailsPage';
import { DashboardPage } from '../pages/DashboardPage';

type Fixtures = {
  adminLogin: LoginPage;
  employeeList: EmployeeListPage;
  employeeForm: EmployeeFormPage;
  details: DetailsPage;
  dashboard: DashboardPage;
};

export const test = base.extend<Fixtures>({
  adminLogin: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.login(process.env.ADMIN_USERNAME ?? 'admin', process.env.ADMIN_PASSWORD ?? 'password');
    await use(login);
  },
  employeeList: async ({ page }, use) => use(new EmployeeListPage(page)),
  employeeForm: async ({ page }, use) => use(new EmployeeFormPage(page)),
  details: async ({ page }, use) => use(new DetailsPage(page)),
  dashboard: async ({ page }, use) => use(new DashboardPage(page))
});

export { expect };
