import{test} from '@playwright/test';

// test('Advance Locators', async({page})=>{
// await page.goto('https://rahulshettyacademy.com/angularpractice/');
// await page.waitForTimeout(3000);
// //=============================getByLable()===================================================
// const checkbox = page.getByLabel('Check me out if you Love IceCreams!');
// const dropdown = page.getByLabel('Gender');
// const radiobutton = page.getByLabel('Employed');

// await checkbox.click();
// await dropdown.selectOption('Female');
// await radiobutton.check();

// // await page.getByLabel('Check me out if you Love IceCreams!').click();
// // await page.waitForTimeout(3000);
// // await page.getByLabel('Employed').check();
// // await page.getByLabel('Gender').selectOption('Female')
// // await page.waitForTimeout(3000);

// //=============================================================================================

// //getByPlaceholder
// //getByRole
// //getByText
// //filter


// await page.getByPlaceholder('Password').click();
// await page.getByRole("button", {name: 'Submit'}).click();
// await page.getByText("Success! The Form has been submitted successfully!.").isVisible();


// });

//============================inbuild Locator======================================

// ===========================getByLable========================================

test("Advance Locator - playwright speical locators", async ({page})=>{
await page.goto("https://rahulshettyacademy.com/angularpractice/")


//getByLable
// await page.getByLabel("Check me out if you Love IceCreams!").click();
// await page.waitForTimeout(2000);

// await page.getByLabel("Employed").check();
// await page.waitForTimeout(2000);

// await page.getByLabel('Gender').selectOption('Female')
// await page.waitForTimeout(2000);


//==============================getbyplaceholder======================= 
getByPlaceholder
await page.getByPlaceholder("Password").fill("abc@123");

getByRole
await page.getByRole("button", {name : 'Submit'}).click();
await page.waitForTimeout(2000);



//========================getByText==========================
    
//Exact test match
// await page.getByText("Check me out if you Love IceCreams!").click();
// await page.waitForTimeout(3000);

// //partical text match(substring)
// await page.getByText("Check me out").click();
// await page.waitForTimeout(3000);

// //exact match using option
// await page.getByText("Check me out if you Love IceCreams!", {exact: true}).click();
// await page.waitForTimeout(3000);

//verify success message using visible
await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
await page.waitForTimeout(2000);



//getByRole
// await page.getByRole("link", {name : "Shop"}).click();
// await page.waitForTimeout(2000);









});