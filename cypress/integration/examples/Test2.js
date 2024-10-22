// Try to register with an already existing customer

//<reference types="Cypress" />;
import RegisterPage from "./pageObjects/RegisterPage";

describe("My second Test case", function () {
  const customers = [
    {
      firstname: "Marwa",
      lastname: "Test",
      email: "Marwa100@example.com",
      password: "Password123!",
    },
  ];
  it("My second Test Case", function () {
    const registerPage = new RegisterPage();
    cy.visit(Cypress.env("url"));

    customers.forEach((customer) => {
      cy.registerCustomer(
        customer.firstname,
        customer.lastname,
        customer.email,
        customer.password,
        customer.password
      );
      registerPage.geterrorMessage.then(function (element) {
        const errorMessage = element.text();
        expect(
          errorMessage.includes("The specified email already exists")
        ).to.be.true;
      });
    });
  });
});
