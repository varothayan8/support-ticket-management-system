describe('GodzillaCoder SupportDesk E2E', () => {
  it('logs in and navigates tickets', () => {
    cy.visit('http://localhost:5173');
    cy.get('[name="email"]').click();
    cy.get('[name="email"]').type(Cypress.env('TEST_EMAIL'));
    cy.get('[name="password"]').click();
    cy.get('[name="password"]').type(`${Cypress.env('TEST_PASSWORD')}{enter}`);
    cy.url().should('include', '/dashboard');
    cy.contains('Welcome back').should('be.visible');
  });
});