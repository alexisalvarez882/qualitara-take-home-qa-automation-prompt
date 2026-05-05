import { test } from '../utils/test.setup'
import Assertions from '../utils/assertions'
import { LoginDataRow } from '../entities/login.data.row.entity'

const validUsername = process.env.VALID_USERNAME as string
const validPassword = process.env.VALID_PASSWORD as string

const loginData = [
    new LoginDataRow({ username: validUsername, password: validPassword, isValid: true }),
    new LoginDataRow({ username: 'aaaa', password: validPassword, isValid: false, error: 'Your username is invalid!' }),
    new LoginDataRow({ username: validUsername, password: 'aaaa', isValid: false, error: 'Your password is invalid!' }),
] as const

test.describe('Login', () => {
    for (const data of loginData) {
        test(`login with username="${data.username}" password="${data.password}"`, async ({ page, loginPage, successfulLoginPage }) => {
            await loginPage.open()
            await loginPage.login(data.username, data.password)

            await Assertions.assertLoginResult(page, data, { loginPage, successfulLoginPage })
        })
    }
})

