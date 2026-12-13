Feature: Ecommerce validations

   Scenario: Placing the order
   Given a login to Ecommerce application with "sonalishah8595@gmail.com" and "Test@123"
    When Add "zara coat 3" to cart
    Then verify "zara coat 3" is displayed in the cart
    When enter valid details and place the order
    Then Verify order is present in the OrderHistory