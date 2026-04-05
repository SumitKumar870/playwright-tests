import{test,expect} from '@playwright/test'

test('DropdownDemo',async({page})=>{

    //open url
    await page.goto("https://practice.expandtesting.com/dropdown")
    
    // locate dropdown
    const countryDropdown= page.locator('#country')

    //way to select options
    //1. By using label
    await countryDropdown.selectOption({label:'India'})
    expect(countryDropdown).toHaveValue('IN') //Validating countryDropdown has selected India or not

    //2. By value
//    await countryDropdown.selectOption({value:'IS'})
//    expect(countryDropdown).toHaveValue('IS')

    //3. By Index (Avoid in realtime - bcoz if dev add any new country in list then index will change)
     //Selected 2st option at index 1
    await countryDropdown.selectOption({index:1})  //Afganistana

    //retrieving the value attribute of the current selected option
    const selectValue = await countryDropdown.inputValue()
    expect(selectValue).not.toBe('');   //Validating dropdown should not be empty
    //expect(countryDropdown).toHaveValue('AF')

    ///////////////////////ASSERTIOM-1: Validating no. of option in deropdown///////////////////
    //Locate all <option> element inside the country dropdown
    const options = countryDropdown.locator('option');

    //Count how many options are present in dropdown
    const optionCount=await options.count();
    console.log('Total Count: '+optionCount)

    //Asser that dropdown contains more than 200 options
    expect(optionCount).toBeGreaterThan(200);

    //Assertion-2 Validate presence of value
    //retrive the visible text of all <option> element in the dropdown
    //This return an array of country name as string
    const allCountries=await options.allTextContents();

    //Verify that India is present or not in the dropdown
    expect.soft(allCountries).toContain('India1');//Soft assertion used bcoz if this line is fail then next line will be execute
    //but if we dont use soft then it will become hard assertion and if this line is fail then next line will not execute 
    expect(allCountries).toContain('Albania');

    await page.waitForTimeout(5000)

})

 