//Chapter 5(I) Built-in locators

import { test, expect } from '@playwright/test';
test('Built-In Locators-SauceDemo', async({page})=>
{
    //Open URL
    await page.goto('https://www.saucedemo.com/')

    //getByPlaceholder - Enter user name
    await page.getByPlaceholder('Username').fill('standard_user')

    //getByPlaceholder - Enter Password
    await page.getByPlaceholder('Password').fill('secret_sauce')

    //getByRole - Click on login button
    await page.getByRole('button', {name:'Login'}).click()

    //Assertion - Want to check it is properly logged in or not right url 
    await expect(page).toHaveURL(/inventory.html/)

    //getByText - verify product visibility on inventort page
    await expect (page.getByText('Products')).toBeVisible

    //getByRole - Click on Add to Cart button
    await (page.getByRole('button', {name:'Add to cart'})).first().click()

    //getByAltText - click on 'Sauce Labs Backpack' product to view description
    await page.getByAltText('Sauce Labs Backpack').click()
}
)