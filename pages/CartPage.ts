import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly cartItems: Locator;
    readonly proceedToCheckoutButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.cartItems = page.locator('#cart_info_table tbody tr');
        this.proceedToCheckoutButton = page.locator('.check_out');
    }

    async goto() {
        await this.page.goto('https://automationexercise.com/view_cart');
    }

    getCartRowByProductName(productName: string): Locator {
        return this.cartItems.filter({ hasText: productName });
    }
}