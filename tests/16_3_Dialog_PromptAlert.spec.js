import{test,expect} from '@playwright/test'

test("PromptAlertHandling", async({page})=>{

    //Step:1 open url
    await page.goto("https://testpages.eviltester.com/pages/basics/alerts-javascript/")

    //Step:2 We must register the dialog handler before clicking the  button
    page.once('dialog',async dialog=>{             //This handler will run only one time
        //check what type of dialog it is(alert/confirm/prompt)
        expect(dialog.type()).toBe('prompt');

        //Read the message shown inside the alert popup
        expect(dialog.message()).toContain("I prompt you")

        //Verify the default text "change me" should present inside edit box
        expect(dialog.defaultValue()).toBe("change me")

        //Enter value : Sumit Kumar and click OK
        await dialog.accept("Sumit Kumar")      //Accepting a dialog with input

        //Click OK button on the alert
        //await dialog.accept()                 //Accepting a dialog without input

        //To cancle the alert
        //await dialog.dismiss()
    })

    //Step:3 click the button that open the prompt alert popup
    await page.getByText("Show prompt box").click()

    //Step:4 Verify that alert was handled successfully
    await expect(page.locator('#promptreturn')).toHaveText('Sumit Kumar')

    await page.waitForTimeout(5000)
})