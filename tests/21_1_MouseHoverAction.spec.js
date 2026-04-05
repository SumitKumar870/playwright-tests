import {test, expect} from 'playwright/test'

test('Mouse Hover Action', async({page})=>{

    //Open Url
    await page.goto('https://the-internet.herokuapp.com/hovers')

    //hover(): move mouse over the element(mouse hover action)
    await page.locator('.figure').first().hover()

    //verify name:user1
    //Texxt selector: it locates element by the visible text on the page
    await expect(page.locator('text=name: user1')).toBeVisible()

    await page.waitForTimeout(3000)
})
