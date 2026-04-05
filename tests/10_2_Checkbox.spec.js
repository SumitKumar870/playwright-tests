import {test, expect} from '@playwright/test'
test('checkboxes',async({page})=>{

    //Open url
    await page.goto('https://www.techlistic.com/p/selenium-practice-form.html',{waitUntil:"domcontentloaded"})

    //locate checkboxes
    const utfcheckbox=page.locator('#tool-0')
    const protractorCheckbox=page.locator('#tool-1')
    const seleniumCheckbox=page.locator('#tool-2')

    //Helper method - If we get multiple matching element while using the css selector then helper method help

    //Selecting first checkbox
    //await page.locator("//input[@type='checkbox']").first().check();

    //Selecting last checkbox
    //await page.locator("//input[@type='checkbox']").last().check();

    //Selecting checkbox by index (indexing stard from 0) - here selecting 2nd checkbox
    //await page.locator("//input[@type='checkbox']").nth(1).check();

    //To select multiplr/all 5 checkbox together
    /*const allCheckbox = await page.locator("//input[@type='checkbox']").all();
    for (const checkbox of allCheckbox){
        await checkbox.check();
    }*/

    /*
    const allCheckbox = await page.locator("//input[@type='checkbox']").all();

    const checkboxCount = await page.locator("//input[@type='checkbox']").count()

    expect(checkboxCount).toBeGreaterThan(0)
    for (const checkbox of allCheckbox)
        {
        await checkbox.check();
        }
    */

    /*If incorrect locator (//input[@type='checkbox123']) is given then also error will not come so we count 
      how much locator, we will get with that matching locator and it should greater than 0*/

    //With incorrect locator - test case will Fail
    //const allCheckbox1 = await page.locator("//input[@type='checkbox12']").all();   
    //const checkboxCount1 = await page.locator("//input[@type='checkbox12']").count()    

    //With correct locator - test case will Pass
    const allCheckbox1 = await page.locator("//input[@type='checkbox']").all();   
    const checkboxCount1 = await page.locator("//input[@type='checkbox']").count() 

    expect(checkboxCount1).toBeGreaterThan(0)
    for (const checkbox of allCheckbox1)
        {
        await checkbox.check();
        }

    await page.waitForTimeout(5000);    //Demo purpose
    }

    