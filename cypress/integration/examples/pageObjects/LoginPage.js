class LoginPage {
  getLoginPage() {
    return cy.get(".ico-login");
  }
  getEmail() {
    return cy.get("#Email");
  }
  getPassword() {
    return cy.get("#Password");
  }
  getLoginButton() {
    return cy.get(".login-button");
  }
}

export default LoginPage;
