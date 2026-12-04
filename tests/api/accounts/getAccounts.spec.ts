import { test, expect } from '@playwright/test';

test.describe('Accounts API - getAccounts', () => {
    test('TC24 - returns accounts for a valid customer', async ({ request }) => {
        const res = await request.get('/parabank/services/bank/customers/12212/accounts',
            {
                headers: {
                    Accept: 'application/json',
                },
            });
        expect(res.status()).toBe(200);
        const body = await res.json();

        console.log(body);
        expect(Array.isArray(body)).toBeTruthy();
        expect(body.length).toBeGreaterThan(0);
    })

});