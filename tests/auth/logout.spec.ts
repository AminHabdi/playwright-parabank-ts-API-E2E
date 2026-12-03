import { test, expect } from '@playwright/test';
import { createAndLoginUser } from '@support/helpers/authHelpers';


test.describe('Log out User', () => {
    test('TC21: Logout invalidates session', async ({ request, page }) => {

        await createAndLoginUser(page, request);
        await page.getByRole('link', { name: 'Log Out' }).click();
        await expect(page).toHaveURL(/parabank\/index\.htm/);
        await page.goto('/parabank/overview.htm');

        await expect(page.getByRole('button', { name: 'Log In' })).toBeVisible();





    });
});