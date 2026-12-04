import { test, expect } from '@playwright/test';

test.describe('Transactions API', () => {
    test('TC27 returns transactions for a valid account', async ({ request }) => {
        const res = await request.get('parabank/services/bank/accounts/13344/transactions',
            {
                headers: {
                    Accept: 'application/json',
                },
            }
        );
        expect(res.status()).toBe(200);
        expect(Array.isArray(await res.json())).toBeTruthy();

    });

    test('TC28 - returns transactions on a specific date', async ({ request }) => {
        const date = '2024-01-01';
        const res = await request.get(
            `parabank/services/bank/accounts/13344/transactions/onDate/${date}`,
            {
                headers: { Accept: 'application/json' },
            }
        );

        expect(res.status()).toBe(200);

        const body = await res.json();
        expect(Array.isArray(body)).toBeTruthy();
        body.forEach((tx: any) => expect(tx.date).toBe(date));
    });
});