describe('template spec', () => {
  it('Should succesful add favorite book', () => {
    const bookTitle = `newbook-${Date.now()}`;
    cy.visit('/')
    cy.login();
    cy.createBook(bookTitle);
    cy.addToFavorite(bookTitle);
    cy.contains('.card', bookTitle)
      .contains('button', 'Delete from favorite')
      .should('be.visible');
  })

  it('Should show the added book in favorite menu', () => {
    const bookTitle = `newbook-${Date.now()}`;
    cy.visit('/')
    cy.login();
    cy.createBook(bookTitle);
    cy.addToFavorite(bookTitle);
    cy.contains('Favorite').click();
    cy.contains('.card', bookTitle)
      .should('be.visible');
  })
  it('Should remove book from favorite menu', () => {
    const bookTitle = `newbook-${Date.now()}`;
    cy.visit('/')
    cy.login();
    cy.createBook(bookTitle);
    cy.addToFavorite(bookTitle);
    cy.contains('Favorite').click();
    cy.contains('.card', bookTitle)
      .should('be.visible');
    cy.contains('.card', bookTitle)
      .contains('button', 'Delete from favorite')
      .click();
    cy.contains('.card', bookTitle)
      .should('not.exist');
  })
})