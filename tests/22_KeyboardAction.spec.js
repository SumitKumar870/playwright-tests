import {test, expect} from 'playwright/test'    //@ is missing still code is runnning


test.skip('Keyboard Action', async({page})=>{       //used skip to skip this test 

    //Open Url
    await page.goto('https://the-internet.herokuapp.com/key_presses?')
    
    await page.keyboard.press('A')  //Just pressed 'A' key only on the screen anywhere
    await expect(page.locator('#result')).toHaveText('You entered: A')  //Verify Result 
    await page.waitForTimeout(2000)

    await page.keyboard.press('Enter')  //Pressed Enter Key
    await expect(page.locator('#result')).toHaveText('You entered: ENTER')    //Verify Result
    await page.waitForTimeout(2000)

    await page.keyboard.press('Control')  //Pressed Enter Key
    await expect(page.locator('#result')).toHaveText('You entered: CONTROL')    //Verify Result  
    await page.waitForTimeout(2000)

})

test('Keyboard Copy Paste Action', async({page})=>{       

    //Open Url
    await page.goto('https://gotranscript.com/text-compare')

    //Click on the first textbox
    await page.locator('[name="text1"]').type('Welcome to Playwright Automation')
    await page.waitForTimeout(1000)

    await page.keyboard.press('Control+A')      //Select All
    await page.keyboard.press('Control+C')      //Copy 
    await page.waitForTimeout(1000)

    //Click on the Seconf textbox
    await page.locator('[name="text2"]').click()
    await page.waitForTimeout(1000)

    await page.keyboard.press('Control+V')      //Paste
    await page.waitForTimeout(1000)

    //Verify Textbox 2
    await expect(page.locator('[name="text2"]')).toHaveValue('Welcome to Playwright Automation')
    await page.waitForTimeout(1000)

    //Hold Shift Key
    await page.keyboard.down('Shift')

    //Select text using Arrow left key (Select from end) and Trigger 4 time left arrow key
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    
    await page.waitForTimeout(1000)

    //Release the Shift Key
    await page.keyboard.up('Shift');

    //Press home button to bring cursor at starting
    await page.keyboard.press('Home')

    //Hold Shift Key
    await page.keyboard.down('Shift')

    //Select text using Arrow Right key (Select from starting) and Trigger 4 time right arrow key
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');

    await page.waitForTimeout(2000)
})