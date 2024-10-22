// Add discount code “AutomationDiscount2” and verify that it gives 20% discount

//<reference types="Cypress" />;
import LoginPage from "./pageObjects/LoginPage";
import AddtoCartPage from "./pageObjects/AddtoCartPage";
import ShoppingCartPage from "./pageObjects/ShoppingCartPage";

describe("My Test case", function () {
  const email = "Marwa100@example.com";
  const password = "123456";
  const originalPrice = 100;
  const expectedDiscountedPrice = originalPrice * 0.8;

  it("My second Test Case", function () {
    const loginPage = new LoginPage();
    const addtocartpage = new AddtoCartPage();
    const shoppingcartPage = new ShoppingCartPage();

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

    cy.get(".product-price").eq(0).should("contain.text", originalPrice);
    cy.get(".product-price")
      .eq(4)
      .should("contain.text", expectedDiscountedPrice);
  });
});
