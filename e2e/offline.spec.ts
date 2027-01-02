import { expect, test } from '@playwright/test'
import { furnish, newAccount, openApp, row } from './support'

test('opens without a connection and says when something was not saved', async ({
  page,
  context,
}) => {
  await openApp(page, await furnishedAccount())
  await page.getByRole('button', { name: /^Cozinha/ }).click()
  await expect(row(page, 'Armário 1')).toBeVisible()
  await page.evaluate(() => navigator.serviceWorker.ready)
  await page.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', { value: 'hidden' })
    document.dispatchEvent(new Event('visibilitychange'))
  })

  await context.setOffline(true)
  await page.goto('/')
  await page.getByRole('button', { name: /^Cozinha/ }).click()
  await expect(row(page, 'Armário 1')).toContainText('Panela, Xícara')

  await page.getByRole('button', { name: 'Novo container' }).click()
  await page.getByLabel('Nome').fill('Prateleira')
  await page.getByRole('button', { name: 'Salvar' }).click()
  await expect(page.getByText('Não deu para salvar')).toBeVisible()
  await expect(page.getByLabel('Nome')).toHaveValue('Prateleira')

  await context.setOffline(false)
  await page.getByRole('button', { name: 'Salvar' }).click()
  await expect(row(page, 'Prateleira')).toBeVisible()
})

async function furnishedAccount() {
  const account = await newAccount()
  await furnish(account)
  return account
}
