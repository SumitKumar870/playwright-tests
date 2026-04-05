//Incorrect code - due to incorrect url (Please watch again pawan sdet video)

import{test,expect} from '@playwright/test'

test('DropdownDemo',async({page})=>{

    //open url
    //await page.goto("https://www.w3schools.com/bootstrap/bootstrap_dropdowns.asp")
    await page.goto("https://www.yatra.com/")

    // locate dropdown
    const dropdown= page.locator('#dropdown')

    //click to open dropdown
    await dropdown.click()

    //Locate all dropdown items
    const menu = page.locator('#dropdown .menu li')

    //loop through each option
    for(let i=0; await menu.count(); i++){
        
        //get visible text of each option
        const optionText = await menu.nth(i).textContent()
        console.log(optionText)

        //check for required option ("India")
        await menu.nth(i).click()
        break


    }

    await page.waitForTimeout(5000)

})