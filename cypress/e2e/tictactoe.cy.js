describe('Tic Tac Toe E2E Tests', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Displays the menu on initial load', () => {
    // Verify that the menu elements are visible
    cy.get('.menu').should('exist');
    cy.get('.menu-heading').should('contain.text', 'Tic Tac Toe');
    cy.get('.menu-text').should('contain.text', 'Select Game Mode:');
    cy.contains('Player vs Player').should('exist');
    cy.contains('Player vs Computer').should('exist');
  });

  it('Switches to game screen when a mode is selected', () => {
    cy.contains('Player vs Computer').click();
    cy.get('.board').should('exist');
    cy.get('.cell').should('have.length', 9);
  });

  it('Allows playing moves and detects a win (human mode)', () => {
    cy.contains('Player vs Player').click();

    cy.get('.cell').eq(0).click();
    cy.get('.cell').eq(1).click();
    cy.get('.cell').eq(3).click();
    cy.get('.cell').eq(2).click();
    cy.get('.cell').eq(6).click();

    cy.get('.result').should('contain.text', 'X wins!');
  });

  it('Resets the game when the Reset Game button is clicked', () => {
    cy.contains('Player vs Player').click();

    cy.get('.cell').eq(0).click();
    cy.get('.cell').eq(0).should('contain.text', 'X');

    cy.contains('Reset Game').click();

    cy.get('.cell').each(($cell) => {
      cy.wrap($cell).should('have.text', '');
    });

    cy.get('.result').should('have.text', '');
  });

  it('Returns to the menu when Back to Menu is clicked', () => {
    cy.contains('Player vs Computer').click();

    cy.get('.board').should('exist');

    cy.contains('Back to Menu').click();

    cy.get('.menu').should('exist');
  });
});
