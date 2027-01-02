import { createStore } from './store'
import { THEME_KEY } from './themeScript'

export type Theme = 'light' | 'dark'

export const theme = createStore<Theme>('light')

export function restoreTheme() {
  theme.set(localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light')
}

export function toggleTheme() {
  const next = theme.get() === 'dark' ? 'light' : 'dark'
  localStorage.setItem(THEME_KEY, next)
  document.documentElement.dataset.theme = next
  theme.set(next)
}
