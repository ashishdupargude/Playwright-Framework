import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage.js';
import { InventoryPage } from '../../src/pages/InventoryPage.js';
import { CartPage } from '../../src/pages/CartPage.js';

test('Verify shopping cart and checkout navigation', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await page.goto('/');

    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    await inventoryPage.openCart();

    await expect(cartPage.cartTitle).toBeVisible();

    await expect(cartPage.cartItems).toHaveCount(1);

    await cartPage.proceedToCheckout();

    await expect(page).toHaveURL(/checkout-step-one/);

});