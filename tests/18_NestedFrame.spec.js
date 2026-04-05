import {test, expect} from '@playwright/test'

test('Nested Frame', async({page})=>{
    //Step:1    Open url
    await page.goto("https://play1.automationcamp.ir/frames.html")

    //First we move to Parent Frame bcoz Direct jump is not allowed in child frame
    //Step: 2   Switch to Parent frame
    const parentFrame = await page.frameLocator('#frame1')

    //Step: 2   Switch to Child frame
    const childFrame = parentFrame.frameLocator('#frame2')
    await childFrame.locator('#click_me_2').click()
    await page.waitForTimeout(5000)

    //Assertion or Validate that button is clicked
    await expect(childFrame.locator('#click_me_2')).toHaveText("Clicked")
    await page.waitForTimeout(5000)
}) 
//