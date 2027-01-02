'use client'

import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { SWRConfig, useSWRConfig } from 'swr'
import { Splash } from '@neatnest/components/Splash'
import { ApiError, request } from '@neatnest/lib/api'
import { restoreCache, saveCache } from '@neatnest/lib/cache'
import { currentSpace, restoreSpace } from '@neatnest/lib/currentSpace'
import { flushRemovals } from '@neatnest/lib/feedback'
import { ROUTES, watchHistory } from '@neatnest/lib/navigation'
import { useSignedIn } from '@neatnest/lib/session'
import { SPACES } from '@neatnest/lib/spaces'
import { restoreTheme } from '@neatnest/lib/theme'

const AUTH_ROUTES = ['/login', '/register']

if (typeof window !== 'undefined') {
  restoreCache()
  restoreTheme()
  restoreSpace()
}

function redirectFor(pathname: string, signedIn: boolean | undefined) {
  if (signedIn === undefined) return null
  const isAuth = AUTH_ROUTES.includes(pathname)
  if (!signedIn) return isAuth ? null : '/login'
  if (isAuth) return '/dashboard'
  return pathname === '/' ? SPACES[currentSpace.get()].path : null
}

function Gate({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const signedIn = useSignedIn()
  const { cache } = useSWRConfig()
  const redirect = redirectFor(pathname, signedIn)

  useEffect(() => {
    if (redirect) router.replace(redirect)
  }, [redirect, router])

  useEffect(() => {
    if (signedIn) ROUTES.forEach((route) => router.prefetch(route))
  }, [signedIn, router])

  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState !== 'hidden') return
      void flushRemovals(true)
      if (signedIn) saveCache(cache.keys(), (key) => cache.get(key)?.data)
    }
    document.addEventListener('visibilitychange', onHide)
    return () => document.removeEventListener('visibilitychange', onHide)
  }, [signedIn, cache])

  const waiting = signedIn === undefined || redirect === '/login' || pathname === '/'
  return waiting ? <Splash /> : children
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  useEffect(watchHistory, [])

  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator)
      void navigator.serviceWorker.register(`/sw.js?build=${process.env.NEXT_PUBLIC_BUILD}`)
  }, [])

  return (
    <SWRConfig
      value={{
        fetcher: (path: string) => request('GET', path),
        shouldRetryOnError: (error) =>
          error instanceof ApiError && (error.status === 0 || error.status >= 500),
      }}
    >
      <Gate>{children}</Gate>
    </SWRConfig>
  )
}
