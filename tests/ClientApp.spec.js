const { test, expect } = require('@playwright/test');

test('Browser context playwright test', async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client");
  const product= page.locator(".card-body");

  await page.locator("#userEmail").fill("sonalishah8595@gmail.com");
  await page.locator("#userPassword").fill("Test@123");
  await page.locator("#login").click();
  await page.waitForLoadState('networkidle');
  const email= "sonalishah8595@gmail.com";
  const productName= 'ZARA COAT 3';
  const titles= await page.locator(".card-body b").allTextContents();
  console.log(titles);

  await page.locator('#userEmail').fill(email);
  await page.locator('#userPassword').fill('Iamking@000');
  await page.locator("[value='Login']").click();
  await page.waitForLoadState('networkidle');
  await page.locator('.card-body b').first().waitFor({ timeout: 60000 });

  
  const count= await product.count();
  for(let i=0 ; i<count ; i++){
     if(await product.nth(i).locator("b").textContent()=== productName){
       
      await product.nth(i).locator("text=Add To Cart").click();

      break;
     }

  }
 

  await page.locator("[routerlink*= 'cart']").click();
    await page.locator("div li").first().waitFor();

   const bool= await page.locator("// h3[text()= 'ZARA COAT 3']").isVisible();
   expect(bool).toBeTruthy();

   await page.locator("text=Checkout").click();
   await page.locator("[placeholder*='Country']").pressSequentially("ind", {delay:100});
   const dropdown= await page.locator(".ta-results");
    await dropdown.waitFor();

    const optionscount= await dropdown.locator("button").count();

    for(let i=0; i<optionscount; i++){

      const text= await dropdown.locator("button").nth(i).textContent();

      if(text===" India"){

        dropdown.locator("button").nth(i).click();
    break;
    }
  }

  expect (page.locator(".user__name [type='text']").first()).toHaveText("anshika@gmail.com");
 await page.locator(".action__submit").click();

 await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
 const orderid= await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
 console.log(orderid);

 await page.locator("button[routerlink*='myorders']").click();

 const rows= await page.locator("tbody tr");
for(let i=0;i<await rows.count(); i++){
  const rowOrderid= await rows.nth(i).locator("th").textContent();

  if(orderid.includes (rowOrderid)){
      await rows.nth(i).locator("button").first().click();
      break;
  }

  const orderiddetails= await page.locator(".col-text ").textContent();
  expect(orderid.includes(orderiddetails)).toBeTruthy();


}


});

