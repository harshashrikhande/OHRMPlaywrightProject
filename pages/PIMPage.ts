
import { Page, Locator, expect } from "@playwright/test"
export class PIMPage {
    page: Page
    readonly PIMMenuLink: Locator
    readonly addButton: Locator
    readonly fullnameTextbox: Locator
    readonly middlenameTexbox: Locator
    readonly lastnameTextbox: Locator
    readonly employeeImage: Locator
    readonly createLoginDetailsCheckbox: Locator
    readonly usernameTextbox: Locator
    readonly statusRadioButton: Locator
    readonly passwordTextbox: Locator
    readonly comfirmPasswordTextbox: Locator
    readonly saveButton: Locator
    readonly employeenameTextbox: Locator
    readonly searchButton: Locator
    readonly editIcon: Locator
    readonly nationalityDropdown: Locator
    readonly nationalityOptions: Locator
    readonly maritalStatusDropdown: Locator
    readonly maritalStatusOptions: Locator
    readonly DOBTextbox: Locator
    readonly addAttachmentButton: Locator
    readonly searchRecord: Locator
    readonly deleteIcon: Locator
    readonly searchNoRecord: Locator
    readonly deleteButton: Locator


    constructor(page: Page) {
        this.page = page
        this.PIMMenuLink = page.getByRole('link', { name: 'PIM' })
        this.addButton = page.getByRole('button', { name: ' Add ' })
        this.fullnameTextbox = page.getByPlaceholder('First Name')
        this.middlenameTexbox = page.getByPlaceholder('Middle Name')
        this.lastnameTextbox = page.getByPlaceholder('Last Name')
        this.employeeImage = page.locator('.oxd-file-input')
        this.createLoginDetailsCheckbox = page.locator('.oxd-switch-input--active')
        this.usernameTextbox = page.locator("//label[text()='Username']/parent::div/following-sibling::div/input")
        this.statusRadioButton = page.locator("//label[text()='Enabled']/child::input")
        this.passwordTextbox = page.locator("//label[text()='Password']/parent::div/following-sibling::div/input")
        this.comfirmPasswordTextbox = page.locator("//label[text()='Confirm Password']/parent::div/following-sibling::div/input")
        this.saveButton = page.getByRole('button', { name: ' Save ' })
        this.employeenameTextbox = page.locator("//label[text()='Employee Name']/parent::div/following-sibling::div//input")
        this.searchButton = page.getByRole('button', { name: ' Search ' })
        this.editIcon = page.locator('.oxd-table-card', { hasText: 'nehaa' }).locator('.bi-pencil-fill')
        this.nationalityDropdown = page.locator('.oxd-input-group', { hasText: 'Nationality' }).locator('.oxd-select-text')
        this.nationalityOptions = page.getByRole('option', { name: 'British' })
        this.maritalStatusDropdown = page.locator('.oxd-input-group', { hasText: 'Marital Status' }).locator('.oxd-select-text')
        this.maritalStatusOptions = page.getByRole('option', { name: 'Single' })
        this.DOBTextbox = page.locator('.oxd-input-group', { hasText: 'Date of Birth' }).locator('input')
        this.addAttachmentButton = page.locator('.oxd-file-input')
        this.searchRecord = page.locator('.oxd-text.oxd-text--span', { hasText: '(1) Record Found' })
        this.searchNoRecord = page.locator('oxd-text.oxd-text--span', { hasText: 'No Records Found' })
        this.deleteIcon = page.locator('.oxd-table-card', { hasText: 'nehaa' }).locator(' .bi-trash')
        this.deleteButton = page.getByRole('button', { name: ' Yes, Delete ' })
    }

    async navigateToPIMPage() {
        await this.PIMMenuLink.click()
    }

    async clickAddButton() {
        await this.addButton.click()
    }

    async enterFullname() {
        await this.fullnameTextbox.fill('nehaa')
    }

    async enterMiddlename() {
        await this.middlenameTexbox.fill('kumari')
    }

    async enterLastname() {
        await this.lastnameTextbox.fill('ji')
    }

    async addEmployeeImage() {
        this.employeeImage.setInputFiles('C:/Users/Harsha/OneDrive/Pictures/hanuman_jayanti_wallpaper_19.jpg');

    }

    async clickCreateLoginDetailsCheckbox() {
        await this.createLoginDetailsCheckbox.check()
    }

    async enterUsername() {
        await this.usernameTextbox.fill('nehaa')
    }

    async selectStatus() {
        await this.statusRadioButton.check()
    }

    async enterPassword() {
        await this.passwordTextbox.fill('Aa@12345678')
    }

    async confirmPassword() {
        await this.comfirmPasswordTextbox.fill('Aa@12345678')
    }

    async clickSaveButton() {
        await this.saveButton.click()
    }

    async enterEmployeeName() {
        await this.employeenameTextbox.fill('nehaa')
    }

    async clickSearchButton() {
        await this.searchButton.click()
    }

    async verifySavedEmp() {
        await expect(this.searchRecord).toHaveText('(1) Record Found')
    }

    async clickEditIcon() {
        await this.editIcon.click()
    }

    async selectNationality() {
        await this.nationalityDropdown.click()
        await this.nationalityOptions.click()
    }

    async selectMaritalStatus() {
        await this.maritalStatusDropdown.click()
        await this.maritalStatusOptions.click()
    }

    async enterDOB() {
        await this.DOBTextbox.fill("1995-10-05")
    }

    async addAttachment() {
        await this.addAttachmentButton.setInputFiles('C:/Users/Harsha/OneDrive/Desktop/book.png')
    }

    async savePersonalDetailsButton() {
        await this.saveButton.last().click();
    }

    async clickDeleteIcon() {
        await this.deleteIcon.click()
    }

    async clickDeleteButton() {
        await this.deleteButton.click()
    }

    async verifyDeletedRecord() {
        await expect(this.searchNoRecord).toHaveText('No Records Found')
    }
}