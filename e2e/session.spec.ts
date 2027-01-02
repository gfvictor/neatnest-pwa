import { expect, test } from '@playwright/test'
import { furnish, newAccount, openApp, PASSWORD } from './support'

test('signs in, greets by name and remembers the chosen space', async ({ page }) => {
  const account = await newAccount('Sayo')
  await page.goto('/')
  await expect(page).toHaveURL('/login')

  await page.getByLabel('E-mail').fill(account.email)
  await page.getByRole('button', { name: 'Entrar' }).click()
  await expect(page.getByText('Preencha a senha.')).toBeVisible()

  await page.getByLabel('Senha').fill('senha errada')
  await page.getByRole('button', { name: 'Entrar' }).click()
  await expect(page.getByText('Verifique suas credenciais')).toBeVisible()

  await page.getByLabel('Senha').fill(PASSWORD)
  await page.getByRole('button', { name: 'Entrar' }).click()
  await expect(page.getByRole('heading', { name: 'Bem-vinda, Sayo' })).toBeVisible()
  await expect(page.getByText(/v2\.0\.0/)).toBeVisible()

  await page.getByRole('button', { name: /^Trabalho/ }).click()
  await expect(page.getByRole('heading', { name: 'Trabalho' })).toBeVisible()
  await page.goto('/')
  await expect(page).toHaveURL('/workplace')
})

test('creates an account', async ({ page }) => {
  await page.goto('/login')
  await page.getByRole('button', { name: /Inscreva-se aqui/ }).click()
  await page.getByLabel('Nome').fill('Ana')
  await page.getByLabel('E-mail').fill(`ana${Date.now()}@test.dev`)
  await page.getByLabel('Senha').fill(PASSWORD)
  await page.getByRole('button', { name: 'Registrar' }).click()
  await expect(page.getByRole('heading', { name: 'Bem-vindo, Ana' })).toBeVisible()
})

test('renews an expired access token without the user noticing', async ({ page }) => {
  const account = await newAccount()
  await furnish(account)
  let renewals = 0
  page.on('request', (request) => {
    if (request.method() === 'POST' && request.url().endsWith('/auth/refresh')) renewals += 1
  })
  await openApp(page, { ...account, accessToken: 'expired' })
  await expect(page.getByRole('button', { name: /^Cozinha/ })).toBeVisible()
  expect(renewals).toBe(1)
})

test('goes back to the login when the session is over', async ({ page }) => {
  const account = await newAccount()
  await openApp(page, { ...account, accessToken: 'expired', refreshToken: 'expired' })
  await expect(page).toHaveURL('/login')
  expect(await page.evaluate(() => localStorage.getItem('token'))).toBeNull()
})

test('signs out and leaves nothing behind', async ({ page }) => {
  const account = await newAccount()
  await furnish(account)
  await openApp(page, account)
  await expect(page.getByRole('button', { name: /^Cozinha/ })).toBeVisible()

  await page.getByRole('button', { name: 'Perfil' }).click()
  await expect(page.getByText('NeatNest, versão 2.0.0')).toBeVisible()
  await page.getByRole('button', { name: 'Sair' }).click()
  await expect(page).toHaveURL('/login')
  expect(
    await page.evaluate(() => [
      localStorage.getItem('refresh_token'),
      localStorage.getItem('neatnest-cache'),
    ]),
  ).toEqual([null, null])
})

test('keeps the dark mode after reopening', async ({ page }) => {
  await openApp(page, await newAccount(), '/profile')
  await page.getByRole('switch', { name: 'Modo escuro' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.getByRole('switch', { name: 'Modo escuro' })).toBeChecked()
})
