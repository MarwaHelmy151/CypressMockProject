// Create one End to End Scenario

//<reference types="Cypress" />;

import LoginPage from "./pageObjects/LoginPage";
import AddtoCartPage from "./pageObjects/AddtoCartPage";
import ShoppingCartPage from "./pageObjects/ShoppingCartPage";
import CheckOutPage from "./pageObjects/CheckOutPage";

describe("My second Test case", function () {
  const email = "Marwa100@example.com";
  const password = "123456";

  before(function () {
    cy.fixture("example").then(function (data) {
      this.data = data;
    });
  });

  it("My Test Case", function () {
    const loginPage = new LoginPage();
    const addtocartpage = new AddtoCartPage();
    const shoppingcartPage = new ShoppingCartPage();
    const checkoutPage = new CheckOutPage();

    cy.visit(Cypress.env("url"));
    loginPage.getLoginPage().click();
    loginPage.getEmail().type(email);
    loginPage.getPassword().type(password);
    loginPage.getLoginButton().click();

    addtocartpage.getComputersList().click();
    addtocartpage.getDesktopsItems().click();
    addtocartpage.selectDesktop().click();
    addtocartpage.addtoCartButtonDesktop().click();

    shoppingcartPage.getShoppingCartPage().click();
    shoppingcartPage.getDiscountCode().type("AutomationDiscount2");
    shoppingcartPage.applyDiscountCodeButton().click();
    shoppingcartPage.messageDiscountaddsuccessfully().should("be.visible");

    checkoutPage.checktermsandcondition().check();
    checkoutPage.getCheckoutPage().click();
    // Billing Address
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

    cy.get("#CreditCardType").select(this.data.selectCreditCard);
    cy.get("#CardholderName").type(this.data.cardholderName);
    cy.get("#CardNumber").type(this.data.cardNumber);
    cy.get("#ExpireMonth").select(this.data.expirationdateMonth);
    cy.get("#ExpireYear").select(this.data.expirationdateYear);
    cy.get("#CardCode").type(this.data.cardcode);

    checkoutPage.paymentInfoContinueButton().click();
    checkoutPage.confirmOrderButton().click();
    cy.get("strong").should(
      "have.text",
      "Your order has been successfully processed!"
    );
  });
});
