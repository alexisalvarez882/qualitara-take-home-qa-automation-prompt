import { BasePage } from './base.page'

export default class DynamicLoadingPage extends BasePage {
    readonly startButton = this.page.getByRole('button', { name: 'Start' })
    readonly loading = this.page.locator('#loading')
    readonly helloWorldLabel = this.page.getByText('Hello World!')

    async open(): Promise<void> {
        await super.open('/dynamic_loading/1')
    }

    async clickStart(): Promise<void> {
        await this.startButton.click()
    }
}

