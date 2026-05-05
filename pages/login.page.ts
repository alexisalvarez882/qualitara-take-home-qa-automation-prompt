import { BasePage } from './base.page'

export default class LoginPage extends BasePage {
    readonly username = this.page.locator('#username')
    readonly password = this.page.locator('#password')
    readonly loginButton = this.page.locator('form#login button[type="submit"]')
    readonly flashMessage = this.page.locator('#flash')

    async open(): Promise<void> {
        await super.open('/login')
    }

    async fillUsername(username: string): Promise<void> {
        await this.username.fill(username)
    }

    async fillPassword(password: string): Promise<void> {
        await this.password.fill(password)
    }

    async clickLogin(): Promise<void> {
        await this.loginButton.click()
    }

    async login(username: string, password: string): Promise<void> {
        await this.fillUsername(username)
        await this.fillPassword(password)
        await this.clickLogin()
    }
}

