import { BasePage } from './base.page'

export default class SuccessfulLoginPage extends BasePage {
    readonly successMessage = this.page.locator('#flash.flash.success')
    readonly title = this.page.locator('h2')
    readonly logoutButton = this.page.locator('a[href="/logout"]')

    async clickLogout(): Promise<void> {
        await this.logoutButton.click()
    }

    async logout(): Promise<void> {
        await this.clickLogout()
    }
}

