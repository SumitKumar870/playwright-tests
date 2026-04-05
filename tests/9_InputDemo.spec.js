//Session 9(I) - Need to watch this tutorial again

import {test,expect} from "@playwright/test"

test('inputDemo',async({page})=>{

    //Increasing the timeout only for this test
    //test.setTimeout(60000)    If test exceeds the time, it will fail automatically, It applies to the entire test, not just one step

    //open url - To open the application and wait only for loading DOM content, we used - {waitUntil:'domcontentloaded'}
    await page.goto("https://www.techlistic.com/p/selenium-practice-form.html",{waitUntil:'domcontentloaded'})

    //loating First name input field
    const firstName = page.locator("//input[@name='firstname']")

    /*Verifying - Input box visible or not
                - Input box is empty or not
                - input box is enable or not
                - inputbox is editable or not

                - enter first name in input field
    */
   await expect(firstName).toBeVisible()
   await expect(firstName).toBeEmpty()
   await expect(firstName).toBeEnabled()
   await expect(firstName).toBeEditable()
   await page.waitForTimeout(5000)
   await firstName.fill('Sumit')
   await page.waitForTimeout(3000)  //pause for 3s sec for demo purpose

   //Radio button
   //Locate radio button - year 3
   const year3RadioBtn=page.locator("//input[@value='3']")
   await (year3RadioBtn).check()

   //When radio button is checked - VERIFY it is checked or not
   await expect(year3RadioBtn).toBeChecked()                //“Check that this radio button is checked”
   await expect(year3RadioBtn.isChecked()).toBeTruthy()     //isChecked-“Get true/false", then
                                                            //toBeTruthy()-check if it is true”

    //When radio button is not checked
    const year5RadioBtn=page.locator("//input[@value='5']")
    //await (year5RadioBtn).check()
    //await expect(year5RadioBtn).toBeChecked()   //Verifying radio button 5 selected but it not selected
    //await expect(await year5RadioBtn.toBeTruthy())     //checks the result should be false
    await expect(await year5RadioBtn.isChecked().toBeTruthy())  //ischecked is not right way, use only tobechecked
    await page.waitForTimeout(5000)  //pause for 5 sec for demo purpose

})