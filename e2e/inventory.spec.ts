import { expect, test } from '@playwright/test'
import { furnish, newAccount, openApp, row } from './support'
import type { ContainerData, Item, PlaceData } from '../src/lib/types'

for (const { space, path, place, one } of [
  { space: 'Casa', path: '/household', place: '/room', one: 'cômodo' },
  { space: 'Trabalho', path: '/workplace', place: '/section', one: 'setor' },
]) {
  test(`builds an inventory from scratch in ${space}`, async ({ page }) => {
    const account = await newAccount()
    await openApp(page, account, path)
    await expect(page.getByText(/^0 .*, 0 objetos$/)).toBeVisible()

    await page.getByRole('button', { name: `Novo ${one}` }).click()
    await page.getByRole('button', { name: 'Salvar' }).click()
    await expect(page.getByText('Dê um nome.')).toBeVisible()
    await page.getByLabel('Nome').fill('Estoque')
    await page.getByRole('button', { name: 'Salvar' }).click()
    await expect(page.getByRole('dialog')).toBeHidden()

    await page.getByRole('button', { name: /^Estoque/ }).click()
    await page.getByRole('button', { name: 'Adicionar objeto' }).click()
    await expect(page.getByText('Crie o primeiro container')).toBeVisible()
    await page.getByLabel('Nome').fill('Caixa 1')
    await page.getByRole('button', { name: 'Salvar' }).click()
    await expect(row(page, 'Caixa 1')).toContainText('Vazio')

    await row(page, 'Caixa 1').click()
    await expect(page.getByText('Nada guardado aqui ainda')).toBeVisible()
    await page.getByRole('button', { name: 'Adicionar objeto' }).click()
    await page.getByLabel('Nome').fill('Fita')
    await page.getByLabel('Categoria').fill('Papelaria')
    await page.getByRole('button', { name: 'Aumentar quantidade' }).click()
    await page.getByRole('button', { name: 'Adicionar', exact: true }).click()
    await expect(page.getByText('Guardado em Caixa 1')).toBeVisible()
    await expect(row(page, 'Fita')).toContainText('Papelaria')

    const [stored] = await account.get<ContainerData[]>('/container')
    expect(stored).toMatchObject({ name: 'Caixa', number: 1, objectCount: 1 })
    const places = await account.get<PlaceData[]>(place)
    expect(places).toMatchObject([{ name: 'Estoque', containerCount: 1, objectCount: 1 }])

    await page.getByRole('button', { name: 'Voltar' }).click()
    await expect(row(page, 'Caixa 1')).toContainText('Fita')
    await page.getByRole('button', { name: 'Voltar' }).click()
    await expect(page.getByText(/^1 .*, 1 objeto$/).first()).toBeVisible()
  })
}

test('changes an object', async ({ page }) => {
  const account = await newAccount()
  const { shelf, cup, drawer } = await furnish(account)
  const stored = () => account.get<Item>(`/object/${cup.id}`)
  await openApp(page, account, `/container?id=${shelf.id}`)
  await row(page, 'Xícara').click()

  await page.getByRole('button', { name: 'Aumentar quantidade' }).click({ clickCount: 3 })
  await expect(page.getByLabel('Quantidade', { exact: true })).toHaveValue('5')
  await expect.poll(async () => (await stored()).quantity).toBe(5)

  await page.getByRole('button', { name: 'Mais opções' }).click()
  await page.getByRole('button', { name: 'Editar' }).click()
  await page.getByLabel('Nome').fill('Caneca')
  await page.getByLabel('Categoria').fill('')
  await page.getByRole('button', { name: 'Salvar' }).click()
  await expect(page.getByRole('heading', { name: 'Caneca' })).toBeVisible()
  await expect(page.getByText('Sem categoria')).toBeVisible()
  expect(await stored()).toMatchObject({ name: 'Caneca', category: null, quantity: 5 })

  await expect(page.getByRole('dialog')).toBeHidden()
  await page.getByRole('button', { name: /Mover/ }).click()
  await expect(page.getByText('Está aqui')).toBeVisible()
  await row(page, 'Gaveta').click()
  await expect(page.getByText('Movido para Gaveta')).toBeVisible()
  expect((await stored()).containerId).toBe(drawer.id)
  await page.getByRole('button', { name: 'Desfazer' }).click()
  await expect.poll(async () => (await stored()).containerId).toBe(shelf.id)
})

test('saves the last quantity when leaving right after changing it', async ({ page }) => {
  const account = await newAccount()
  const { shelf, cup } = await furnish(account)
  await openApp(page, account, `/container?id=${shelf.id}`)
  await row(page, 'Xícara').click()
  await page.getByRole('button', { name: 'Aumentar quantidade' }).click()
  await page.getByRole('button', { name: 'Voltar' }).click()
  await expect(row(page, 'Xícara')).toContainText('3')
  await expect.poll(async () => (await account.get<Item>(`/object/${cup.id}`)).quantity).toBe(3)
})

