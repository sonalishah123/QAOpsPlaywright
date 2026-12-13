const { test, expect } = require('@playwright/test');

test('Browser context playwright test', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const username=page.locator("#username");
  const password= page.locator("[type='password']");
  const signin=page.locator("#signInBtn");



  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   console.log (await page.title());
  
   await username.type("rahulshetty");
   await password.type("Learning@830$3mK2");
   await signin.click();

   console.log(await page.locator("[style*='block']").textContent());
   await expect(page.locator("[style*='block']")).toContainText('Incorrect');

//fill

   await username.fill("");
   await username.fill("rahulshettyacademy");
   await signin.click();

   console.log(await page.locator(".card-body a").nth(0).textContent());
  

   console.log(await page.locator(".card-body a").allTextContents());




});

test('Page playwright test', async ({ page }) => {
  await page.goto("https://google.com"); 
  //get the title
  console.log (await page.title());
  await expect(page).toHaveTitle("Google");
});