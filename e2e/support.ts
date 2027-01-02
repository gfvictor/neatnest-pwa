import { randomInt, randomUUID } from 'node:crypto'
import { expect, request as createRequest, type Page } from '@playwright/test'

const API_URL = 'http://localhost:4010'
export const PASSWORD = 'uma senha boa'

export interface Account {
  email: string
  accessToken: string
  refreshToken: string
  post: <T = { id: string }>(path: string, body: object) => Promise<T>
  get: <T>(path: string) => Promise<T>
}

export async function newAccount(name = 'Victor'): Promise<Account> {
  const email = `${randomUUID()}@test.dev`
  const address = [10, randomInt(255), randomInt(255), randomInt(1, 255)].join('.')
  const guest = await createRequest.newContext({
    baseURL: API_URL,
    extraHTTPHeaders: { 'CF-Connecting-IP': address },
  })
  const response = await guest.post('/auth/register', { data: { name, email, password: PASSWORD } })
  expect(response.ok()).toBe(true)
  const tokens = (await response.json()) as { accessToken: string; refreshToken: string }

  const api = await createRequest.newContext({
    baseURL: API_URL,
    extraHTTPHeaders: { Authorization: `Bearer ${tokens.accessToken}` },
  })
  return {
    email,
    ...tokens,
    post: async (path, body) => (await api.post(path, { data: body })).json(),
    get: async (path) => (await api.get(path)).json(),
  }
}

export async function furnish(account: Account) {
  const kitchen = await account.post('/room', { name: 'Cozinha' })
  const bedroom = await account.post('/room', { name: 'Quarto' })
  const shelf = await account.post('/container', { name: 'Armário', number: 1, roomId: kitchen.id })
  const drawer = await account.post('/container', { name: 'Gaveta', roomId: bedroom.id })
  const cup = await account.post('/object', {
    name: 'Xícara',
    quantity: 2,
    category: 'Louça',
    containerId: shelf.id,
  })
  await account.post('/object', { name: 'Panela', quantity: 1, containerId: shelf.id })
  return { kitchen, bedroom, shelf, drawer, cup }
}

export async function openApp(page: Page, account: Account, path = '/') {
  await page.goto('/manifest.json')
  await page.evaluate(
    ([accessToken, refreshToken]) => {
      localStorage.setItem('token', accessToken)
      localStorage.setItem('refresh_token', refreshToken)
    },
    [account.accessToken, account.refreshToken],
  )
  await page.goto(path)
}

export const row = (page: Page, text: string) => page.locator('[data-row]', { hasText: text })
