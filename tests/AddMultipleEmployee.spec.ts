import {test , expect} from '@playwright/test'
import {hompageclass} from '../PagesInfo/PageClasses/Homepage'
import {pimpageclass} from '../PagesInfo/PageClasses/Pimpage'
import {addempclass} from '../PagesInfo/PageClasses/AddEmp'
import {reviewpageclass} from '../PagesInfo/PageClasses/Reviewpage'
import excelinfo from 'xlsx'


let hp : hompageclass; 
let pp : pimpageclass;
let ae : addempclass;
let rp : reviewpageclass

test.describe("Test Scenario - Add One Employee", async()=>
{
    function myexceldata(fpath : string, sname : string)
    {
        const wb = excelinfo.readFile(fpath)
        const ws : any = wb.Sheets[sname];
        return excelinfo.utils.sheet_to_json(ws , {header : 1 })
    }
    test.beforeEach(async({page})=>
    {
        hp = new hompageclass(page)
        pp = new pimpageclass(page)
        ae = new addempclass(page)
        rp = new reviewpageclass(page)
    })

    test("Test Case on Handling of Adding One Employee", async({page})=>
    {
        const eReadEmp : any = myexceldata("./OrangeEMP/EmpData.xlsx" , "EmpAdd");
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
        for(let r : number = 1 ; r < eReadEmp.length ;  r++)
        {
        await page.waitForTimeout(500)
        pp.pimHover();
        await page.waitForTimeout(500)
        pp.clickAdd();
        await page.waitForTimeout(2000)
        ae.enterAllEmpData(String(eReadEmp[r][0]), eReadEmp[r][1], eReadEmp[r][2], eReadEmp[r][3], eReadEmp[r][4]);
        await page.waitForTimeout(500)
        ae.myEmpPhoto("./Empphotos/" +eReadEmp[r][1]+".jpg")
        await page.waitForTimeout(2000)
        hp.ss("./TestEvidences/"+eReadEmp[r][1]+"_BeforeSave.jpg")
        ae.saveButton();
        await page.waitForTimeout(3000)
        hp.ss("./TestEvidences/"+eReadEmp[r][1]+"_AfterSave.jpg")
        rp.clickBack();
        await page.waitForTimeout(3000)
        hp.ss("./TestEvidences/"+eReadEmp[r][1]+"_AfterAdd.jpg")
        console.log("Employee added with First name as : " +eReadEmp[r][1])
        await page.waitForTimeout(3000)
        } //for loop ends
    })


   


})
