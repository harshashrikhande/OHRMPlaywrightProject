import { expect, Locator, Page } from '@playwright/test';
export class LoginPage {
    page: Page
    readonly usernameTextbox: Locator
    readonly passwordTextbox: Locator
    readonly loginButton: Locator
    readonly errormsg: Locator


    constructor(page: Page) {
        this.page = page;
        this.usernameTextbox = page.getByRole('textbox', { name: 'username' })
        this.passwordTextbox = page.getByRole('textbox', { name: 'password' })
        this.loginButton = page.getByRole('button', { name: ' Login ' })
        this.errormsg = page.locator('.oxd-alert-content-text')
    }

    async enterUsername(username: string) {
        await this.usernameTextbox.fill(username);
    }

    async clearUsername() {
        await this.usernameTextbox.clear();
    }

    async enterpassword(password: string) {
        await this.passwordTextbox.fill(password)
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }

    async validateErrorMsg(errormsg: string = "Invalid credentials") {
        await expect(this.errormsg).toHaveText(errormsg, { timeout: 15_000 });
    }
}