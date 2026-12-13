class APIUtils {
  constructor(request, loginPayload) {
    this.request = request;
    this.loginPayload = loginPayload;
  }

  async getToken() {
    const loginResponse = await this.request.post(
      "https://rahulshettyacademy.com/api/ecom/auth/login",
      { data: this.loginPayload }
    );

    const loginResponseJson = await loginResponse.json();
    return loginResponseJson.token;
  }

  async createOrder(orderPayload) {
    const token = await this.getToken();

    const response = await this.request.post(
      "https://rahulshettyacademy.com/api/ecom/order/create-order",
      {
        data: orderPayload,
        headers: {
          Authorization: token,
          "Content-Type": "application/json"
        }
      }
    );

    const json = await response.json();
    if (!response.ok()) {
      throw new Error(JSON.stringify(json));
    }

    return json.orders[0];
  }
}

module.exports = { APIUtils };