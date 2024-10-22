//Create a test case to verify that after proceeding to the checking out process it is not possible to proceed without filling the mandatory data in the Billing Address

//<reference types="Cypress" />;
import LoginPage from "./pageObjects/LoginPage";
import AddtoCartPage from "./pageObjects/AddtoCartPage";
import ShoppingCartPage from "./pageObjects/ShoppingCartPage";
import CheckOutPage from "./pageObjects/CheckOutPage";

describe("My second Test case", function () {
  const email = "Marwa100@gmail.com";
  const password = "123456";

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

    addtocartpage.getElectronicsList().click();
    addtocartpage.getCellPhonesItems().click();
    addtocartpage.selectCellPhone().click();
    addtocartpage.addtoCartButtonCellphone().click();

    shoppingcartPage.getShoppingCartPage().click();
    shoppingcartPage.getDiscountCode().type("AutomationDiscount2");
    shoppingcartPage.applyDiscountCodeButton().click();
    shoppingcartPage.messageDiscountaddsuccessfully().should("be.visible");

    checkoutPage.checktermsandcondition().check();
    checkoutPage.getCheckoutPage().click();
    checkoutPage.billingAddressContinueButton().click();

    cy.get(":nth-child(5) > .field-validation-error").then(function (element) {
      const message = element.text();
      expect(message.includes("Country is required.")).to.be.true;
    });
  });
});
