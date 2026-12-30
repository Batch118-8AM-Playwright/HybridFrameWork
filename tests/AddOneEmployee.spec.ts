import {test , expect} from '@playwright/test'
import {hompageclass} from '../PagesInfo/PageClasses/Homepage'
import {pimpageclass} from '../PagesInfo/PageClasses/Pimpage'
import {addempclass} from '../PagesInfo/PageClasses/AddEmp'
import {reviewpageclass} from '../PagesInfo/PageClasses/Reviewpage'


let hp : hompageclass; 
let pp : pimpageclass;
let ae : addempclass;
let rp : reviewpageclass

test.describe("Test Scenario - Add One Employee", async()=>
{
    test.beforeEach(async({page})=>
    {
        hp = new hompageclass(page)
        pp = new pimpageclass(page)
        ae = new addempclass(page)
        rp = new reviewpageclass(page)
    })

    test("Test Case on Handling of Adding One Employee", async({page})=>
    {
        test.setTimeout(1000000);
        hp.openApp();
        await page.waitForTimeout(1000)
        hp.userName();
        await page.waitForTimeout(500)
        hp.password();
        await page.waitForTimeout(500)
        hp.clickLogin();
        await page.waitForTimeout(2000)
        pp.printPIMText();
        hp.ss("./TestEvidences/Homepage.jpg")
        pp.pimHover();
        await page.waitForTimeout(500)
        pp.clickAdd();
        await page.waitForTimeout(2000)
        ae.enterAllEmpData("454545", "Flower", "Rainbow", "Climate", "Fly");
        await page.waitForTimeout(500)
        ae.myEmpPhoto("./Empphotos/Ethan.jpg")
        await page.waitForTimeout(2000)
        hp.ss("./TestEvidences/AfterDataenter.jpg")
        ae.saveButton();
        await page.waitForTimeout(3000)
        hp.ss("./TestEvidences/AfterDataSaved.jpg")
        rp.clickBack();
        await page.waitForTimeout(3000)
        hp.ss("./TestEvidences/AfterEmployeeadded.jpg")
        await page.waitForTimeout(3000)
    })


   


})
