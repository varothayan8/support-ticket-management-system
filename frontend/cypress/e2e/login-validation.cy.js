describe('GodzillaCoder SupportDesk - AI Login Test', () => {
  it('checks login form validation using Cypress AI', () => {
    cy.prompt([
      'Visit https://godzilla-supportdesk.onrender.com/login',
      'Verify the Welcome back heading is visible',
      'Verify the email field is visible',
      'Verify the password field is visible'
    ]);

    cy.visit('https://godzilla-supportdesk.onrender.com/login');
    cy.get('input[name="email"]').should('be.visible');
    cy.get('input[name="password"]').should('be.visible');
    cy.get('form button[type="submit"]').click();
    cy.contains('Please enter your email and password.')
      .should('be.visible');
  });
});
