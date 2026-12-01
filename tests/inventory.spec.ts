
import { test, expect } from '@playwright/test';

test('User can login and access inventory @regression', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory/);

    await expect(page.locator('.inventory_list')).toBeVisible();

    await expect(page.locator('.inventory_item')).toHaveCount(6);

});
