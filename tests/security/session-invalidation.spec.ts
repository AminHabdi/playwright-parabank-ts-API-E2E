import { test, expect } from '@playwright/test';

test.describe('ParaBank - Security: Session Management', () => {
  test.fail('TC23a: API rejects requests with an invalid session cookie', async ({ request }) => {
    
    const response = await request.get(
      '/parabank/services/bank/customers/12212/accounts',
      { headers: { Cookie: 'JSESSIONID=invalid' } }
    );

    expect([401, 403]).toContain(response.status());
  });

  test('TC23b: DOCUMENTED FINDING - API exposes account data without valid session', async ({ request }) => {
    
    const response = await request.get(
      '/parabank/services/bank/customers/12212/accounts',
      { headers: { Cookie: 'JSESSIONID=invalid' } }
    );

    expect(response.status()).toBe(200);
  });
});

