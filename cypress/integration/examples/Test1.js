//<reference types="Cypress" />;
import RegisterPage from "./pageObjects/RegisterPage";

describe("My first test case", function () {
  const customers = [
    {
      firstname: "Marwa",
      lastname: "Test",
      email: "Marwa11001@example.com",
      password: "123456",
    },
    {
      firstname: "Ahmed",
      lastname: "Test",
      email: "Ahmed22001@example.com",
      password: "123456",
    },
    {
      firstname: "Aya",
      lastname: "Test",
      email: "Aya32001@example.com",
      password: "123456",
    },
  ];

  it("My first Test Case", function () {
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
      registerPage.getMessage().then(function (element) {
        const message = element.text();
        expect(message.includes("Your registration completed")).to.be.true;
      });
      registerPage.getLogOutPage().click();
    });
  });
});
