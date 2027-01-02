import { useMemo } from 'react'
import { useRouter } from 'next/navigation'

export const ROUTES = [
  '/dashboard',
  '/household',
  '/workplace',
  '/room',
  '/section',
  '/container',
  '/object',
  '/search',
  '/profile',
]

type Direction = -1 | 0 | 1

let depth = 0
let direction: Direction = 0
let leaving = false

export function takeDirection(): Direction {
  const current = direction
  direction = 0
  return current
}

export function watchHistory() {
  const hasOwnGesture = CSS.supports('-webkit-touch-callout', 'none')
  const onPop = () => {
    if (!leaving) {
      depth = Math.max(0, depth - 1)
      direction = hasOwnGesture ? 0 : -1
    }
    leaving = false
  }
  window.addEventListener('popstate', onPop, { capture: true })
  return () => window.removeEventListener('popstate', onPop, { capture: true })
}

export function useNavigation() {
  const router = useRouter()

  return useMemo(
    () => ({
      open: (path: string) => {
        depth += 1
        direction = 1
        router.push(path)
      },
      replace: (path: string) => {
        direction = 0
        router.replace(path)
      },
      back: (parent: string) => {
        direction = -1
        if (depth === 0) return router.replace(parent)
        depth -= 1
        leaving = true
        router.back()
      },
    }),
    [router],
  )
}
