import {test, expect} from '@playwright/test'

test.skip('Upload single Files', async({page})=>{       //used skip to skip this test 

    //Open Url
    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')
    await page.waitForTimeout(3000)
    await page.locator('#filesToUpload').setInputFiles("C:/Users/Sumit Kumar/Pictures/Screenshots/Screenshot.png")
    await page.waitForTimeout(3000)

})
//Pawan SDET
test('Upload Multiple Files', async({page})=>{       

    //Open Url
    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')
    await page.waitForTimeout(3000)
    await page.locator('#filesToUpload').setInputFiles(["C:/Users/Sumit Kumar/Pictures/Screenshots/Screenshot.png", "C:/Users/Sumit Kumar/Pictures/Screenshots/Screenshot File.png"])
    await page.waitForTimeout(10000)

    //Removing all files
    await page.locator('#filesToUpload').setInputFiles([])
    await page.waitForTimeout(3000)
    expect(await page.locator('#fileList')).toHaveText('No Files Selected')

})
    