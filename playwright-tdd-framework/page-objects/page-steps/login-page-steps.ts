import { WebCommons } from "../../commons/ui/web-commons";
import loginPageElements from "../page-elements/login-page-elements.json";
import {Page,expect} from "@playwright/test";

export class LoginPageSteps {

    page: Page;
    web: WebCommons;

    constructor(page: Page){
        this.page = page;
        this.web = new WebCommons(page);
    }

    // Method to launch the application 
    async launchApplication(){
        await this.web.launchTheApplication();
    }

    // Method to verify login pages launched successfully 
    async verifyLoginPageIsLaunchedSuccessfully(){
        await this.web.elementIsVisible(loginPageElements.loginPageHeader);
    }

    //Method to enter credentials With password as an optional parameter 
    async enterCredentials(username: string, password?: string){
        await this.web.enterText(loginPageElements.businessEmailTextBox, username);
        if(password !== undefined){
            await this.web.enterText(loginPageElements.passwordTextBox, password);
        }
    }

    // Method to click on the login button. 
    async clickOnLoginButton(){
        await this.web.click(loginPageElements.loginButton);
    }

    // Method to verify login error message is displayed 
    async verifyLoginErrorMessageIsDisplayed(){
        await this.web.elementIsVisible(loginPageElements.loginErrorMessage);
    }

    // Method to verify the Business Email field is blank
    async verifyBusinessEmailIsBlank(){
        const value = await this.web.getInputValue(loginPageElements.businessEmailTextBox);
        await this.web.compareValues(value, "");
    }

    // Method to verify the Password field is blank
    async verifyPasswordIsBlank(){
        const value = await this.web.getInputValue(loginPageElements.passwordTextBox);
        await this.web.compareValues(value, "");
    }

    // Method to verify required-field validation for the Business Email field
    async verifyBusinessEmailRequiredValidationIsDisplayed(){
        const ariaInvalid = await this.web.getAttribute(loginPageElements.businessEmailTextBox, "aria-invalid");
        await this.web.compareValues(ariaInvalid, "true");
    }

    // Method to verify required-field validation for the Password field
    async verifyPasswordRequiredValidationIsDisplayed(){
        const ariaInvalid = await this.web.getAttribute(loginPageElements.passwordTextBox, "aria-invalid");
        await this.web.compareValues(ariaInvalid, "true");
    }

    // Method to verify the Business Email field has no validation error
    async verifyBusinessEmailHasNoValidationError(){
        const ariaInvalid = await this.web.getAttribute(loginPageElements.businessEmailTextBox, "aria-invalid");
        await this.web.compareValues(ariaInvalid, "false");
    }

    // Method to verify the Password field is masked
    async verifyPasswordIsMasked(){
        const inputType = await this.web.getAttribute(loginPageElements.passwordTextBox, "type");
        await this.web.compareValues(inputType, "password");
    }

    // Method to verify a password value is not exposed in page text
    async verifyPasswordIsNotExposedInPage(password: string){
        const pageText = await this.web.getText(loginPageElements.pageBody);
        expect(pageText).not.toContain(password);
    }

    // Method to verify social media login options displayed on the login page 
    async verifySocialMediaLoginOptionsAreDisplayed(){
        await this.web.elementIsVisible(loginPageElements.googleIcon);
        await this.web.elementIsVisible(loginPageElements.linkedInIcon);
    }

    // Method to verify the signup link is available within the login page 
    async verifySignupLinkIsAvailable(){
        await this.web.elementIsVisible(loginPageElements.signUpLink);
    }

    // Method to click on the sign-up link 
    async clickOnSignUpLink(){
        await this.web.click(loginPageElements.signUpLink);
    }

    // Method to verify the Forgot Password option is available on the login page 
    async verifyForgotPasswordOptionIsAvailable(){
        await this.web.elementIsVisible(loginPageElements.forgotPasswordLink);
    }

    // Method to click on the Forgot Password link
    async clickOnForgotPasswordLink(){
        await this.web.click(loginPageElements.forgotPasswordLink);
    }

    // Method to verify the forgot password confirmation message 
    async verifyForgotPasswordConfirmationMessageIsDisplayed(){
        await this.web.elementIsVisible(loginPageElements.forgotPasswordConfirmationMsg);
    }


}