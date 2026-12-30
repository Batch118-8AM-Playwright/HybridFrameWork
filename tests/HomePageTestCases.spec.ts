import {test , expect} from '@playwright/test'
import {hompageclass} from '../PagesInfo/PageClasses/Homepage'

let hp : hompageclass; 

test.describe("Test Scenario - Handling Home page", async()=>
{
    test.beforeEach(async({page})=>
    {
        hp = new hompageclass(page)
    })

    test("Test Case to Launch my Application and check the Title", async({page})=>
    {
        hp.openApp();
        await page.waitForTimeout(3000);
    })
    test("Test Case to check the Orange HRM Logo", async({page})=>
    {
        hp.openApp();
        await page.waitForTimeout(1000);
        hp.checkCompanyLogo();
    })
    test("Test Case to check the Empployee Logo", async({page})=>
    {
        hp.openApp();
        await page.waitForTimeout(1000);
        hp.checkEmpLogo();
    })
    test("Test Case to Print the Text in the Home Page", async({page})=>
    {
        hp.openApp();
        await page.waitForTimeout(1000);
        hp.homeTextPrint();
    })

    test("Test Case to Login into the application", async({page})=>
    {
        hp.openApp();
        await page.waitForTimeout(1000);
        hp.userName()
        hp.password()
        hp.clickLogin();
        await page.waitForTimeout(3000);
    })


})
