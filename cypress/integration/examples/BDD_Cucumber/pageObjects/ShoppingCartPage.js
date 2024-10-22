class ShoppingCartPage {
  getShoppingCartPage() {
    return cy.get(".ico-cart > .cart-label");
  }
  getDiscountCode() {
    return cy.get(".discount-coupon-code");
  }

  applyDiscountCodeButton() {
    return cy.get('input[name="applydiscountcouponcode"]');
  }

  messageDiscountaddsuccessfully() {
    return cy.get(".message");
  }
}

export default ShoppingCartPage;
