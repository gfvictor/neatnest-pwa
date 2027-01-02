import { ApiError, request } from './api'
import { refreshLists } from './cache'
import type { Removal } from './removals'
import { createStore } from './store'

const DURATION = 5_000

interface Notice {
  text: string
  undo?: () => void
}

export const notice = createStore<Notice | null>(null)
export const removals = createStore<Removal[]>([])

let timer: ReturnType<typeof setTimeout> | undefined
let commitPending: ((keepalive?: boolean) => Promise<void>) | null = null

export function notify(text: string, undo?: () => void) {
  clearTimeout(timer)
  notice.set({ text, undo })
  timer = setTimeout(() => notice.set(null), DURATION)
}

export function dismissNotice() {
  clearTimeout(timer)
  notice.set(null)
}

const forget = (removal: Removal) =>
  removals.set(removals.get().filter((current) => current !== removal))

async function destroy(removal: Removal, keepalive?: boolean) {
  try {
    await request('DELETE', removal.path, { keepalive })
  } catch (error) {
    if (!(error instanceof ApiError && error.status === 404))
      notify('Não deu para excluir. Confira a conexão e tente de novo.')
  }
  await refreshLists()
  forget(removal)
}

export async function flushRemovals(keepalive?: boolean) {
  await commitPending?.(keepalive)
}

export function removeWithUndo(removal: Removal, text: string) {
  void flushRemovals()
  removals.set([...removals.get(), removal])

  const commit = (keepalive?: boolean) => {
    clearTimeout(wait)
    commitPending = null
    if (notice.get()?.undo === undo) dismissNotice()
    return destroy(removal, keepalive)
  }
  const undo = () => {
    clearTimeout(wait)
    commitPending = null
    forget(removal)
    dismissNotice()
  }
  const wait = setTimeout(() => void commit(), DURATION)

  commitPending = commit
  notify(text, undo)
}
