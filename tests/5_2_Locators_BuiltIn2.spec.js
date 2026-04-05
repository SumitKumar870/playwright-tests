//Chapter 5(II) Built-in locators

import { test, expect } from '@playwright/test';
test('Built-In Locators-practice', async({page})=>
{
    //Open URL
    await page.goto('https://practice.expandtesting.com/login');

    //getByLabel - Enter username
    await page.getByLabel('Username').fill('practice');

    //getByLabel - Enter Password
    await page.getByLabel('Password').fill('SuperSecretPassword!');

    //getByRole - Click on Login button
    await page.getByRole('button',{name:'Login'}).click();

    //getByText - Verify/Assersstion
    await expect(page.getByText('You logged into a secure area!')).toBeVisible()

    //Click on Home Link
    await page.getByRole('link',{name:'Home'}).click() 

    /*getByTitle() - If title attribute is given in code : Ex: <span title='Issues count'>25 issues</span>
      await expect(page.getByTitle('Issues count')).toHaveText('25 issues');

      getByTestId() - If testId is given in code : Ex: <button data-testid="directions">Itinéraire</button>
      await page.getByTestId('directions').click();
    */
}
)