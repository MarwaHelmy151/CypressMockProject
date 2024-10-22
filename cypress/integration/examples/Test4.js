// Test logging in with a valid username and an invalid password.

//<reference types="Cypress" />;
import LoginPage from "./pageObjects/LoginPage";

describe("My second Test case", function () {
  const email = "Marwa100@example.com";
  const password = "123456789";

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
