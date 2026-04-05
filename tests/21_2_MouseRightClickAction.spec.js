import {test, expect} from 'playwright/test'

test('Right Click Mouse Action and alert handling', async({page})=>{

    //Open Url
    await page.goto('https://the-internet.herokuapp.com/context_menu')

    //alert handler
    page.on('dialog', async(dialog)=>{

        //Print dialog message
        console.log(dialog.message())

        //Verify dialog message
        expect(dialog.message()).toBe("You selected a context menu")

        //Accept dialog
        await dialog.accept();
    })
    //Right click on box
    await page.locator('#hot-spot').click({button:'right'});

        await page.waitForTimeout(3000)
})