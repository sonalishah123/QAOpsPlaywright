const { test, expect } = require('@playwright/test');
 

test('Browser context playwright test', async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const username=page.locator("#username");
  const password= page.locator("[type='password']");
  const signin=page.locator("#signInBtn");

   await username.type("rahulshettyacademy");
   await password.type("Learning@830$3mK2");
   await page.locator(".checkmark").nth(1).click();
   console.log(page.locator(".checkmark").nth(1).isChecked());
   await expect(page.locator(".checkmark").nth(1)).toBeChecked();
   await page.locator("#okayBtn").click();
   await page.locator("select.form-control").selectOption("Consultant");

   await page.locator("[name='terms']").click();
   await expect(page.locator("[name='terms']")).toBeChecked();
   await page.locator("[name='terms']").uncheck();
   expect(await page.locator("[name='terms']").isChecked()).toBeFalsy();

   await expect(page.locator("[href*='documents-request']")).toHaveAttribute("class","blinkingText");

   });

       // want to click on this blinking text and open in child window

       test('child window hadl', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const username=page.locator("#username");
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

       const blink= page.locator("[href*='documents-request']");
       /*const []= Promise.all([

        context.waitForEvent('page'),
        blink.click(),

       ])*/
      const newPagePromise =context.waitForEvent('page');
      await blink.click();
      const newPage= await newPagePromise;

       console.log('tile of the newpage: ', await newPage.title());
      // domain= await newPage.locator(".red").textContent();


       


   
   
   //await signin.click();



      

});

