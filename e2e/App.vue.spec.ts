it('test basic navigation for mobile', () => {
  cy.visit('/')
  cy.title().should('eq', 'Varlet App Template')
  cy.hash().should('eq', '#/home')

  cy.get('.var-card').first().click()
  cy.hash().should('eq', '#/home/detail')

  cy.go('back')
  cy.hash().should('eq', '#/home')

  cy.get('.var-bottom-navigation-item').eq(1).click()
  cy.hash().should('eq', '#/topic')
})
