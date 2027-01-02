import { useCallback, useEffect, useRef, useState } from 'react'
import { updateItem } from '@neatnest/actions/inventory'
import { notify } from './feedback'
import type { Item } from './types'

const DELAY = 600

export function useQuantity(item: Item) {
  const [draft, setDraft] = useState<number | null>(null)
  const pending = useRef<{ item: Item; quantity: number } | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const save = useCallback(async () => {
    clearTimeout(timer.current)
    const change = pending.current
    if (!change) return
    pending.current = null
    try {
      await updateItem(change.item, { quantity: Math.max(1, change.quantity) })
    } catch {
      notify('Não deu para salvar a quantidade. Confira a conexão.')
    }
    if (!pending.current) setDraft(null)
  }, [])

  useEffect(() => {
    const onHide = () => void (document.visibilityState === 'hidden' && save())
    document.addEventListener('visibilitychange', onHide)
    return () => {
      document.removeEventListener('visibilitychange', onHide)
      void save()
    }
  }, [save])

  const change = (quantity: number) => {
    setDraft(quantity)
    pending.current = { item, quantity }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => void save(), DELAY)
  }

  return [draft ?? item.quantity, change] as const
}
