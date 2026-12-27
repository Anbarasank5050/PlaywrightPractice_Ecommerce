import { Page, Locator} from '@playwright/test'
import { LoginCredentials, SignupUser, newSignupUser } from '../test-data/authData';

export class AuthPage {
    readonly page : Page;
    readonly signupLogin : Locator;
    readonly loginEmail : Locator;
    readonly loginPassword : Locator;
    readonly loginbutton : Locator;
    readonly loginErrorMessage : Locator;
    readonly signupName : Locator;
    readonly signupEmail : Locator;
    readonly signupButton : Locator;
    readonly duplicateEmailErrorMessage : Locator;
    readonly genderMrRadioButton : Locator;
    readonly genderMrsRadioButton : Locator;
    readonly signupPassword : Locator;
    readonly dayDropdown : Locator;
    readonly monthDropdown : Locator;
    readonly yearDropdown : Locator;
    readonly firstNameInput : Locator;
    readonly lastNameInput : Locator;
    readonly companyInput : Locator;
    readonly addressInput : Locator;
    readonly countryDropdown : Locator;
    readonly stateInput : Locator;
    readonly cityInput : Locator;
    readonly zipcodeInput : Locator;
    readonly mobileNumberInput : Locator;
    readonly createAccountButton : Locator;
    readonly accountCreatedMessage : Locator;
    readonly continueButton : Locator;
    readonly deleteAccountButton : Locator;
    readonly accountDeletedMessage : Locator;
    readonly logoutLink : Locator;
    readonly loggedInAsText : Locator;

    constructor (page : Page) {
        this.page = page;
        this.signupLogin = page.locator('a[href="/login"]');
        this.loginEmail = page.locator('input[data-qa="login-email"]');
        this.loginPassword = page.locator('input[data-qa="login-password"]');
        this.loginbutton = page.locator('button[data-qa="login-button"]');
        this.loginErrorMessage = page.locator('p').filter({ hasText: 'Your email or password is incorrect!' });
        this.loggedInAsText = page.locator('a').filter({ hasText: 'Logged in as' });
        this.signupName = page.locator('input[data-qa="signup-name"]');
        this.signupEmail = page.locator('input[data-qa="signup-email"]');
        this.signupButton = page.locator('button[data-qa="signup-button"]');
        this.duplicateEmailErrorMessage = page.locator('p').filter({ hasText: 'Email Address already exist!' });
        this.genderMrRadioButton = page.locator('#id_gender1');
        this.genderMrsRadioButton = page.locator('#id_gender2');
        this.signupPassword = page.locator('#password');
        this.dayDropdown = page.locator('#days');
        this.monthDropdown = page.locator('#months');
        this.yearDropdown = page.locator('#years');
        this.firstNameInput = page.locator('#first_name');
        this.lastNameInput = page.locator('#last_name');
        this.companyInput = page.locator('#company');
        this.addressInput = page.locator('[data-qa="address"]');
        this.countryDropdown = page.locator('#country');
        this.stateInput = page.locator('#state');
        this.cityInput = page.locator('#city');
        this.zipcodeInput = page.locator('#zipcode');
        this.mobileNumberInput = page.locator('#mobile_number');
        this.createAccountButton = page.locator('[data-qa="create-account"]');
        this.accountCreatedMessage = page.locator('p').filter({ hasText: 'Congratulations! Your new account has been successfully created!' });
        this.continueButton = page.locator('[data-qa="continue-button"]');
        this.deleteAccountButton = page.locator('a[href="/delete_account"]');
        this.accountDeletedMessage = page.locator('p').filter({ hasText: 'Your account has been permanently deleted!' });
        this.logoutLink = page.locator('a[href="/logout"]');
    }

    async goto() {
        await this.page.goto('https://automationexercise.com/')
    }

    async openLoginSignup() {
        await this.signupLogin.click();
    }
    
    async login(email : string, password : string) {
        await this.loginEmail.fill(email);
        await this.loginPassword.fill(password);
        await this.loginbutton.click();
    }

    async clickContinueAfterAccountCreation() {
        await this.continueButton.click();
    }

    async startSignup(name : string, email : string) {
        await this.signupName.fill(name);
        await this.signupEmail.fill(email);
        await this.signupButton.click();
    }

    async completeAccountRegistration(customer : SignupUser) {
        if (customer.gender === 'Mr') {
            await this.genderMrRadioButton.check();
        } else {
            await this.genderMrsRadioButton.check();
        }
        await this.signupPassword.fill(customer.password);
        await this.dayDropdown.selectOption(customer.day);
        await this.monthDropdown.selectOption(customer.month);
        await this.yearDropdown.selectOption(customer.year);
        await this.firstNameInput.fill(customer.firstname);
        await this.lastNameInput.fill(customer.lastname);
        await this.companyInput.fill(customer.company);
        await this.addressInput.fill(customer.address);
        await this.countryDropdown.selectOption(customer.country);
        await this.stateInput.fill(customer.state);
        await this.cityInput.fill(customer.city);
        await this.zipcodeInput.fill(customer.zipcode);
        await this.mobileNumberInput.fill(customer.mobilenumber);
        await this.createAccountButton.click();
    }

    async deleteAccount() {
        await this.deleteAccountButton.click();
    }

    async logout() {
        await this.logoutLink.click();
    }
        
}