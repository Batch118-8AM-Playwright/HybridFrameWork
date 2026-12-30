import {expect, Page, Locator} from '@playwright/test'

export class WebPage
{
    page : Page;

    constructor(page1 : Page)
    {
        this.page = page1;   //original reference data --> this.page
    }

    element(myloc : string) : Locator
    {
        return this.page.locator(myloc)
    }

    async enterData(loc : string, mytext : string)
    {
        await this.element(loc).fill(mytext)
    }

    async clickData(loc : string)
    {
        await this.element(loc).click();
    }

    async mouseHover(loc : string)
    {
        await this.element(loc).hover();
    }

    async enterDataFrame(floc : string, loc : string, text : string)
    {
        await this.page.frameLocator(floc).locator(loc).fill(text);
    }

    async clickDataFrame(floc : string, myloc : string)
    {
        await this.page.frameLocator(floc).locator(myloc).click();
    }

    
    async myFile(floc: string, myloc : string, fpath : string)
    {
        await this.page.frameLocator(floc).locator(myloc).setInputFiles(fpath)
    }

    async validateData(loc : string)
    {
        await expect(this.page.locator(loc)).toBeVisible()
    }

    async printText(loc : string)
    {
        console.log(await this.element(loc).textContent())
    }

    async printTextFrame(floc : string , loc : string)
    {
        console.log(await this.page.frameLocator(floc).locator(loc).textContent())
    }

    async appLaunch(url : string, ptitle : string)
    {
       // await this.page.waitForTimeout(2000);
        await this.page.goto(url);
        expect(this.page).toHaveTitle(ptitle)
    }

    async myScreenshot(text : string)
    {
        await this.page.screenshot({path : text})
    }



}