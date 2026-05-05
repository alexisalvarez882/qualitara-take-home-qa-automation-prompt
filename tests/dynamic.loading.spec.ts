import { test, expect } from '../utils/test.setup'
import { Timeouts } from '../utils/timeouts.enum'

test.describe('Dynamic Loading', () => {
    test('shows Hello World after loading finishes', async ({ dynamicLoadingPage }) => {
        await dynamicLoadingPage.open()
        await dynamicLoadingPage.clickStart()

        await expect(dynamicLoadingPage.loading).toBeVisible({ timeout: Timeouts.MEDIUM_TIMEOUT })
        await expect(dynamicLoadingPage.loading).toBeHidden({ timeout: Timeouts.LONG_TIMEOUT })

        await expect(dynamicLoadingPage.helloWorldLabel).toBeVisible({ timeout: Timeouts.SHORT_TIMEOUT })
    })
})

