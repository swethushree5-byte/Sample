import {test} from '@playwright/test'



// test("File Download", async ({ page }) => {

//     await page.goto('https://demoqa.com/upload-download');
// await page.waitForTimeout(2000);

//     // Upload
//     await page.setInputFiles('#uploadFile', './lusu.png');
// await page.waitForTimeout(2000);

//     // Download
//     const [download] = await Promise.all([page.waitForEvent('download'),page.click("//a[text()='Download']")]);
// await page.waitForTimeout(2000);

// //downloadsaveas
//     await download.saveAs('./download/lusu.png');
// await page.waitForTimeout(2000);
// });
// “We use setInputFiles() for file upload. For download, we use Promise.all() 
// with waitForEvent('download') and click action together, so Playwright captures 
// the download event properly before the file starts downloading.”
//=================================screen recording=====================================

// test("Screen Recording", async ({browser}) => {
// const context = await browser.newContext();

// recordVideo: {
//             dir: 'videos/'
//         }

// const page = await context.newPage();

// });

// test("screen recording", async ({ browser }) => {

//     const context = await browser.newContext({

//         recordVideo: {
//             dir: 'video/'
//         }

//     });

//     const page = await context.newPage();

//     await page.goto('https://google.com');

//     await page.waitForTimeout(5000);

//     // Important for saving video
//     await context.close();

// });
//=========================================================================================
// test("upload",async ({page})=>{
// await page.goto("https://demoqa.com/upload-download");
// //upload
// await page.setInputFiles("#uploadFile", './lusu.png');
// await page.waitForTimeout(2000);
// //download
// const [download]= await Promise.all([page.waitForEvent('download'),page.click('#downloadButton')]);
// await page.waitForTimeout(2000);

// //saveas
// await download.saveAs("./download/lusu.png");
// await page.waitForTimeout(2000);

// });

//==========================================screen recording=========================================

// test("uploadfile",async ({browser})=>{
//     const context = await browser.newContext({

//          recordVideo: {
//             dir: 'video/'

//     }

        
// });
//     const page = await context.newPage();

// await page.goto("https://demoqa.com/upload-download");

// await context.close();
// })

//==================================================================================

// test("upload",async({page})=>{
//     await page.goto("https://demoqa.com/upload-download")
// //upload
// await page.setInputFiles("#uploadFile", "./lusu.png")

// //download
// const[download] = await Promise.all([page.waitForEvent("download"),page.click("#downloadButton")]);

// //saveas
// await download.saveAs("/download/lusu.png")

// })


//=================================================
// test("screen recording", async ({browser})=>{
// const context = await browser.newcontext({

//     recordvideo: {
//         div : "video/"
//     }
// })

// const page = await context.newpage();

// await context.close();

// })