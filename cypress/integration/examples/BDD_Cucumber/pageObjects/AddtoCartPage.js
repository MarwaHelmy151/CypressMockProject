class AddtoCartPage {
  getElectronicsList() {
    return cy.get('.top-menu > li [href="/electronics"]');
  }

  getCellPhonesItems() {
    return cy.get('.sub-category-item > div > a[href="/cell-phones"]');
  }

  selectCellPhone() {
    return cy.get(":nth-child(1) > .product-item > .picture > a > img");
  }

  addtoCartButtonCellphone() {
    return cy.get("#add-to-cart-button-43");
  }
  //
  getComputersList() {
    return cy.get('.top-menu > li [href="/computers"]');
  }

  getDesktopsItems() {
    return cy.get('.sub-category-item > div > a[href="/desktops"]');
  }

  selectDesktop() {
    return cy.get(":nth-child(1) > .product-item > .picture > a > img");
  }

  addtoCartButtonDesktop() {
    return cy.get("#add-to-cart-button-72");
  }
}

export default AddtoCartPage;
