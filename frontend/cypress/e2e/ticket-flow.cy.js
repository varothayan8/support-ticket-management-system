describe('GodzillaCoder SupportDesk E2E', () => {
  it('logs in and navigates tickets', () => {
    cy.visit('http://localhost:5173');
    cy.get('[name="email"]').click();
    cy.get('[name="email"]').type('abhjeet.singh000@gmail.com');
    cy.get('[name="password"]').click();
    cy.get('[name="password"]').type('Abhi@123{enter}');
    cy.url().should('include', '/dashboard');
    cy.contains('Welcome back').should('be.visible');
  });
});