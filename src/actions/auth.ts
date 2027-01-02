import { publicRequest } from '@neatnest/lib/api'
import { clearCache } from '@neatnest/lib/cache'
import { flushRemovals } from '@neatnest/lib/feedback'
import { clearTokens, getRefreshToken, saveTokens } from '@neatnest/lib/session'
import type { AuthTokens } from '@neatnest/lib/types'

interface Credentials {
  name?: string
  email: string
  password: string
}

export async function signIn({ name, ...credentials }: Credentials) {
  const tokens = name
    ? await publicRequest<AuthTokens>('/auth/register', { name, ...credentials })
    : await publicRequest<AuthTokens>('/auth/login', credentials)
  await clearCache()
  saveTokens(tokens)
}

export async function signOut() {
  await flushRemovals()
  const refreshToken = getRefreshToken()
  clearTokens()
  await clearCache()
  if (refreshToken) await publicRequest('/auth/logout', { refreshToken }).catch(() => undefined)
}
