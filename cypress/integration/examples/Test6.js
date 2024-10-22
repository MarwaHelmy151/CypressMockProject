// After logging in add a new product to cart and verify that it was added successfully.
import LoginPage from "./pageObjects/LoginPage";
import AddtoCartPage from "./pageObjects/AddtoCartPage";

//<reference types="Cypress" />;
describe("My second Test case", function () {
  const email = "Marwa100@example.com";
  const password = "123456";

  it("My Test Case", function () {
    const loginPage = new LoginPage();
    const addtocartpage = new AddtoCartPage();

    cy.visit(Cypress.env("url"));
    loginPage.getLoginPage().click();
    loginPage.getEmail().type(email);
    loginPage.getPassword().type(password);
    loginPage.getLoginButton().click();

    addtocartpage.getElectronicsList().click();
    addtocartpage.getCellPhonesItems().click();
    addtocartpage.selectCellPhone().click();
    addtocartpage.addtoCartButtonCellphone().click();

    cy.get(".content").should("be.visible");
  });
});
