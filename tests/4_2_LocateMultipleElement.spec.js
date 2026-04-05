//Session - 4(II) :  Locating Multiple ELements

import { test,expect } from '@playwright/test';     //New way to import    

test('Locators',async({page})=>{                    //page - built in fixture which used perform browser action (like: launch url, click button, etc)

    //open url
    await page.goto("https://www.saucedemo.com/")

    //Enter username
    await page.fill('#user-name','standard_user')
    
    //Enter password
    await page.locator('#password').fill('secret_sauce')
    
    //Click login button
    await page.locator("//input[@id='login-button']").click()

    //Verify succesfull login
    await expect(page).toHaveURL(/inventory.html/); //verify url
    
    //Find list of all products ========== First Approch ==================
    /*
    const productNames = await page.$$('.inventory_item_name ')

    //Count Products
    console.log('Total no of products:', productNames.length)

    // loop through each element and print all the product names
    for(const product of productNames)
    {
        const name = await product.textContent() //Each Element is an element handle 
        //textContent() is an async func, that queries the element in the browser, so we use await here
        console.log(name)
    }
    */
    //Find list of all products ========== Second Approch ==================> Recommended

    //Locate all products names
    const productname = page.locator('.inventory_item_name');

    //Get total count
    const count = await productname.count()
    console.log('Total products:', count)

    //Print each product name
    for(let i=0; i<count;i++)
    {
        const name= await productname.nth(i).textContent();
        console.log(name)
    }

})

