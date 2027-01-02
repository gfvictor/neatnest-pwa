import { useSyncExternalStore } from 'react'
import type { AuthTokens } from './types'

const ACCESS = 'token'
const REFRESH = 'refresh_token'

const listeners = new Set<() => void>()
const announce = () => listeners.forEach((listener) => listener())

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export const getAccessToken = () => localStorage.getItem(ACCESS)
export const getRefreshToken = () => localStorage.getItem(REFRESH)

export function saveTokens({ accessToken, refreshToken }: AuthTokens) {
  localStorage.setItem(ACCESS, accessToken)
  localStorage.setItem(REFRESH, refreshToken)
  announce()
}

export function clearTokens() {
  localStorage.removeItem(ACCESS)
  localStorage.removeItem(REFRESH)
  announce()
}

export function useSignedIn(): boolean | undefined {
  return useSyncExternalStore(
    subscribe,
    () => getRefreshToken() !== null,
    () => undefined,
  )
}
