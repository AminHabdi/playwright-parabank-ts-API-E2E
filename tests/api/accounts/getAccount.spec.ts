import { test, expect } from '@playwright/test';

test.describe('Accounts API - getAccount', () => {
    test('TC25 returns account for valid account ID', async ({ request }) => {
        const res = await request.get('/parabank/services/bank/customers/12212',
            {
                headers: {
                    Accept: 'application/json',
                },
            });
        expect(res.status()).toBe(200);
        expect(await res.json()).toMatchObject({id: 12212});
        expect(await res.json()).toMatchObject({firstName: 'John'});

    });
    test('TC26 returns account for invalid account ID', async ({ request }) => {
        const res = await request.get('/parabank/services/bank/customers/1229999992',
            {
                headers: {
                    Accept: 'application/json',
                },
            });
        expect([400, 401]).toContain(res.status());    
         const body = await res.json().catch(() => ({}));
        expect(body).not.toHaveProperty('id');

        console.log(body);
    

    });
});  