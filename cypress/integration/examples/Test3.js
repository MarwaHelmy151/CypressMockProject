// Test logging in with a valid username and a valid password.

//<refeence types="Cypress" />;
import LoginPage from "./pageObjects/LoginPage";

describe("My second Test case", function () {
  const email = "Marwa100@example.com";
  const password = "123456";

  it("My Test Case", function () {
    const loginPage = new LoginPage();
    cy.visit(Cypress.env("url"));
    loginPage.getLoginPage().click();
    loginPage.getEmail().type(email);
    loginPage.getPassword().type(password);
    loginPage.getLoginButton().click();
  });
});
