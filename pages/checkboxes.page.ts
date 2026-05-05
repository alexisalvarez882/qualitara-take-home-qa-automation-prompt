import { BasePage } from './base.page'

export default class CheckboxesPage extends BasePage {
    readonly checkbox1 = this.page.locator('#checkboxes input[type="checkbox"]').nth(0)
    readonly checkbox2 = this.page.locator('#checkboxes input[type="checkbox"]').nth(1)

    async open(): Promise<void> {
        await super.open('/checkboxes')
    }

    async clickCheckbox1(): Promise<void> {
        await this.checkbox1.click()
    }

    async clickCheckbox2(): Promise<void> {
        await this.checkbox2.click()
    }
}

