import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage.js';
import { InventoryPage } from '../../src/pages/InventoryPage.js';

test('Verify inventory page and products', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await page.goto('/');

    await loginPage.login('standard_user', 'secret_sauce');

    await expect(inventoryPage.pageTitle).toBeVisible();

    await expect(inventoryPage.productItems).toHaveCount(6);

    await expect(inventoryPage.cartIcon).toBeVisible();

});