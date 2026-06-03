import {test} from '@playwright/test';

test('Open Amazon Website', async ({page})=>{
await page.goto("https://www.amazon.com/");
await page.waitForTimeout(3000);
await page.goto("https://www.flipkart.com/");
await page.waitForTimeout(3000);
await page.goBack();
await page.waitForTimeout(3000);
await page.goForward();
await page.waitForTimeout(3000);
await page.reload();
await page.waitForTimeout(3000);

await page.screenshot({path : 'Flipcart.png'})
await page.waitForTimeout(3000);



})