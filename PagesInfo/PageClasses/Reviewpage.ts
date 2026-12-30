import {Page} from '@playwright/test'
import revjson from '../PageJsons/Reviewpage.json'
import {WebPage} from '../../CommonData/CommonInfo'

export class reviewpageclass
{
    page : Page;
    web : WebPage;

    constructor(page : Page)
    {
        this.page = page
        this.web = new WebPage(page)
    }

    async printTextReview()
    {
        await this.web.printText(revjson.XFrameText)
    }

    async printTextFrameReview()
    {
        await this.web.printTextFrame(revjson.XREVIEWFRAME, revjson.XFrameText)
    }


    async clickBack()
    {
        await this.web.clickDataFrame(revjson.XREVIEWFRAME, revjson.XBACK)
    }

}