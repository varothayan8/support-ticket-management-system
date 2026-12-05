// Run only against an isolated development/test database. Creates and deletes a test account.
describe('SupportDesk real API workflow', () => {
  it('registers, creates and edits a ticket, deletes it and updates/deletes the profile', () => {
    const email = `e2e-${Date.now()}@example.com`;
    cy.visit('/');
    cy.contains('GodzillaCoder SupportDesk').should('be.visible');
    cy.contains('a','Sign Up').click();
    cy.get('#name').type('E2E Test User');
    cy.get('#email').type(email);
    cy.get('#password').type('TestPass123!');
    cy.get('#confirm').type('TestPass123!');
    cy.contains('button','Create Account').click();
    cy.location('pathname').should('eq','/home');
    cy.contains('nav a','Create Ticket').click();
    cy.get('input[name="title"], #title').type('E2E ticket');
    cy.get('textarea[name="description"], #description').type('Test issue for integration verification.');
    cy.contains('button','Submit Ticket').click();
    cy.contains('E2E ticket').should('be.visible');
    cy.contains('tr','E2E ticket').contains('View Details').click();
    cy.contains('button','Edit Ticket').click();
    cy.get('input[name="title"], #title').clear().type('E2E ticket updated');
    cy.contains('button','Save').click();
    cy.contains('h2','E2E ticket updated').should('be.visible');
    cy.contains('button','Delete').click();
    cy.get('[role="dialog"]').contains('button','Delete').click();
    cy.location('pathname').should('eq','/tickets');
    cy.contains('E2E ticket updated').should('not.exist');
    cy.contains('nav a','Users').click();
    cy.contains('E2E Test User').should('be.visible');
    cy.contains('nav a','My Profile').click();
    cy.get('#profile-name').clear().type('E2E Updated User');
    cy.contains('button','Save Changes').click();
    cy.contains('Profile updated successfully.').should('be.visible');
    cy.contains('button','Delete Account').click();
    cy.get('[role="dialog"]').contains('button','Delete').click();
    cy.location('pathname').should('eq','/');
  });
});
