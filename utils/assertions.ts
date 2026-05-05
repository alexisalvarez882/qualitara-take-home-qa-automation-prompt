import { expect, type Page } from '@playwright/test'
import type LoginPage from '../pages/login.page'
import type SuccessfulLoginPage from '../pages/successful.login.page'
import { LoginDataRow } from '../entities/login.data.row.entity'

export default class Assertions {
    static async assertLoginResult(
        page: Page,
        data: LoginDataRow,
        pages: { loginPage: LoginPage; successfulLoginPage: SuccessfulLoginPage }
    ): Promise<void> {
        const assertionsByValidity = {
            valid: async () => {
                await expect(page).toHaveURL(/\/secure/)
                await expect(pages.successfulLoginPage.title).toContainText('Secure Area')
                await expect(pages.successfulLoginPage.successMessage).toContainText('You logged into a secure area!')
            },
            invalid: async () => {
                await expect(page).not.toHaveURL(/\/secure/)
                if (data.isValid || !data.error) throw new Error('Missing expected "error" for invalid login data row')
                await expect(pages.loginPage.flashMessage).toContainText(data.error)
            },
        } as const

        await (data.isValid ? assertionsByValidity.valid() : assertionsByValidity.invalid())
    }
}

