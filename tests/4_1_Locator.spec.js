//Session-4(I) : Locating single element

//const{test,expect}=require('@playwright/test');   //Old way to import
import { test,expect } from '@playwright/test';     //New way to import    
test('Locators',async({page})=>{                    //page - built in fixture which used perform browser action (like: launch url, click button, etc)

    await page.goto("https://www.saucedemo.com/")

    //locate id web element and fill user id by using id attribute
    await page.locator('id=user-name').fill('standard_user')
    
    //locate password and fill password by using CSS
     /*1st way*/
    //await page.locator('#password').fill('secret_sauce')
     /*2nd way*/
    await page.fill('#password', 'secret_sauce') // Fill - Fast(recommended) - Clear existing text & enters the new value
    //await page.type('#password', 'secret_sauce')// type - Slow (not used now days) - type vlaue character by character without clearing existing text

    //locate login button using XPATH
    /*1st way*/
    await page.locator("//input[@id='login-button']").click()
    /*2nd way*/
    //await page.click("//input[@id='login-button']");

    //Verify succesfull login
    await expect(page).toHaveURL(/inventory.html/); // verify url
    await expect(page.locator('.title')).toHaveText('Products');    //toHaveText
    await expect(page.locator('.title')).toContainText('Products');    //toContainText
    
    const productElement = page.locator('.title')
    await expect(productElement).toBeVisible()    //Verify web element is visible
})