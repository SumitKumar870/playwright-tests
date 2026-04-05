import{test, expect} from '@playwright/test'

test("MultiSelectDropdown", async({page})=>{

    //open url
    await page.goto("https://testpages.eviltester.com/pages/forms/html-form/")

    //locate multiselect dropdown
    const multiselect = page.locator('select[name="multipleselect[]"]')

    //Ways to select multiselect dropdowns
    //1. Using values
    //await multiselect.selectOption([{value:'ms1'},{value:'ms3'}]);

    //2. Using label/visual text
    await multiselect.selectOption([{label:'Selection Item 2'},{label:'Selection Item 3'}]);

    //3. Verify if items are selected or not
    await expect(multiselect.locator('option:checked')).toContainText(['Selection Item 2','Selection Item 3'])

    //=====================Assertion Validation========================
    //1. Verify dropdown is multiselect
    await expect(multiselect).toHaveAttribute('multiple')

    //2. Verify total no of options present in dropdown
    const options=multiselect.locator('option')
    await expect(options).toHaveCount(4)

    //3. Verify if items are selected or not
    await expect(multiselect.locator('option:checked')).toContainText(['Selection Item 2','Selection Item 3'])

    await expect(multiselect.locator('option:checked')).not.toContainText(['Selection Item 1','Selection Item 4'])

    //Verify if dropdown contains particular option 'Selection Item 2'

    //Get all options element from dropdown as an array
    const optionsList = await options.all();

    //create a flag variable to track if the value is found
    let isPresent = false;

    //loop through each option one by one
    for (const option of optionsList){

        //read the visible text of the current option
        const optionText = await option.textContent();

        if (optionText?.trim()==='Selection Item 2'){

            //if match is founf, set flat to true
            isPresent=true;

            break;  //exit the loop bcoz desire value is found
        }
        //read value attribute of the current option
        const value = await option.getAttribute('value');

        if (value ==='ms2'){

            //if match is founf, set flat to true
            isPresent=true;

            break;  //exit the loop bcoz desire value is found
        }
    }

    //Final assertion to verify that the desired value/option is found in the dropdown
    expect(isPresent).toBeTruthy();
    await page.waitForTimeout(5000)
})  