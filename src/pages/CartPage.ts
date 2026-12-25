import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class CartPage extends BasePage {

    readonly cartTitle: Locator;
    readonly cartItems: Locator;
    readonly continueShoppingButton: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        super(page);

        this.cartTitle = page.getByText('Your Cart');
        this.cartItems = page.locator('.cart_item');
        this.continueShoppingButton = page.getByRole('button', {
            name: 'Continue Shopping'
        });
        this.checkoutButton = page.getByRole('button', {
            name: 'Checkout'
        });
    }

    async getCartItemCount(): Promise<number> {
        return await this.cartItems.count();
    }

    async continueShopping(): Promise<void> {
        await this.continueShoppingButton.click();
    }

    async proceedToCheckout(): Promise<void> {
        await this.checkoutButton.click();
    }
}