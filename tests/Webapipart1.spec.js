const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('./utils/apiutils');

const loginPayload = {
  userEmail: "sonalishah8595@gmail.com",
  userPassword: "Test@123"
};

const orderPayload = {
  orders: [{ country: "India", productOrderedId: "6960eac0c941646b7a8b3e68" }]
};

test("API test", async () => {
  const apiContext = await request.newContext();
  const apiUtils = new APIUtils(apiContext, loginPayload);

  const orderId = await apiUtils.createOrder(orderPayload);
  console.log(orderId);
});