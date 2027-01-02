import { useEffect, type RefObject } from 'react'
import { useStore } from './store'
import { theme } from './theme'

const paint = (element: Element) =>
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', getComputedStyle(element).backgroundColor)

export function useStatusBar(ref: RefObject<HTMLElement | null>, hue?: string) {
  const current = useStore(theme)

  useEffect(() => {
    if (ref.current) paint(ref.current)
    return () => paint(document.body)
  }, [ref, hue, current])
}
