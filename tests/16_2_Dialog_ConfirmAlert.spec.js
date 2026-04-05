import{test,expect} from '@playwright/test'

test("ConfirmAlterHandling", async({page})=>{

    //Step:1 open url
    await page.goto("https://testpages.eviltester.com/pages/basics/alerts-javascript/")

    //Step:2 We must register the dialog handler before clicking the  button
    page.once('dialog',async dialog=>{          //This handler will run only one time
        //check what type of dialog it is(alert/confirm/prompt)
        expect(dialog.type()).toBe('confirm');

        //Read the message shown inside the alert popup
        expect(dialog.message()).toContain("I am a confirm alert")

        //Click ok button on the alert
        await dialog.accept()

        //To cancle the alert
        //await dialog.dismiss()
    })

    //Step:3 click the button that open the confirmation alert popup
    await page.getByText("Show confirm box").click()

    //Step:4 Verify that alert was handled successfully
    await expect(page.locator('#confirmreturn')).toHaveText('true')

    await page.waitForTimeout(5000)
})

