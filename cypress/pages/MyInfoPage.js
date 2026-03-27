class MyInfoPage {

    buttonMyinfo() {
        cy.get('[href="/web/index.php/pim/viewMyDetails"]').click()
    }
    firstName() {
        cy.get('.oxd-input--active').eq(1).clear().type('João')
}
    middleName() {
        cy.get(".orangehrm-middlename").clear().type('Freire')
    }
    lastName(){
        cy.get(".oxd-input--active").eq(2).clear().type('Silva')
    }
    idFunc(){
        cy.get(".oxd-input--active").eq(3).clear().type('1022')
    }
    outherId(){
        cy.get(".oxd-input--active",{timeout:10000}).eq(4).clear().type('22')
    }
    driveLicence(){
        cy.get(".oxd-input--active").eq(5).clear().type('856431')
    }
    licenceDate(){
        cy.get('[data-v-4a95a2e0] ,.oxd-date-wrapper').eq(0).click()
    }
    clearLicenceDate(){
       cy.contains('[data-v-4a95a2e0] ,.oxd-date-wrapper','Clear').click()
    }
    dateLicence(){
        cy.get('.oxd-calendar-date').contains('15').type('2026-03-09')
    }
    nationality(){
       cy.get(':nth-child(5) > :nth-child(1) > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text-input').click()
    }
    nationalityTest(){
        cy.contains('Brazilian').click()
    }
    maStatus(){
        cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text-input').click()
    }
    maStatusSelect(){
        cy.contains('Married').click()
    }
    dateNiver(){
        cy.get(':nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-date-wrapper > .oxd-date-input > .oxd-input').clear().type('1992-19-03')
    }
    gender(){
       cy.get(':nth-child(1) > :nth-child(2) > .oxd-radio-wrapper > label > .oxd-radio-input').click()
    }
    buttonSave(){
        cy.get('.oxd-button').eq(0).click()
    }
}
export default new MyInfoPage