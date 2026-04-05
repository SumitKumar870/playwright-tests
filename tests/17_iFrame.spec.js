//YTchannel: Software Testing Mentor
//https://www.w3schools.com/jsref/tryit.asp?filename=tryjsref_onclick

import{test,expect} from '@playwright/test'

test("iFrame", async({page})=>{
    await page.goto("https://www.w3schools.com/jsref/tryit.asp?filename=tryjsref_onclick")

    //1.    page.frameLocator() - Recommended - Just go inside the iframe and find elements directly. No need to switch frames manually
    const pageIframe = page.frameLocator('//*[@id="iframeResult"]');
    await page.waitForTimeout(3000)
    await pageIframe.locator("//button[normalize-space()='Click me']").click()
    await page.waitForTimeout(3000)
    await page.locator("//button[@id='runbtn']").click()
    await page.waitForTimeout(3000)

    //2.    locator.contentFrame() - First get the iframe, then enter it, then work inside it. More Steps
    // const locator = page.locator('//*[@id="iframeResult"]')
    // const iFrameLocator = locator.contentFrame()
    // await iFrameLocator.locator("//button[normalize-space()='Click me']").click()



})
