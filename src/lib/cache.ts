import { mutate } from 'swr'

const STORAGE_KEY = 'neatnest-cache'
const isSaved = (key: string) => key.startsWith('/') && !key.startsWith('/search')

export function restoreCache() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Record<string, unknown>
    for (const [key, data] of Object.entries(saved)) void mutate(key, data, { revalidate: false })
  } catch {
    localStorage.removeItem(STORAGE_KEY)
  }
}

export function saveCache(keys: Iterable<string>, read: (key: string) => unknown) {
  const entries = [...keys]
    .filter(isSaved)
    .map((key) => [key, read(key)])
    .filter(([, data]) => data !== undefined)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(entries)))
  } catch {
    localStorage.removeItem(STORAGE_KEY)
  }
}

export const refreshLists = () => mutate((key) => typeof key === 'string')

export async function clearCache() {
  localStorage.removeItem(STORAGE_KEY)
  await mutate(() => true, undefined, { revalidate: false })
}
