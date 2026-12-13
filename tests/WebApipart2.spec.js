const { test, expect } = require('@playwright/test');
let webContext;

test.beforeAll(async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();

  await page.goto("https://rahulshettyacademy.com/client");
  await page.locator("#userEmail").fill("sonalishah8595@gmail.com");
  await page.locator("#userPassword").fill("Test@123");
  await page.locator("#login").click();
  await page.waitForLoadState('networkidle');
  await context.storageState({path: 'state.json'});
  webContext=await browser.newContext({storageState: 'state.json'});
})




test('Browser context playwright test', async () => {
 
  const email= "sonalishah8595@gmail.com";
  const productName= 'ZARA COAT 3';
  const page= await webContext.newPage();
  await page.goto("https://rahulshettyacademy.com/client");
  const products= page.locator(".card-body");
  const titles= await page.locator(".card-body b").allTextContents();
  console.log(titles);

  const count= await products.count();
  for(let i=0 ; i<count ; i++){
     if(await products.nth(i).locator("b").textContent()=== productName){
       
      await products.nth(i).locator("text=Add To Cart").click();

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

  expect (page.locator(".user__name [type='text']").first()).toHaveText("sonalishah8595@gmail.com");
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


test('Test case 2', async () => {
 
  const email= "sonalishah8595@gmail.com";
  const productName= 'ZARA COAT 3';
  const page= await webContext.newPage();
  await page.goto("https://rahulshettyacademy.com/client");
  const products= page.locator(".card-body");
  const titles= await page.locator(".card-body b").allTextContents();
  console.log(titles);
});