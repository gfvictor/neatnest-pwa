'use client'

import { useState, type FormEvent } from 'react'
import { firstIssue, nameSchema } from '@neatnest/lib/schemas'
import { useSubmit } from '@neatnest/lib/useSubmit'
import { Field } from './Field'
import { FormError } from './FormError'
import { SubmitButton } from './SubmitButton'

export function NameForm({
  initial = '',
  placeholder,
  onSave,
  onDone,
}: {
  initial?: string
  placeholder?: string
  onSave: (name: string) => Promise<void>
  onDone: () => void
}) {
  const [name, setName] = useState(initial)
  const { busy, error, setError, submit } = useSubmit(onDone)

  const save = (event: FormEvent) => {
    event.preventDefault()
    const result = nameSchema.safeParse(name)
    if (!result.success) return setError(firstIssue(result.error))
    void submit(() => onSave(result.data))
  }

  return (
    <form onSubmit={save} className="flex flex-col gap-4">
      <Field
        label="Nome"
        value={name}
        placeholder={placeholder}
        enterKeyHint="done"
        onChange={(event) => setName(event.target.value)}
      />
      <FormError text={error} />
      <SubmitButton label="Salvar" busy={busy} />
    </form>
  )
}
