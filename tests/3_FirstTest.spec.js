//Session 3

const{test, expect}=require('@playwright/test'); //const - we dont want to change in the {test, expect} function
// test - to create test | expect - for assertions/vlidation
test('Open Google page and check title',async({page}) => //page object is a browser tab, without async we cant use await
{
    await page.goto("https://www.google.com/")
    const pageTitle = await page.title()
    console.log("Page Title is: ",pageTitle)

    const pageURL = page.url()        //no need to write await bcoz playwright already has url
    console.log("Page URL is: ", pageURL)
    await expect(page).toHaveTitle(/Google/);
}
)