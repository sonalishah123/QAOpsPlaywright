const { test, expect } = require('@playwright/test');

test('Browser context playwright test', async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client");
  const product= page.locator(".card-body");

  await page.getByPlaceholder("email@example.com").fill("anshika@gmail.com");
  await page.getByPlaceholder("enter your passsword").fill("Iamking@000");
  await page.getByRole("button",{name: "Login"}).click();
  await page.waitForLoadState('networkidle');
  const email= "anshika@gmail.com";
  const productName= 'ZARA COAT 3';
  const titles= await page.locator(".card-body b").allTextContents();
  
//
await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button", {name: " Add To Cart"}).click();
await page.getByRole("listitem").getByRole("button", {name: "cart"}).click();


 

 
    await page.locator("div li").first().waitFor();
   await expect (page.getByText("ZARA COAT 3")).toBeVisible();
   await page.getByRole("button", {name:"Checkout"}).click();

   await page.getByPlaceholder("Select Country").pressSequentially("ind");
   await page.getByRole("button", {name: "India"}).nth(1).click();
   await page.getByText("PLACE ORDER").click();

    await expect (page.getByText(" Thankyou for the order. ")).toBeVisible();
   


});

