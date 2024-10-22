class RegisterPage {
  getMessage() {
    return cy.get(".result");
  }

  geterrorMessage() {
    return cy.get(".validation-summary-errors");
  }

  getLogOutPage() {
    return cy.get(".ico-logout");
  }

  getRegister() {
    return cy.get(".ico-register");
  }

  getFirstName() {
    return cy.get("#FirstName");
  }
  getLastName() {
    return cy.get("#LastName");
  }

  getEmail() {
    return cy.get("#Email");
  }

  getPassword() {
    return cy.get("#Password");
  }

  getconfirmPassword() {
    return cy.get("#ConfirmPassword");
  }

  getRegisterButton() {
    return cy.get("#register-button");
  }
}

export default RegisterPage;
