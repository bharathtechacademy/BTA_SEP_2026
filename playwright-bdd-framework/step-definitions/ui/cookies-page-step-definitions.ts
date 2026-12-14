import { Given,When,Then } from '@cucumber/cucumber';
import {cookiesPage,loginPage,homePage} from '../../support/hooks';

//Given Launch the Creatio CRM application
Given('Launch the Creatio CRM application', async function () {
    await loginPage.launchApplication();
});

//Then The cookies page should be displayed
Then('The cookies page should be displayed', async function () {
    await cookiesPage.verifyCookiesPopupIsDisplayed();
});

//And The consent message should be visible in the cookies pop-up
Then('The consent message should be visible in the cookies pop-up', async function (expContent: string) {
    await cookiesPage.verifyCookiesPopupContent(expContent);
});

//And The cookies page logos should be visible
Then('The cookies page logos should be visible', async function () {
    await cookiesPage.verifyCookiesPopupLogosAreDisplayed();
});

//And The cookies page switch buttons should be visible
Then('The cookies page switch buttons should be visible', async function () {
    await cookiesPage.verifyCookiesPopupSwitchButtonsAreDisplayed();
});

//And The cookies page selection buttons should be visible
Then('The cookies page selection buttons should be visible', async function () {
    await cookiesPage.verifyCookiesPopupSelectionButtonsAreDisplayed();
});

//And The cookies page show details link should be visible
Then('The cookies page show details link should be visible', async function () {
    await cookiesPage.verifyCookiesPopupShowDetailsLinkIsDisplayed();
});

//When User clicks on the show Details link
When('User clicks on the show Details link', async function () {
    await cookiesPage.clickOnShowDetailsLink();
});

//Then Cookies pop-up should be displayed in the expanded view
Then('Cookies pop-up should be displayed in the expanded view', async function () {
    await cookiesPage.verifyCookiesPopupExpandedViewIsDisplayed();
});

//When User clicks on the "allow all" button
When('User clicks on the {string} button', async function (buttonName:string) {
    await cookiesPage.clickOnSelectionButton(buttonName);
});

//Then The cookies pop-up should be closed
Then('The cookies pop-up should be closed', async function () {
    await cookiesPage.verifyCookiesPopupIsClosed();
});
