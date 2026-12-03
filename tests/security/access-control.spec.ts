import { test, expect } from '@playwright/test';
import { createAndLoginUser } from '@support/helpers/authHelpers';


test.describe('Security - Session Management', () => {
    test('TC22: Session ID changes after login (session fixation prevention)', async ({ page, request }) => {
        test.fail(
            true,
            'Known ParaBank – session ID does not rotate after login'
        );

        await page.goto('/parabank/index.htm');
        const beforeLogin = (await page.context().cookies())
            .find(c => c.name === 'JSESSIONID')?.value;
            
        await createAndLoginUser(page, request);

        const afterLogin = (await page.context().cookies())
            .find(c => c.name === 'JSESSIONID')?.value;

        expect(beforeLogin).toBeDefined();
        expect(afterLogin).toBeDefined();
        expect(afterLogin).not.toBe(beforeLogin);
    });
});