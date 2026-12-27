import { Page, Locator} from '@playwright/test'

export class ProductsPage{
    readonly page : Page;
    readonly searchInput : Locator;
    readonly submitSearchButton : Locator;
    readonly searchedProductsHeading : Locator;
    readonly productCard : Locator;
    readonly continueShoppingButton : Locator;
    readonly viewCartButton : Locator;

    constructor (page : Page) {
        this.page = page;
        this.searchInput = page.locator('#search_product');
        this.submitSearchButton = page.locator('#submit_search');
        this.searchedProductsHeading = page.getByRole('heading', { name: 'Searched Products' });
        this.productCard = page.locator('.product-image-wrapper');
        this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
        this.viewCartButton = page.getByRole('link', { name: 'View Cart' });
    }

    async goto(){
        await this.page.goto('https://automationexercise.com/products');
    }
    async addProductToCartByName(productName : string){
        const productCard = this.productCard.filter({ hasText: productName }).first();
        await productCard.hover();
        await productCard.locator('.overlay-content .add-to-cart').click();
    }
    async searchProduct(productName : string){
        await this.searchInput.fill(productName);
        await this.submitSearchButton.click();
    }
    async clickContinueShopping(){
        await this.continueShoppingButton.click();
    }

    async clickViewCart(){
        await this.viewCartButton.click();
    }
}