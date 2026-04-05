//Session - 8	-	Soft Assertion  => LEarn again due to good understanding
import {test,expect} from "@playwright/test"

test('SoftAssertions', async({page})=>{

//Open URL
await page.goto('https://www.saucedemo.com/')
/*
//=====================HARD ASSERTION: Jaha bhi error ayega uske aage ka code run nhi hoga===========================
//Verify Page Title
await expect(page).toHaveTitle('Swag Lab')      //Actual Title-Swag Labs

//Verify Page URL
await expect(page).toHaveURL('https://www.saucedemo.com/')
*/

//============SOFT ASSERTION: Jaha error ayega uske aage ka code run hoga, error last me dega=====================
//Verify Page Title
await expect.soft(page).toHaveTitle('Swag Lab1')      //Correct Title - Swag Lab

//Verify Page URL
await expect.soft(page).toHaveURL('https://www.saucedemo1.com/')    //Correct URL - 'https://www.saucedemo.com/'
    const usernameInput = page.locator('#user-name')
    const passwordInput = page.locator('#password')
    const loginButton = page.locator('#login-button')
    const errorMsg = page.locator('[data-test="error"]')

    await usernameInput.fill('standard_user');
    await page.waitForTimeout(5000)    //Pause for 5 sec

    await passwordInput.fill('secret_sauce');

    await page.waitForTimeout(5000)    //Pause for 5 sec
//We can add the time and can see the url in slow mode and verify where is error has been occurs
})