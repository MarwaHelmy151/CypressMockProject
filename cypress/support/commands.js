// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//Cypress.Commands.add('registerCustomer', (name, email, password) => {
Cypress.Commands.add(
  "registerCustomer",
  (firstname, lastname, email, password) => {
    cy.get(".ico-register").click();
    cy.get("#FirstName").type(firstname);
    cy.get("#LastName").type(lastname);
    cy.get("#Email").type(email);
    cy.get("#Password").type(password);
    cy.get("#ConfirmPassword").type(password);
    cy.get("#register-button").click();
    cy.get(".result").then(function (element) {
      const message = element.text();
      expect(message.includes("Your registration completed")).to.be.true;
    });
    cy.get(".ico-logout").click();
  }
);

Cypress.Commands.add("logout", () => {
  cy.get(".ico-logout").click();
  cy.url().should("include", "https://demowebshop.tricentis.com/");
});

//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
