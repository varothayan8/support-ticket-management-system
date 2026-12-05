describe('GodzillaCoder SupportDesk E2E', () => {
  it('logs in and navigates tickets', () => {
    cy.visit('/login');
    cy.env(['TEST_EMAIL', 'TEST_PASSWORD']).then(({ TEST_EMAIL, TEST_PASSWORD }) => {
      cy.get('[name="email"]').click();
      cy.get('[name="email"]').type(TEST_EMAIL);
      cy.get('[name="password"]').click();
      cy.get('[name="password"]').type(`${TEST_PASSWORD}{enter}`, { log: false });
    });
    cy.url().should('include', '/home');
    cy.contains('GodzillaCoder SupportDesk').should('be.visible');
  });
});