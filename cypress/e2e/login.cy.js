it("Shoukd open start page", () => {
    cy.visit("localhost:3000");
    cy.contains('Books list')
})