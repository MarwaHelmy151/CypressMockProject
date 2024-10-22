// Create a test case to verify that “Terms of service” is mandatory and it is not possible to checkout before agreeing to the Terms of Service by checking the checkbox

//<reference types="Cypress" />;
import LoginPage from "./pageObjects/LoginPage";
import AddtoCartPage from "./pageObjects/AddtoCartPage";
import ShoppingCartPage from "./pageObjects/ShoppingCartPage";
import CheckOutPage from "./pageObjects/CheckOutPage";

describe("My Test case", function () {
  const email = "Marwa100@example.com";
  const password = "123456";

  it("My second Test Case", function () {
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

    checkoutPage.getCheckoutPage().click();
    checkoutPage
      .warningBoxCheckedTerms()
      .should("contain.text", "Please accept the terms of service");
    checkoutPage.closeWarningBox().click();
    checkoutPage.checktermsandcondition().check();
    checkoutPage.getCheckoutPage().click();
  });
});
