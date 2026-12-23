import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class InventoryPage extends BasePage {

    readonly pageTitle: Locator;
    readonly cartIcon: Locator;
    readonly productItems: Locator;
    readonly sortDropdown: Locator;

    constructor(page: Page) {
        super(page);

        this.pageTitle = page.getByText('Products');
        this.cartIcon = page.locator('.shopping_cart_link');
        this.productItems = page.locator('.inventory_item');
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    }

    async getProductCount(): Promise<number> {
        return await this.productItems.count();
    }

    async openCart(): Promise<void> {
        await this.cartIcon.click();
    }

    async sortProducts(option: string): Promise<void> {
        await this.sortDropdown.selectOption(option);
    }
}