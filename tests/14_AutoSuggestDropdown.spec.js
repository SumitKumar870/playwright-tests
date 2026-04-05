//import the test and expect functions from playwright test package
import{test, expect} from '@playwright/test'

//create test
test('AutoSuggestDropdown',async({page})=>{
    //open url
    await page.goto("https://www.cleartrip.com/flights")

    //==================Pop-up Handling===============================
    //Locate the login popup using its unique data-testid attribute

    const loginPopup = page.locator('[data-testid="loginPopup"]')

    //Locaate the close icon
    const closeIcon = page.locator('[data-testid="closeIcon"]')

    //Check if login popup is visible on screen or not
    /*
    Approach 1: Simple and Beginner friendly
    if(await loginPopup.isVisible()){

        //if popup is visible when click on close icon
        await closeIcon.click()
    }
    */
    //Approach 2: Safe approach > If popup not appear within 4 sec then handle it through an error
    if(await loginPopup.isVisible({timeout:4000}).catch(()=>false))
    {
        //if popup is visible when click on close icon
        await closeIcon.click()
    }

    //=======================Auto suggest dropdown====================
    //locate the "Where from?" input box
    const fromInput = page.locator('input[placeholder="Where from?"]')

    //click inside the inputbox
    await fromInput.click()

    //Type partial text into input box
    await fromInput.fill("Del")         //Del trigger the auto suggest dropdown
    await page.waitForTimeout(5000)     //Wait for 3 second to load the auto suggestion

    //locate all auto suggestions
    const suggestion = page.locator("//div[@class='mr-1 o-hidden']")

    //Count & Print total no. of suggestion
    const count = await suggestion.count()
    console.log("Total Suggestion:", count)

    //Get text of all the suggestions and store in the array
    const texts = await suggestion.allTextContents()

    console.log("Auto Suggest Values:")
    texts.forEach(text=>console.log(text))

    //Select the first option from the auto suggestion dropdown
    suggestion.first().click()

    //Select any specific option Eg. New Delhi and Del
    for (let i=0; i<count; i++){
        const optionText = await suggestion.nth(i).innerText();
        if(optionText.includes('DEL') && ('New Delhi')){
            await suggestion.nth(i).click()
            break; //Stop loop after selection
        }
    }

    await page.waitForTimeout(5000) //add pause for demo only

})
