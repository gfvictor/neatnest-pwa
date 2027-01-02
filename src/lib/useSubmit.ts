import { useState } from 'react'

export function useSubmit(onDone: () => void) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (work: () => Promise<void>) => {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await work()
      onDone()
    } catch {
      setError('Não deu para salvar. Confira a conexão e tente de novo.')
    } finally {
      setBusy(false)
    }
  }

  return { busy, error, setError, submit }
}
