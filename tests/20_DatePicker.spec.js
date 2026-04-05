//Pawan Kumar SDET

import {test, expect} from '@playwright/test'

test('Date Picker', async({page})=>{
    //Step:1    Open url
    await page.goto("https://testautomationpractice.blogspot.com")
    
    //Way 1
    //await page.fill('#datepicker','01/15/2026')

    //Way 2: If wway 1 is not work
    //date Picker
    const year="2023"
    const month="July"
    const date="25"

    await page.click('#datepicker') //open calender

    while(true)
    {
        const currentYear = await page.locator('.ui-datepicker-year').textContent()
        const currentMonth = await page.locator('.ui-datepicker-month').textContent()

        if(currentYear == year && currentMonth == month)
        {
            break;
        }
        //await page.locator('[title="Next"]').click()    //Next
        await page.locator('[title="Prev"]').click()      //To select Past date
}
        const dates = await page.$$("//a[@class='ui-state-default']")
        
        //date selection using loop
        /*for(const dt of dates)

        {
            if(await dt.textContent()==date){
                await dt.click();
                break;
            }
        }*/

        //Date selection - without loop
        //await page.click("//a[@class='ui-state-default'][text()='30']")
                        //OR
        await page.click(`//a[@class='ui-state-default'][text()='${date}']`)
        await page.waitForTimeout(5000)
})