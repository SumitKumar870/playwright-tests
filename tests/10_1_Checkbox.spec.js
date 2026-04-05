import {test, expect} from '@playwright/test'
test('checkboxes',async({page})=>{

    //Open url
    await page.goto('https://www.techlistic.com/p/selenium-practice-form.html',{waitUntil:"domcontentloaded"})

    //locate checkboxes
    const utfcheckbox=page.locator('#tool-0')
    const protractorCheckbox=page.locator('#tool-1')
    const seleniumCheckbox=page.locator('#tool-2')

 /* await utfcheckbox.check()   //Checked the checkbox

    //Verify utfcheckbox is checked or not
    await expect.soft(utfcheckbox).toBeChecked()   //Pass ho jayega because it is checked

    //Verify protractorCheckbox is checked or not
    await expect.soft(protractorCheckbox).toBeChecked()   //Fail ho jayega because it is not checked 

   // Note: uper wala line fail hua but still next line execute krega because humne soft use kiya h

    //Verify seleniumCheckbox is checked or not
    await expect.soft(seleniumCheckbox).not.toBeChecked()   //Pass ho jayega because it is not checked

    //Verify utfcheckbox is unchecked or not
    await utfcheckbox.uncheck()
    
    ============================================================================================*/
/*
Test Cases for below program:
Select all checkboxes one by one using loop
Verify each checkbox is selected
Check whether checkbox is already selected
If checkbox is selected, unselect it
Verify each checkbox is unselected
*/
    //Store all checkbox in array - This help us loops instead of reapting code
    const checkboxes = [utfcheckbox,protractorCheckbox,seleniumCheckbox];

    //For loop - Select all checkboxed
    for(const checkbox of checkboxes){

        //check (select) the checkbox
        await checkbox.check()

        //verify checkbox is checked
        expect(checkbox).toBeChecked();
    }
    //For loop with if condition - Check checkbox is alredy selected or not - If checkbox checked, unchecked it
        for(const checkbox of checkboxes){
            const isChecked = await checkbox.isChecked()    //True/False
            if(isChecked){
                await checkbox.uncheck()

                //Verify checkbox is unchecked
                await expect (checkbox).not.toBeChecked()
            }
        }
        
})