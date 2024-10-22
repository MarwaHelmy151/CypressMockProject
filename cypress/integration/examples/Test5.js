// Test logging in with an invalid username
import LoginPage from "./pageObjects/LoginPage";

//<reference types="Cypress" />;
describe("My second Test case", function () {
  const email = "x@example.com";
  const password = "123456";

  it("My Test Case", function () {
    const loginPage = new LoginPage();

    cy.visit(Cypress.env("url"));
    loginPage.getLoginPage().click();
    loginPage.getEmail().type(email);
    loginPage.getPassword().type(password);
    loginPage.getLoginButton().click();

    cy.get(".validation-summary-errors").should("be.visible");
  });
});
