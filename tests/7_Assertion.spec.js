//Session - 7 
import { test, expect } from "@playwright/test";  //"@playwright/test" - is module name

test('AssertionTest', async ({ page }) => {

    //open url
    await page.goto("https://www.saucedemo.com/")

    //  1. Page Level Assertions

    //  Verify Page Title
    await expect(page).toHaveTitle('Swag Labs')

    //  Verify Page URL
    await expect(page).toHaveURL('https://www.saucedemo.com/')

    //  2. Element State Assertions

    //Locate Username and Password
    const usernameInput = page.locator('#user-name')
    const passwordInput = page.locator('#password')
    const loginButton = page.locator('#login-button')
    const errorMsg = page.locator('[data-test="error"]')

    //Verify input field placeholder text visible or not
    await expect(usernameInput).toBeVisible();
    await expect(passwordInput).toBeVisible();

    //Verify if webelement is enable or disble
    await expect(usernameInput).toBeEnabled();
    await expect(passwordInput).toBeEnabled();
    await expect(loginButton).toBeVisible();

    await expect(usernameInput).toBeEditable();
    await expect(passwordInput).toBeEditable();

    // 3. Attribute Assertions
    expect(usernameInput).toHaveAttribute('placeholder','Username') //Username edit field
    expect(loginButton).toHaveAttribute('type','submit')    //For Login button

    //  4. Text & Value Assertions - Checking username and password is correct or not
    await usernameInput.fill('standard_user');
    await expect(usernameInput).toHaveValue('standard_user');

    await passwordInput.fill('secret_sauce');
    await expect(passwordInput).toHaveValue('secret_sauce');

    //Verify error msg to be hidden before login atempt
    await expect(errorMsg).toBeHidden();

    await loginButton.click()

    //Page and text assertion after login

    //Verify user navigated to inventory page or not
    await expect(page).toHaveURL(/inventory/);

    //verify Products page heading
    const productTitle = page.locator('.title')
    await expect(productTitle).toBeVisible()
    await expect(productTitle).toHaveText('Products')
    await expect(productTitle).not.toHaveText('Sumit')   //The '.not' Used for negative matching
    await expect(productTitle).toContainText('Prod')    //To verify partial text verification

    //  5. Class Assertion
    await expect(productTitle).toHaveClass('title')
    
    //  6. ID Assertion - Verify shopping cart id value
    const cartIcon = page.locator('.shopping_cart_container')    //"." is used for class and # used for id
    await expect(cartIcon).toHaveId('shopping_cart_container')
    
    //  7. Count Assertion - Verify total no of product item dispayed -> By using that class name we will get all product
    const productItem = page.locator('.inventory_item_name')
    await expect(productItem).toHaveCount(6)

    //  8. Screenshot/Visual Assertion - Verify the image is available or not
    const bagItem = page.getByAltText('Sauce Labs Backpack')

    //Compare screenshot with baseline screenshot
    await expect(bagItem).toHaveScreenshot("bagItem.png") /*take a screenshot and save with "bagItem.png" name 
    & save into tests folder with name "Assertion.spec.js-snapshots"*/

    /*Command: npx playwright test Assertion.spec.js --update-snapshots --project=chromium --headed 
    (2nd time no need to write "--update-snapshots" because we will have baseline image and we will compare 
    with that baseline image but whenever image or UI will change then we will write "--update-snapshots")*/

    //2nd Example of Screenshot - Cart button (dynamically change element)
    //Visual verification of shopping cart
     /*await expect(page).toHaveScreenshot({         We didnt give screenshot name then playwright create name 
                                                      name by itself like(AssertionTest-1-chromium-win32.png)
        mask: [page.locator('.shopping_cart_badge')]    //Mask is used for dynamically changed element
    })  */
                        //OR
      await expect(page).toHaveScreenshot('cartIcon.png',  /*If you want to give a name then give like that*/
    {         
        mask: [page.locator('.shopping_cart_badge')]
    })




})

//> npx playwright test Assertion.spec.js --headed --project=chromium