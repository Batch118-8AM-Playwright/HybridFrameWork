
import {Page} from '@playwright/test'
import hjson from '../PageJsons/Homepage.json'    //xpaths from home page
import logdata from '../../MyConfig/ConfigInfo.json'   //appurl, title, us, pwd
import {WebPage} from '../../CommonData/CommonInfo'   

export class hompageclass
{
    page : Page;
    web : WebPage;

    constructor(page : Page)
    {
        this.page = page;
        this.web = new WebPage(page)
    }

    async openApp()
    {
        await this.web.appLaunch(logdata.url, logdata.htitle)
    }

    async checkCompanyLogo()
    {
        await this.web.validateData(hjson.CompanyLogo)
    }

    async checkEmpLogo()
    {
        await this.web.validateData(hjson.EmpLogo)
    }

    async homeTextPrint()
    {
        await this.web.printText(hjson.HomeText)
    }

    async userName()
    {
        await this.web.enterData(hjson.XUN, logdata.username)
    }

    async password()
    {
        await this.web.enterData(hjson.XPWD, logdata.password)
    }

    async clickLogin()
    {   
        await this.web.clickData(hjson.XSUB)
    }

    async ss(text : string)
    {
        await this.web.myScreenshot(text)
    }
}