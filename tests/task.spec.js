import {test} from '@playwright/test'

// test('Task 1',async ({page})=>{

// await page.goto('https://www.myntra.com/');
// //total number of products
// //minimum price among all (38) products
// //product name if min price
// //not 38, all 50

// await page.locator('//a[@data-group="kids"]').click();

// await page.waitForTimeout(2000);
// await page.locator('//a[@data-reactid="345"]').click();
// await page.waitForTimeout(2000);
// const count = await page.locator('//li[@class="product-base"]').count();
// await page.waitForTimeout(2000);

// console.log(count);


// })
// test('Task 1', async ({ page }) => {

//     await page.goto('https://www.myntra.com/');

//     await page.locator('a[data-group="kids"]').click();

//     await page.getByText('Boys T-Shirts').click();

    await page.waitForTimeout(3000);

    const prices = await page
        .locator('.product-discountedPrice')
        .allTextContents();

//     const min = Math.min(
//         ...prices.map(p => Number(p.replace('Rs. ', '')))
//     );

//     console.log(min);

// });

