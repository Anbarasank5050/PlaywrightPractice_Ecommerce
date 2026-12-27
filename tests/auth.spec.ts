import {test, expect} from '../fixtures/baseTest'
// import { AuthPage } from '../pages/AuthPage'
import { invalidLoginUser, newSignupUser} from '../test-data/authData';

const createUniqueUser = (prefix: string) => ({
  ...newSignupUser,
  email: `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}@testmail.com`,
});

test.describe('AutomationExercise Auth & Account Lifecycle Suite', () => { 
    // let authPage : AuthPage;

    // test.beforeEach( async({page}) => {
    //     authPage = new AuthPage(page);

    //     await authPage.goto();
    //     await authPage.openLoginSignup();
    // });

    // Automatically freezes the browser if ANY test fails so you can scan elements!
    // test.afterEach(async ({ page }, testInfo) => {
    // if (
    //     testInfo.status !== testInfo.expectedStatus &&
    //     !process.env.CI
    // ) {
    //     await page.pause();
    // }
    // });

    test('TC_01 — New User Registration & Account Cleanup', async ({ authPage })=> {
        const user = createUniqueUser('tc01')
        await authPage.startSignup(user.name, user.email)
        await authPage.completeAccountRegistration(newSignupUser);
        await expect(authPage.accountCreatedMessage).toBeVisible();
        await authPage.clickContinueAfterAccountCreation();
        await expect(authPage.loggedInAsText).toContainText(user.name);
        await authPage.deleteAccount();
        await expect(authPage.accountDeletedMessage).toBeVisible()
        })

    test('TC_02 — Duplicate Email Signup', async ({ authPage })=> {
        const user = createUniqueUser('tc01')
        await authPage.startSignup(user.name, user.email)
        await authPage.completeAccountRegistration(newSignupUser);
        await expect(authPage.accountCreatedMessage).toBeVisible();
        await authPage.clickContinueAfterAccountCreation();
        await expect(authPage.loggedInAsText).toContainText(user.name);
        await authPage.logout();
        await authPage.openLoginSignup();
        await authPage.startSignup(user.name, user.email)
        await expect(authPage.duplicateEmailErrorMessage).toBeVisible();
        })
    
    test('TC_03 — Valid Login & Logout: Using a freshly registered email', async ({ authPage })=> {
        const user = createUniqueUser('tc03')
        await authPage.startSignup(user.name, user.email)
        await authPage.completeAccountRegistration(newSignupUser);
        await expect(authPage.accountCreatedMessage).toBeVisible();
        await authPage.clickContinueAfterAccountCreation();
        await expect(authPage.loggedInAsText).toContainText(user.name);
        await authPage.logout();
        await authPage.openLoginSignup();
        await authPage.login(user.email, user.password);
        await expect(authPage.loggedInAsText).toContainText(user.name)
        })
    
        test('TC_04 — Invalid Login Credentials', async ({ authPage })=> {
        await authPage.login(invalidLoginUser.email, invalidLoginUser.password);
        await expect(authPage.loginErrorMessage).toContainText('incorrect')
        })
    
})