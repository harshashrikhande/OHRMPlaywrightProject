import { test, expect } from '../fixtures/fixture';
import { LoginPage } from '../pages/LoginPage'

test('verify successful login', async ({ page, URLFixture }) => {
    test.setTimeout(60_000);
    const loginPage = new LoginPage(page);
    await loginPage.enterUsername("Admin")
    await loginPage.enterpassword('admin123')
    await loginPage.clickLoginButton()//45.07
    //console.log(page.url())
    await expect(page).toHaveURL(/dashboard/, { timeout: 15_000 })

})

test('verify login with invalid credential', async ({ page, URLFixture }) => {
    test.setTimeout(60_000);
    const loginPage = new LoginPage(page);
    await loginPage.enterUsername("Admin11")
    await loginPage.enterpassword('admin1')
    await loginPage.clickLoginButton()
    await loginPage.validateErrorMsg("Invalid credentials")
})