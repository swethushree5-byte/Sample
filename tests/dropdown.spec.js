import {test} from '@playwright/test';


//dropdown
test('Dropdown', async({page})=>{
    await page.goto("https://practice.expandtesting.com/dropdown");
    await page.waitForTimeout(3000);
const dropdown2 =await page.locator("#dropdown");
await page.waitForTimeout(3000);
const dropdown3 = await page.locator("#elementsPerPageSelect");
// await page.pause();
// const dropdown4 = await page.locator()


// await page.locator('#dropdown').selectOption('1');
await dropdown2.selectOption({label: 'Option 1'});
await page.waitForTimeout(3000);
await dropdown3.selectOption({label: '20'});
await page.selectOption('[id="country"]',{index : 3});

});

test.only('Different types og dropdown', async({page})=>{
await page.goto('https://www.testautomationcentral.com/demo/dropdown.html');

await page.locator("//button[text()='Simple Dropdown']").click();
await page.waitForTimeout(3000);

await page.selectOption('//select[@class="form-select block w-full mt-1"]',{lable : 'Option 3'});
await page.waitForTimeout(3000);

await page.locator("//button[text()='Styled Dropdown']").click();
await page.waitForTimeout(3000);

await page.selectOption('//select[@class="form-select block w-full mt-1 border-blue-500 text-blue-500"]', {index : 0});
await page.waitForTimeout(3000);


// const dropdown = await page.locator('//select[@class="form-select block w-full mt-1"]');
// await page.waitForTimeout(3000);

// await dropdown.selectOption({lable : 'Option 3'});
// await page.waitForTimeout(3000);


})