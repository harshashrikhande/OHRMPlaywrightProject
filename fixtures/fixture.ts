import { test as base, expect } from "@playwright/test"
import { LoginPage } from "../pages/LoginPage";
import { PIMPage } from "../pages/PIMPage";

type TestFixture = {
    URLFixture: void;
    loggedInFixture: void;
    searchEmpFixture: void
}
// homogenius type
export const test = base.extend<TestFixture>({
    URLFixture: async ({ page }, use) => {
        //before test case
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

        await use();// test case execution starts
        console.log("Test execution completed")// after test case
    },
    loggedInFixture: async ({ page }, use) => {
        const loginPage = new LoginPage(page)
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        await loginPage.enterUsername('Admin');

        await loginPage.enterpassword('admin123');

        await loginPage.clickLoginButton();

        await expect(page).toHaveURL(/dashboard/);

        await use();

        console.log("Test execution completed");
    },
    searchEmpFixture: async ({ page }, use) => {
        const pimPage = new PIMPage(page)
        await pimPage.navigateToPIMPage()
        await pimPage.enterEmployeeName()
        await pimPage.clickSearchButton()
        await pimPage.verifySavedEmp()
        await use();
        console.log("search completed");
    }

})
export { expect }