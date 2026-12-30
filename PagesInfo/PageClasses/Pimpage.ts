import {Page} from '@playwright/test'
import pimjson from '../PageJsons/Pimpage.json'
import {WebPage} from '../../CommonData/CommonInfo'

export class pimpageclass
{
    page : Page
    web : WebPage

    constructor(page :Page)
    {
        this.page = page
        this.web = new WebPage(page)
    }

    async checkPIMLogo()
    {
        await this.web.validateData(pimjson.XPIMLogo)
    }
    async printPIMText()
    {
        await this.web.printText(pimjson.XPIMText)
    }
    async pimHover()
    {
        await this.web.mouseHover(pimjson.XPIM)
    }

    async clickAdd()
    {
        await this.web.clickData(pimjson.XADD)
    }

}