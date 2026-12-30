import {Page} from '@playwright/test'
import addjson from '../PageJsons/AddEmp.json'
import {WebPage} from '../../CommonData/CommonInfo'

export class addempclass
{
    page : Page;
    web : WebPage;
    constructor(page : Page)
    {
        this.page = page;
        this.web = new WebPage(page)
    }

    async checkAddEmpLogo()
    {
        await this.web.validateData(addjson.XADDEMPLogo)
    }

    async enterId(eid : string)
    {
        await this.web.enterDataFrame(addjson.XADDEMPFRAME, addjson.XID, eid)
    }
    async enterFirst(efirst : string)
    {
        await this.web.enterDataFrame(addjson.XADDEMPFRAME, addjson.XFIRST, efirst)
    }
    async enterLast(elast : string)
    {
        await this.web.enterDataFrame(addjson.XADDEMPFRAME, addjson.XLAST, elast)
    }
    async enterMid(emid : string)
    {
        await this.web.enterDataFrame(addjson.XADDEMPFRAME, addjson.XMID, emid)
    }
    async enterNick(enick : string)
    {
        await this.web.enterDataFrame(addjson.XADDEMPFRAME, addjson.XNICK, enick)
    }

    async enterAllEmpData(eid : string, efirst : string, elast : string, emid : string, enick : string)
    {
       await this.web.enterDataFrame(addjson.XADDEMPFRAME, addjson.XID, eid)
       await this.web.enterDataFrame(addjson.XADDEMPFRAME, addjson.XFIRST, efirst)
       await this.web.enterDataFrame(addjson.XADDEMPFRAME, addjson.XLAST, elast)
       await this.web.enterDataFrame(addjson.XADDEMPFRAME, addjson.XMID, emid)
       await this.web.enterDataFrame(addjson.XADDEMPFRAME, addjson.XNICK, enick)
    }

    async myEmpPhoto(text : string)
    {
        await this.web.myFile(addjson.XADDEMPFRAME, addjson.XPHOTO, text)
    }

    async saveButton()
    {
        await this.web.clickDataFrame(addjson.XADDEMPFRAME, addjson.XSAVE)
    }


}