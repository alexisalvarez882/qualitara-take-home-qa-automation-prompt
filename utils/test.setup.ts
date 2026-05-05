// Handler of pageobjects
import { test as base, expect } from '@playwright/test'
import HomePage from "../pages/home.page";
import LoginPage from "../pages/login.page";
import SuccessfulLoginPage from "../pages/successful.login.page";
import DynamicLoadingPage from "../pages/dynamic.loading.page";
import CheckboxesPage from "../pages/checkboxes.page";


export type PageObjects = {
    homePage: HomePage
    loginPage: LoginPage
    successfulLoginPage: SuccessfulLoginPage
    dynamicLoadingPage: DynamicLoadingPage
    checkboxesPage: CheckboxesPage
}

export const test = base.extend<PageObjects>({
    homePage: async ({ page }, use) => {
        await use(new HomePage(page))
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page))
    },
    successfulLoginPage: async ({ page }, use) => {
        await use(new SuccessfulLoginPage(page))
    },
    dynamicLoadingPage: async ({ page }, use) => {
        await use(new DynamicLoadingPage(page))
    },
    checkboxesPage: async ({ page }, use) => {
        await use(new CheckboxesPage(page))
    },
})

export { expect, Page, Locator, Response } from '@playwright/test'
