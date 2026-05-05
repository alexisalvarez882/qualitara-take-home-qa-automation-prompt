import { BasePage } from './base.page'

export default class HomePage extends BasePage {
    readonly exampleLinks = this.page.locator('ul a')

    async open(): Promise<void> {
        await super.open('')
    }

    linkByName(name: string) {
        return this.exampleLinks.filter({ hasText: name })
    }

    async clickOnLink(name: string): Promise<void> {
        await this.linkByName(name).first().click()
    }
}
