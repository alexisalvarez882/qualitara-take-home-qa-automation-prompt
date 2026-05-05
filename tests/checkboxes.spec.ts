import { test, expect } from '../utils/test.setup'

test.describe('Checkboxes', () => {
    test('toggles checkbox states', async ({ homePage, checkboxesPage }) => {
        await homePage.open()
        await homePage.clickOnLink('Checkboxes')

        await expect(checkboxesPage.checkbox1).not.toHaveAttribute('checked', '')
        await expect(checkboxesPage.checkbox2).toHaveAttribute('checked', '')

        await checkboxesPage.clickCheckbox1()
        await expect(checkboxesPage.checkbox1).toHaveAttribute('checked', '')

        await checkboxesPage.clickCheckbox2()
        await expect(checkboxesPage.checkbox2).not.toHaveAttribute('checked', '')
    })
})

