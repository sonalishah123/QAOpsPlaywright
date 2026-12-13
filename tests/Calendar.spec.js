const {test, expect} = require ('@playwright/test');

test("Calendar validations", async({page}) => {


const monthnumber="6";
const date= "24";
const year = "2027";

await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
await page.locator(".react-date-picker__inputGroup").click();
await page.locator(".react-calendar__navigation__label").click();
await page.locator(".react-calendar__navigation__label").click();


await page.getByText(year).click();

await page.locator(".react-calendar__year-view__months__month").nth(Number(monthnumber)-1).click();
await page.locator("//abbr[text()='24']").click();

}) 
