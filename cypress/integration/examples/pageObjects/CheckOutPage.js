class CheckOutPage {
  getCheckoutPage() {
    return cy.get("#checkout");
  }
  warningBoxCheckedTerms() {
    return cy.get("#terms-of-service-warning-box");
  }
  closeWarningBox() {
    return cy.get(".ui-button-icon-primary");
  }
  checktermsandcondition() {
    return cy.get("#termsofservice");
  }
  billingAddressContinueButton() {
    return cy.get("#billing-buttons-container > .button-1");
  }
  selectCountry() {
    return cy.get("#BillingNewAddress_CountryId");
  }
  addCity() {
    return cy.get("#BillingNewAddress_City");
  }
  addAddress() {
    return cy.get("#BillingNewAddress_Address1");
  }
  addZipCode() {
    return cy.get("#BillingNewAddress_ZipPostalCode");
  }
  addPhoneNumber() {
    return cy.get("#BillingNewAddress_PhoneNumber");
  }
  shippingContinueButton() {
    return cy.get("#shipping-buttons-container > .button-1");
  }
  shippingMethodButton() {
    return cy.get("#shipping-method-buttons-container > .button-1");
  }
  selectpaymentMethod() {
    return cy.get("#paymentmethod_2");
  }
  paymentInfoContinueButton() {
    return cy.get("#payment-info-buttons-container > .button-1");
  }
  confirmOrderButton() {
    return cy.get("#confirm-order-buttons-container > .button-1");
  }
}

export default CheckOutPage;
