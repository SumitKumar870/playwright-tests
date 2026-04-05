import {test, expect} from '@playwright/test'

test('Pagination table', async({page})=>{
    //Step:1    Open url
    await page.goto("https://practice-automation.com/tables/")

    //Locate the table using id
    const table = await page.locator('#tablepress-1')

    //Count total no of columns
    const columns = table.locator('thead tr th')
    const totalcolumns = await columns.count()
    console.log("Total columns:", totalcolumns)
    expect (totalcolumns).toBe(3)

    //Count total no of rows
    const rows = table.locator('tbody tr')
    const totalRows = await rows.count()
    console.log("Total Rows:", totalRows)

    //Locating pagination button (1,2,3 and exclude previous & Next button)
    const pages= page.locator("nav[aria-label='pagination'] button.dt-paging-button:not(.previous):not(.next)")

    //Count Total no of pages
    const totalpages=await pages.count();
    console.log('Total pages:', totalpages)
    
    //Validation to make sure pagination exist
    expect (totalpages).toBeGreaterThan(0)

    //For loop to itrate through pages
    //p=page index(0,1,2)
    for(let p=0; p<totalpages; p++){

        await pages.nth(p).click();     //nth works like an array index

        //After clicking pagination table rows get updated in DOM
        //Now we will locate rows
        for(let i=0; i<totalRows; i++){
            //Pick one row at a time
            const row = rows.nth(i);

            //each row has multiple cells/columns
            const cells = row.locator('td')
            
            //loop through all the cells in a row
            for(let j=0; j<await cells.count(); j++)
            {
                //read text from each cell print
                console.log(await cells.nth(j).textContent())
            }
            console.log('-----------------------------------------')

        }
    }
})