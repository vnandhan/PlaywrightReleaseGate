
import { test, expect } from '@playwright/test';

test('Login page should be accessible @smoke', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveTitle(/Swag Labs/);

    await expect(page.locator('#user-name')).toBeVisible();

    await expect(page.locator('#password')).toBeVisible();

    await expect(page.locator('#login-button')).toBeVisible();

});
