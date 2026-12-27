import { test, expect } from '../fixtures/baseTest';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test.describe('AutomationExercise Products & Cart Suite', () => {
    // let productsPage: ProductsPage;
    // let cartPage: CartPage;

    // test.beforeEach(async ({ page }) => {
    //     productsPage = new ProductsPage(page);
    //     cartPage = new CartPage(page);
    //     await productsPage.goto();
    // }   );

    test('TC_01 — Search for a product', async ({ productsPage }) => {
        const productName = 'Top';
        await productsPage.goto();
        await productsPage.searchProduct(productName);
        await expect(productsPage.searchedProductsHeading).toBeVisible();
    });

    test('TC_02 — Add two products to the cart', async ({ productsPage, cartPage }) => {
        const productName1 = 'Top';
        const productName2 = 'Tshirt';

        await productsPage.goto();
        await productsPage.searchProduct(productName1);
        await productsPage.addProductToCartByName(productName1);

        await productsPage.clickContinueShopping();

        await productsPage.searchProduct(productName2);
        await productsPage.addProductToCartByName(productName2);

        await expect(productsPage.viewCartButton).toBeVisible();
        await productsPage.clickViewCart();
        await expect(cartPage.cartItems).toHaveCount(2);
        await expect(cartPage.getCartRowByProductName(productName1)).toBeVisible();
        await expect(cartPage.getCartRowByProductName(productName2)).toBeVisible();


        await expect(cartPage.proceedToCheckoutButton).toBeVisible();
        await cartPage.proceedToCheckoutButton.click();
    });
});