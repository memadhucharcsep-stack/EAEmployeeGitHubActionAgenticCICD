import { test, expect } from '@playwright/test';
import { EmployeeApiResponse } from '../src/types';

const apiKey = process.env.API_KEY;

test.describe('TR-API employee API contract', () => {
  test.beforeEach(() => {
    test.skip(!apiKey, 'Set API_KEY to execute the protected API contract tests');
  });

  test('missing and incorrect API keys return 401', async ({ request }) => {
    const missing = await request.get('/api/employees');
    expect(missing.status()).toBe(401);
    const incorrect = await request.get('/api/employees', { headers: { 'X-Api-Key': 'incorrect-key' } });
    expect(incorrect.status()).toBe(401);
  });

  test('valid API key returns a paginated employee envelope', async ({ request }) => {
    const response = await request.get('/api/employees', { headers: { 'X-Api-Key': apiKey! } });
    expect(response.status()).toBe(200);
    const body = await response.json() as EmployeeApiResponse;
    expect(body).toEqual(expect.objectContaining({ page: 1, pageSize: 10 }));
    expect(body.data.length).toBeLessThanOrEqual(10);
    expect(body.data.map(employee => employee.id)).toEqual([...body.data].map(employee => employee.id).sort((a, b) => a - b));
  });

  test('page and pageSize are normalized', async ({ request }) => {
    const response = await request.get('/api/employees?page=0&pageSize=0', { headers: { 'X-Api-Key': apiKey! } });
    expect(response.status()).toBe(200);
    const body = await response.json() as EmployeeApiResponse;
    expect(body.page).toBe(1);
    expect(body.pageSize).toBe(1);
  });

  test('unknown employee id returns 404 with an error payload', async ({ request }) => {
    const response = await request.get('/api/employees/2147483647', { headers: { 'X-Api-Key': apiKey! } });
    expect(response.status()).toBe(404);
    expect((await response.json()).error).toContain('not found');
  });
});
