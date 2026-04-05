import {test, expect} from 'playwright/test'


test('Double Click Action', async({page})=>{

    //Open Url
    await page.goto('https://testpages.eviltester.com/pages/interaction/javascript-events/')
    
    //Double Click on button
    await page.locator('#ondoubleclick').dblclick()

    //Verify after double click status text become 'Event Triggered'
    await expect(page.locator('#ondoubleclickstatus')).toHaveText('Event Triggered')

    await page.waitForTimeout(3000)

})