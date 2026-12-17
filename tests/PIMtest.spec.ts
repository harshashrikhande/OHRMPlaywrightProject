import { test, expect } from '../fixtures/fixture'
import { PIMPage } from '../pages/PIMPage'

test('add new employee', async ({ page, loggedInFixture }) => {
    test.slow()
    const pimPage = new PIMPage(page)
    await pimPage.navigateToPIMPage()
    await pimPage.clickAddButton()
    await pimPage.enterFullname()
    await pimPage.enterMiddlename()
    await pimPage.enterLastname()
    await pimPage.addEmployeeImage()
    await pimPage.clickCreateLoginDetailsCheckbox()
    await pimPage.enterUsername()
    await pimPage.selectStatus()
    await pimPage.enterPassword()
    await pimPage.confirmPassword()
    await pimPage.clickSaveButton()
    await expect(page).toHaveURL(/viewPersonalDetails/, { timeout: 15_000 })
})

test('edit employee details', async ({ page, loggedInFixture, searchEmpFixture }) => {
    test.slow()
    const pimPage = new PIMPage(page)
    await pimPage.clickEditIcon()
    await pimPage.selectNationality()
    await pimPage.selectMaritalStatus()
    //await pimPage.enterDOB()
    await pimPage.addAttachment()
    await pimPage.savePersonalDetailsButton()

})

test('delete employee details', async ({ page, loggedInFixture, searchEmpFixture }) => {
    test.slow()
    const pimPage = new PIMPage(page)
    await pimPage.clickDeleteIcon()
    await pimPage.clickDeleteButton()
    await pimPage.verifyDeletedRecord()

})