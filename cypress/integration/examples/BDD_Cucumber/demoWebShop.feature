Feature: Test_FemoWebShop

@Smoke
Scenario: Register 3 new customers with a valid email
Given I Open demo Webshop page
When I add the new 3 customers data and validate the error message
Then LogOut and verify the url

@Regression
Scenario: Try to register with an already existing customer
Given I Open demo Webshop page
When I register with an already existing customer
Then I got message The specified email already exists

@Smoke
Scenario: Test logging in with a valid username and a valid password
Given I Open demo Webshop page
When I login with a valid username and a valid password
Then LogOut and verify the url

@Regression
Scenario: Test logging in with a valid username and an invalid password
Given I Open demo Webshop page
When I login with a valid username and an invalid password
Then I get ErrorMessage

@Regression
Scenario: Test logging in with an invalid username
Given I Open demo Webshop page
When I login with an invalid username
Then I get ErrorMessage

@Smoke
Scenario: add a new product to cart and verify that it was added successfully
Given I Open demo Webshop page
When I login with a valid username and a valid password
Then I add a product to a cart
Then Product is added successfully

@Regression
Scenario: Add discount code “AutomationDiscount2” and verify that it gives 20% discount
Given I Open demo Webshop page
When I login with a valid username and a valid password
Then I add a product to a cart
Then apply discountCode
Then verify that code gives 20% discount

@Regression
Scenario: verify that “Terms of service” is mandatory
Given I Open demo Webshop page
When I login with a valid username and a valid password
Then I add a product to a cart
Then apply discountCode
Then checkout before check the terms and condition
Then verify ErrorMessage and check terms and conditions

@Regression
Scenario: it is not possible to proceed without filling the mandatory data in the Billing Address
Given I Open demo Webshop page
When I login with a valid username and a valid password
Then I add a product to a cart
Then apply discountCode
Then check terms and conditions and checkout
Then clickonContinueButton
Then verify message that Billing Address should be filled

@Smoke
Scenario: End to End Scenario 
Given I Open demo Webshop page
When I login with a valid username and a valid password
Then I add a product to a cart
Then apply discountCode
Then check terms and conditions and checkout
Then add the mandatory data after checkOut
Then verify the order successfully processed