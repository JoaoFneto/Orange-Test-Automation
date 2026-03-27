class LoginPage {

    username() {
        cy.get('[name="username"]', {timeout: 20000 }).type('Admin')
    }
    password() {
        cy.get('[name="password"]').type('admin123')
    }
    buttonLogin() {
        cy.contains('button', ' Login ').click()
    }
    verifyDashBord() {
        cy.location('pathname', { timeout: 10000 }).should('equal', '/web/index.php/dashboard/index')
    }
    confirmDashBord() {
        cy.get('.orangehrm-dashboard-grid', { timeout: 20000 }).should('be.visible')
    }
}
export default new LoginPage