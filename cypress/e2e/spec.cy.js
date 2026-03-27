import LoginPage from '../pages/LoginPage'
import AdminPage from '../pages/AdminPage'
import MyInfoPage from '../pages/MyInfoPage'

describe('Orange HRM Test spec', () => {
  

  it('Login - Success', () => {
    cy.visit("auth/login")

    LoginPage.username()
    LoginPage.password()
    LoginPage.buttonLogin()
    LoginPage.verifyDashBord()
    LoginPage.confirmDashBord()

    AdminPage.abaAdmin()
    AdminPage.usernameAdmin()
    AdminPage.outherName()
    AdminPage.userRoleList()
    AdminPage.userRoleSelect()
    AdminPage.statusList()
    AdminPage.statusSelect()
    AdminPage.buttonReset()

    MyInfoPage.buttonMyinfo()
    MyInfoPage.firstName()
    MyInfoPage.middleName()
    MyInfoPage.lastName()
    MyInfoPage.idFunc()
    MyInfoPage.outherId()
    MyInfoPage.driveLicence()
    MyInfoPage.licenceDate()
    MyInfoPage.clearLicenceDate()
    MyInfoPage.dateLicence()
    MyInfoPage.nationality()
    MyInfoPage.nationalityTest()
    MyInfoPage.maStatus()
    MyInfoPage.maStatusSelect()
    MyInfoPage.dateNiver()
    MyInfoPage.gender()
    MyInfoPage.buttonSave()
  })
})