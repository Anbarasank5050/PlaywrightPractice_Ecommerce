import { test as base } from '@playwright/test';
import { AuthPage } from '../pages/AuthPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

// 1. Define the custom fixture types
type MyFixtures = {
  authPage: AuthPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

// 2. Extend Playwright's base test with your Page Objects
export const test = base.extend<MyFixtures>({
  authPage: async ({ page }, use) => {
    await use(new AuthPage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

export { expect } from '@playwright/test';

// import {test as base} from '@playwright/test';
// import { AuthPage } from '../pages/AuthPage';

// type MyFixtures = {
//   authPage: AuthPage;
// };

// export const test = base.extend<MyFixtures>({
//     authPage: async ({page}, use) => {
//         const authPage = new AuthPage(page);
//         await authPage.goto();
//         await authPage.openLoginSignup();
//         await use(authPage); // <-- Hands the ready-to-use page to your test
//     }
// });

// export { expect } from '@playwright/test';