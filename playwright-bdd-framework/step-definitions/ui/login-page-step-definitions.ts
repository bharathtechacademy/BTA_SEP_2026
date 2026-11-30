import { Given,When,Then } from '@cucumber/cucumber';
import {cookiesPage,loginPage,homePage} from '../../support/hooks';

//And The login page should be displayed
Then('The login page should be displayed', async function () {
    await loginPage.verifyLoginPageIsLaunchedSuccessfully();
});

//When User enters "<username>" and "<password>"
When('User enters {string} and {string}', async function (username:string, password:string) {
    await loginPage.enterCredentials(username, password);
});

//And Click on the login button
When('Click on the login button', async function () {
    await loginPage.clickOnLoginButton();
});

//Then Login should be "<result>"
Then('Login should be {string}', async function (result:string) {
    if(result === 'success'){
        await homePage.verifyHomePageIsDisplayed();
    } else {
        await loginPage.verifyLoginErrorMessageIsDisplayed();
    }
});

//When User enters "bharattechacademy5@outlook.com"
When('User enters {string}', async function (username:string) {
    await loginPage.enterCredentials(username);
});

//And Click on the forgot Password link
When('Click on the forgot Password link', async function () {
    await loginPage.clickOnForgotPasswordLink();
});

//Then The forgot password confirmation message should be displayed
Then('The forgot password confirmation message should be displayed', async function () {
    await loginPage.verifyForgotPasswordConfirmationMessageIsDisplayed();
});

//And The social media login options should be displayed
Then('The social media login options should be displayed', async function () {
    await loginPage.verifySocialMediaLoginOptionsAreDisplayed();
});