import{test,expect} from '@playwright/test'

test('HiddenDropdown',async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.locator("[name='username']").fill("Admin")
    await page.locator("[name='password']").fill("admin123")
    await page.getByRole('button',{name:'Login'}).click()

    //locate PIM link and perform click action
    await page.getByRole('link',{name:'PIM'}).click()

    //==================== Hidden Dropdown Handling ===================
    await page.locator('.oxd-select-text-input').nth(2).click() 
    await page.waitForTimeout(3000)

    //WaitforSelector waits untill the element appears or visible
    await page.waitForSelector('.oxd-select-dropdown[role="listbox"]', {state:'visible'})

    //Locate all dropdown options
    const options = page.locator('.oxd-select-option span')

    //count() returns the total no of matching element
    const count = await options.count()

    //Print on terminal
    console.log("Total options:", count)

    //Loop through each dropdown option using index
    for(let i=0; i<count; i++){

        //innerText() reads only the visible text shown to the user
        const text = await options.nth(i).innerText()
        console.log(text)
    }
    await page.locator('.oxd-select-option span',{hasText:'Head of Support'}).click()
    await page.waitForTimeout(5000)
})

