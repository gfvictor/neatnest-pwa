import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from './session'
import type { AuthTokens } from './types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://neatnest-api.codifylab.online'
const TIMEOUT = 15_000
const UPLOAD_TIMEOUT = 90_000

type Method = 'GET' | 'POST' | 'PATCH' | 'DELETE'

interface Options {
  body?: object
  keepalive?: boolean
}

export class ApiError extends Error {
  constructor(readonly status: number) {
    super(`API responded with ${status}`)
  }
}

async function send(
  method: Method,
  path: string,
  { body, keepalive }: Options,
  token: string | null,
) {
  const isUpload = body instanceof FormData
  const headers = new Headers()
  if (token) headers.set('Authorization', `Bearer ${token}`)
  if (body && !isUpload) headers.set('Content-Type', 'application/json')

  try {
    return await fetch(API_URL + path, {
      method,
      headers,
      keepalive,
      body: isUpload ? body : body && JSON.stringify(body),
      signal: AbortSignal.timeout(isUpload ? UPLOAD_TIMEOUT : TIMEOUT),
    })
  } catch {
    throw new ApiError(0)
  }
}

async function read<T>(response: Response): Promise<T> {
  if (!response.ok) throw new ApiError(response.status)
  const text = await response.text()
  return (text ? JSON.parse(text) : null) as T
}

export async function publicRequest<T>(path: string, body: object): Promise<T> {
  return read<T>(await send('POST', path, { body }, null))
}

let refreshing: Promise<string> | null = null

async function renewSession(): Promise<string> {
  const refreshToken = getRefreshToken()
  if (!refreshToken) throw new ApiError(401)

  try {
    const tokens = await publicRequest<AuthTokens>('/auth/refresh', { refreshToken })
    if (getRefreshToken() === refreshToken) saveTokens(tokens)
    return tokens.accessToken
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) clearTokens()
    throw error
  }
}

function refreshSession() {
  refreshing ??= renewSession().finally(() => {
    refreshing = null
  })
  return refreshing
}

export async function request<T>(method: Method, path: string, options: Options = {}): Promise<T> {
  const response = await send(method, path, options, getAccessToken())
  if (response.status !== 401) return read<T>(response)

  return read<T>(await send(method, path, options, await refreshSession()))
}
