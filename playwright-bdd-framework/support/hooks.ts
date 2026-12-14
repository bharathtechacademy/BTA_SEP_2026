import { Browser, BrowserContext, Page, chromium } from '@playwright/test';
import { BeforeAll, AfterAll, Before, After , setDefaultTimeout} from '@cucumber/cucumber';

import { CookiesPageSteps } from '../page-objects/page-steps/cookies-page-steps';
import { LoginPageSteps } from '../page-objects/page-steps/login-page-steps';
import { HomePageSteps } from '../page-objects/page-steps/home-page-steps';

export let cookiesPage: CookiesPageSteps;
export let loginPage: LoginPageSteps;
export let homePage: HomePageSteps;

setDefaultTimeout(90*1000);

//Declare the variables to store browser engine, browser context, and page details. 
let browser: Browser;
let context: BrowserContext;
let page: Page;

//Function to launch the browser engine before executing all the scenarios 
BeforeAll(async () => {
    browser = await chromium.launch({ headless: false });
});

//Function to close the browser engine after executing all the scenarios 
AfterAll(async () => {
    await browser.close();
});

//Function to create a browser session and also initialize the page objects before each and every scenario 
Before(async () => {
    context = await browser.newContext();
    page = await context.newPage();
    cookiesPage = new CookiesPageSteps(page);
    loginPage = new LoginPageSteps(page);
    homePage = new HomePageSteps(page);
});

//Function to close the browser session after each and every scenario 
After(async (scenario: any) => {
    if(scenario.result?.status === 'failed') {
        await page.screenshot({ path: `./reports/screenshots/${scenario.pickle.name.replace(/[^a-zA-Z0-9]/g, '_')}.png` }); //scenario.pickle.name is test scenario name
    }
    await context.close();
});

