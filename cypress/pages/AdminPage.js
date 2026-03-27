class AdminPage {

    abaAdmin() {
        cy.contains('span', 'Admin', { timeout: 10000 }).click()
    }
    usernameAdmin(){
        cy.get('[data-v-957b4417] .oxd-input').type('JoãoQA')
    }
    outherName(){
         cy.get('input[placeholder="Type for hints..."]', { timeout: 10000 }).type('freire')
    }
    userRoleList(){
        cy.get(".oxd-select-wrapper").eq(0).click()
    }
    userRoleSelect(){
        cy.contains(".oxd-select-dropdown", 'Admin').click()
    }
    statusList(){
        cy.get(".oxd-select-wrapper").eq(1).click()
    }
    statusSelect(){
        cy.contains(".oxd-select-dropdown", 'Enable').click()
    }
    buttonReset(){
        cy.contains('button', 'Reset').click()
    }
}


export default new AdminPage