import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import RegisterPage from "../../pageObjects/RegisterPage";
import LoginPage from "../../pageObjects/LoginPage";
import AddtoCartPage from "../../pageObjects/AddtoCartPage";
import ShoppingCartPage from "../../pageObjects/ShoppingCartPage";
import CheckOutPage from "../../pageObjects/CheckOutPage";
import data from "../../../../fixtures/example.json";

const customers = [
  {
    firstname: "Marwa",
    lastname: "Test",
    email: "Marwa66@example.com",
    password: "123456",
  },
  {
    firstname: "Ahmed",
    lastname: "Test",
    email: "Ahmed66@example.com",
    password: "123456",
  },
  {
    firstname: "Aya",
    lastname: "Test",
    email: "Aya66@example.com",
    password: "123456",
  },
];

const incorrectPassword = 123456789;
const invalidEmail = "x@example.com";
const originalPrice = 200;
const expectedDiscountedPrice = originalPrice * 0.8;

const registerPage = new RegisterPage();
const loginPage = new LoginPage();
const addtocartpage = new AddtoCartPage();
const shoppingcartPage = new ShoppingCartPage();
const checkoutPage = new CheckOutPage();

Given("I Open demo Webshop page", () => {
  cy.visit(Cypress.env("url"));
});

When("I add the new 3 customers data and validate the error message", () => {
  customers.forEach((customer) => {
    cy.registerCustomer(
      customer.firstname,
      customer.lastname,
      customer.email,
      customer.password,
      customer.password
    );
  });
});

Then("LogOut and verify the url", () => {
  // This is already verified in the When step for each customer
  cy.url().should("include", "https://demowebshop.tricentis.com/");
});

// 2)
When("I register with an already existing customer", () => {
  registerPage.getRegister().click();
  registerPage.getFirstName().type(customers[0].firstname);
  registerPage.getLastName().type(customers[0].lastname);
  registerPage.getEmail().type(customers[0].email);
  registerPage.getPassword().type(customers[0].password);
  registerPage.getconfirmPassword().type(customers[0].password);
  registerPage.getRegisterButton().click();
});

Then("I got message The specified email already exists", () => {
  registerPage.geterrorMessage().then(function (element) {
    const errorMessage = element.text();
    expect(
      errorMessage.includes("The specified email already exists")
    ).to.be.true;
  });
});

// 3)
When("I login with a valid username and a valid password", () => {
  loginPage.getLoginPage().click();
  loginPage.getEmail().type(customers[0].email);
  loginPage.getPassword().type(customers[0].password);
  loginPage.getLoginButton().click();
});

// 4)
When("I login with a valid username and an invalid password", () => {
  loginPage.getLoginPage().click();
  loginPage.getEmail().type(customers[0].email);
  loginPage.getPassword().type(incorrectPassword);
  loginPage.getLoginButton().click();
});

Then("I get ErrorMessage", () => {
  cy.get(".validation-summary-errors").should("be.visible");
});

// 5)
When("I login with an invalid username", () => {
  loginPage.getLoginPage().click();
  loginPage.getEmail().type(invalidEmail);
  loginPage.getPassword().type(customers[0].password);
  loginPage.getLoginButton().click();
});

// 6)
Then("I add a product to a cart", () => {
  addtocartpage.getElectronicsList().click();
  addtocartpage.getCellPhonesItems().click();
  addtocartpage.selectCellPhone().click();
  addtocartpage.addtoCartButtonCellphone().click();
});

Then("Product is added successfully", () => {
  cy.get(".content").should("be.visible");
  cy.logout();
});

// 7)
Then("apply discountCode", () => {
  shoppingcartPage.getShoppingCartPage().click();
  shoppingcartPage.getDiscountCode().type("AutomationDiscount2");
  shoppingcartPage.applyDiscountCodeButton().click();
  shoppingcartPage.messageDiscountaddsuccessfully().should("be.visible");
});

Then("verify that code gives 20% discount", () => {
  cy.get(".product-price").eq(0).should("contain.text", originalPrice);
  cy.get(".product-price")
    .eq(4)
    .should("contain.text", expectedDiscountedPrice);
  cy.logout();
});

// 8)
Then("checkout before check the terms and condition", () => {
  checkoutPage.getCheckoutPage().click();
});

Then("verify ErrorMessage and check terms and conditions", () => {
  checkoutPage
    .warningBoxCheckedTerms()
    .should("contain.text", "Please accept the terms of service");
  checkoutPage.closeWarningBox().click();
  checkoutPage.checktermsandcondition().check();
  checkoutPage.getCheckoutPage().click();
  cy.logout();
});

// 9)
Then("check terms and conditions and checkout", () => {
  checkoutPage.checktermsandcondition().check();
  checkoutPage.getCheckoutPage().click();
});

Then("clickonContinueButton", () => {
  checkoutPage.billingAddressContinueButton().click();
});

Then("verify message that Billing Address should be filled", () => {
  cy.get(":nth-child(5) > .field-validation-error").then(function (element) {
    const message = element.text();
    expect(message.includes("Country is required.")).to.be.true;
    cy.logout();
  });
});

// 10)
Then("add the mandatory data after checkOut", () => {
  checkoutPage.selectCountry().select("Egypt");
  checkoutPage.addCity().type("Cairo");
  checkoutPage.addAddress().type("Maadi");
  checkoutPage.addZipCode().type(22);
  checkoutPage.addPhoneNumber().type(123456);
  checkoutPage.billingAddressContinueButton().click();
  checkoutPage.shippingContinueButton().click();
  checkoutPage.shippingMethodButton().click();
  checkoutPage.selectpaymentMethod().click();
  cy.get("#payment-method-buttons-container > .button-1").click();

  cy.get("#CreditCardType").select(data.selectCreditCard);
  cy.get("#CardholderName").type(data.cardholderName);
  cy.get("#CardNumber").type(data.cardNumber);
  cy.get("#ExpireMonth").select(data.expirationdateMonth);
  cy.get("#ExpireYear").select(data.expirationdateYear);
  cy.get("#CardCode").type(data.cardcode);

  checkoutPage.paymentInfoContinueButton().click();
});

Then("verify the order successfully processed", () => {
  checkoutPage.confirmOrderButton().click();
  cy.get("strong").should(
    "have.text",
    "Your order has been successfully processed!"
  );
  cy.logout();
});
