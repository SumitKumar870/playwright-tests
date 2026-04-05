//YTchannel: Mukesh Otwani

import{test,expect} from '@playwright/test'

test("Handle Frame", async({page})=>{
    await page.goto("https://docs.oracle.com/javase/8/docs/api/")

    const allFrame = page.frames()
    console.log("Total Frame: ", allFrame.length)

    const LeftUpFrame = await page.frameLocator("//frame[@name='packageListFrame']")
    await LeftUpFrame.locator("//a[text()='java.applet']").click()

    await page.waitForTimeout(5000)
    const LeftDownFrame = await page.frame("packageFrame")
    await LeftDownFrame.locator("//span[normalize-space()='AppletContext']").click()
   
    await page.pause()

})