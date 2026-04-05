import {test, expect} from 'playwright/test'


test('Drag and Drop Action', async({page})=>{

    //Open Url
    await page.goto('https://testpages.eviltester.com/pages/interaction/drag-drop/')
    await page.locator('#draggable1').dragTo(page.locator('#droppable1'))
    
    await expect(page.locator('#droppable1 p')).toHaveText('Dropped!')// Verifying - After drop, text inside dropable 1 should be Drpped
    await page.waitForTimeout(3000)

    await page.locator('#draggable2').dragTo(page.locator('#droppable2'))
    await expect(page.locator('#droppable2 p')).toHaveText('Dropped!') // Verifying - After drop, text inside dropable 1 should be Drpped
    await page.waitForTimeout(3000)
})