test('deletes an object only after the time to undo', async ({ page }) => {
  const account = await newAccount()
  const { shelf } = await furnish(account)
  const count = async () => (await account.get<Item[]>(`/object/container/${shelf.id}`)).length
  const remove = async () => {
    await row(page, 'Xícara').click()
    await page.getByRole('button', { name: 'Mais opções' }).click()
    await page.getByRole('button', { name: 'Excluir' }).click()
    await expect(page.getByText('Objeto excluído')).toBeVisible()
    await expect(page.getByText('Cozinha, 1 objeto')).toBeVisible()
    await expect(row(page, 'Xícara')).toHaveCount(0)
  }
  await openApp(page, account, `/container?id=${shelf.id}`)

  await remove()
  await page.getByRole('button', { name: 'Desfazer' }).click()
  await expect(row(page, 'Xícara')).toBeVisible()
  await expect(page.getByText('Cozinha, 2 objetos')).toBeVisible()

  await remove()
  expect(await count()).toBe(2)
  await expect.poll(count, { timeout: 9_000 }).toBe(1)
  await expect(page.getByText('Cozinha, 1 objeto')).toBeVisible()
})

test('renames and deletes rooms and containers', async ({ page }) => {
  const account = await newAccount()
  await furnish(account)
  await openApp(page, account)
  await page.getByRole('button', { name: /^Cozinha/ }).click()
  await row(page, 'Armário 1').click()

  await page.getByRole('button', { name: 'Mais opções' }).click()
  await page.getByRole('button', { name: 'Renomear' }).click()
  await expect(page.getByRole('textbox', { name: 'Nome' })).toHaveValue('Armário 1')
  await page.getByRole('textbox', { name: 'Nome' }).fill('Armário 2')
  await page.getByRole('button', { name: 'Salvar' }).click()
  await expect(page.getByRole('heading', { name: 'Armário 2' })).toBeVisible()
  await expect(page.getByRole('dialog')).toBeHidden()
  await page.getByRole('button', { name: 'Voltar' }).click()

  await page.getByRole('button', { name: 'Mais opções' }).click()
  await page.getByRole('button', { name: 'Excluir' }).click()
  await expect(page.getByText('Isso também apaga 1 container e 2 objetos.')).toBeVisible()
  await page.getByRole('button', { name: 'Excluir', exact: true }).click()
  await expect(page.getByText('1 cômodo, 0 objetos')).toBeVisible()
  await expect(page.getByRole('button', { name: /^Cozinha/ })).toHaveCount(0)
  await expect
    .poll(async () => (await account.get<PlaceData[]>('/room')).length, { timeout: 9_000 })
    .toBe(1)
})

test('searches without accents and comes back to the results', async ({ page }) => {
  const account = await newAccount()
  await furnish(account)
  await openApp(page, account)
  await page.getByRole('button', { name: 'Buscar' }).click()

  await page.getByRole('searchbox').fill('xicara')
  await expect(row(page, 'Xícara')).toContainText('Cozinha, Armário 1')
  await row(page, 'Xícara').click()
  await expect(page.getByRole('heading', { name: 'Xícara' })).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('searchbox')).toHaveValue('xicara')
  await expect(row(page, 'Xícara')).toBeVisible()

  await page.getByRole('searchbox').fill('quarto')
  await expect(row(page, 'Gaveta')).toBeVisible()
  await expect(row(page, 'Casa')).toBeVisible()
  await page.getByRole('searchbox').fill('nada disso')
  await expect(page.getByText('Nada encontrado')).toBeVisible()
})

test('sends a photo and shows it', async ({ page }) => {
  const account = await newAccount()
  const { cup } = await furnish(account)
  const photo = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
    'base64',
  )
  let sent = ''
  await page.route('**/photo.png', (route) => route.fulfill({ body: photo }))
  await page.route('**/object/*/image', async (route) => {
    sent = route.request().headers()['content-type'] ?? ''
    const item = await account.get<Item>(`/object/${cup.id}`)
    await route.fulfill({ json: { ...item, image: 'http://localhost:3100/photo.png' } })
  })

  await openApp(page, account, `/object?id=${cup.id}`)
  await expect(page.getByRole('button', { name: 'Adicionar foto' })).toBeVisible()
  await page
    .locator('[data-photo-input]')
    .setInputFiles({ name: 'foto.png', mimeType: 'image/png', buffer: photo })
  await expect(page.getByRole('img', { name: 'Foto do objeto' })).toBeVisible()
  await expect.poll(() => sent).toContain('multipart/form-data')
})

test('comes back to the same point of the list', async ({ page }) => {
  const account = await newAccount()
  for (let number = 1; number <= 12; number += 1)
    await account.post('/room', { name: `Cômodo ${number}` })
  await openApp(page, account)

  await page.getByRole('button', { name: /^Cômodo 10/ }).scrollIntoViewIfNeeded()
  const before = await page.evaluate(() => window.scrollY)
  expect(before).toBeGreaterThan(300)
  await page.getByRole('button', { name: /^Cômodo 10/ }).click()
  await expect(page.getByRole('heading', { name: 'Cômodo 10' })).toBeVisible()
  expect(await page.evaluate(() => window.scrollY)).toBe(0)
  await page.getByRole('button', { name: 'Voltar' }).click()
  await expect(page.getByRole('heading', { name: 'Casa' })).toBeAttached()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(before)
})
