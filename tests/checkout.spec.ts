import { test, expect } from '../fixtures/baseTest';
// import { AuthPage } from '../pages/AuthPage'; 
// import { ProductsPage } from '../pages/ProductsPage';
// import { CartPage } from '../pages/CartPage';
// import { CheckoutPage } from '../pages/CheckoutPage';
import { newSignupUser } from '../test-data/authData';

test.describe('AutomationExercise E2E Checkout Suite', () => {

    // let authPage: AuthPage;
    // let productsPage: ProductsPage;
    // let cartPage: CartPage;
    // let checkoutPage: CheckoutPage;
    
    // test.beforeEach(async ({ page }) => {
    //     authPage = new AuthPage(page);
    //     productsPage = new ProductsPage(page);
    //     cartPage = new CartPage(page);
    //     checkoutPage = new CheckoutPage(page);

    //     await authPage.goto();
    // });

    test('TC_01 — Complete E2E purchase flow and cleanup', async ({ 
        authPage, productsPage, cartPage, checkoutPage
     }) => {
                
        // 1. Register a fresh user so checkout stays isolated
        const checkoutUser = {
        ...newSignupUser,
        email: `checkout_${Date.now()}@example.com`,
        };

        await authPage.openLoginSignup();
        await authPage.startSignup(checkoutUser.name, checkoutUser.email);
        await authPage.completeAccountRegistration(checkoutUser);
        await expect(authPage.accountCreatedMessage).toBeVisible();
        await authPage.clickContinueAfterAccountCreation();
        await expect(authPage.loggedInAsText).toContainText(checkoutUser.name);

        // 2. Search for and add products to the cart
        await productsPage.goto();
        await productsPage.addProductToCartByName('Blue Top');
        await productsPage.clickContinueShopping();

        await productsPage.addProductToCartByName('Men Tshirt');
        await productsPage.clickViewCart();

        // 3. Verify cart contents and proceed to checkout
        await expect(cartPage.cartItems).toHaveCount(2);
        await expect(cartPage.getCartRowByProductName('Blue Top')).toBeVisible();
        await expect(cartPage.getCartRowByProductName('Men Tshirt')).toBeVisible();
        await cartPage.proceedToCheckoutButton.click();

        // 4. Verify delivery & billing addresses and place order
        await expect(checkoutPage.deliveryAddressBox).toContainText(checkoutUser.address);
        await expect(checkoutPage.billingAddressBox).toContainText(checkoutUser.address);
        await checkoutPage.addOrderComment('Please deliver between 9 AM and 6 PM.');
        await checkoutPage.clickPlaceOrder();

        // 5. Enter payment details and confirm the order
        await checkoutPage.fillPaymentDetails('Leonardo DiCaprio', '4111111111111111', '123', '12', '2028');
        await checkoutPage.confirmOrder();
        await expect(checkoutPage.orderPlacedMessage).toBeVisible();
        await checkoutPage.clickContinue();

        // 6. Clean up the test account
        await authPage.deleteAccount();
        await expect(authPage.accountDeletedMessage).toBeVisible();
    });
});