import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage.js';
import { InventoryPage } from '../../src/pages/InventoryPage.js';
import { CartPage } from '../../src/pages/CartPage.js';

import { CheckoutPage } from '../../src/pages/CheckoutPage.js';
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



test('Verify complete checkout process', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Login
    await page.goto('/');
    await loginPage.login('standard_user', 'secret_sauce');

    // Add product
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    // Open cart
    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(1);

    // Checkout
    await cartPage.proceedToCheckout();

    // Enter customer details
    await checkoutPage.enterCheckoutDetails(
        'Ashish',
        'Dupargude',
        '413001'
    );

    await checkoutPage.continueCheckout();

    // Verify overview
    await expect(page).toHaveURL(/checkout-step-two/);

    // Finish order
    await checkoutPage.finishOrder();

    // Verify confirmation
    await expect(checkoutPage.confirmationMessage).toBeVisible();

});