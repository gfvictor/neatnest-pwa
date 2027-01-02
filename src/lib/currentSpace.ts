import type { Space } from './spaces'
import { createStore } from './store'

const STORAGE_KEY = 'space'

export const currentSpace = createStore<Space>('home')

export function restoreSpace() {
  currentSpace.set(localStorage.getItem(STORAGE_KEY) === 'work' ? 'work' : 'home')
}

export function enterSpace(space: Space) {
  if (currentSpace.get() === space) return
  localStorage.setItem(STORAGE_KEY, space)
  currentSpace.set(space)
}
