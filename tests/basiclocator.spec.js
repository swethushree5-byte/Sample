import {test} from '@playwright/test';

test('Open Amazon Website', async ({page})=>{
await page.goto("https://www.amazon.com/");
await page.waitForTimeout(3000);


//Locators
//using id
const class1 = page.locator("input#twotabsearchtextbox");
await page.waitForTimeout(3000)
const class2 = page.locator('input#nav-search-submit-button');
await page.waitForTimeout(3000);

//Dropdown 
const dropdown = page.locator("#a-autoid-0-announce");
const dropdown1 = page.locator("#s-result-sort-select_4");

await class1.fill("laptop");
await page.waitForTimeout(3000);
await class2.click();
await page.waitForTimeout(3000);
await dropdown.click();
await page.waitForTimeout(3000);
await dropdown1.click();
await page.waitForTimeout(3000);
});


