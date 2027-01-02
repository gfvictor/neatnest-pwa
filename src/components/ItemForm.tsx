'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import { firstIssue, itemSchema, type ItemForm as Values } from '@neatnest/lib/schemas'
import { useSubmit } from '@neatnest/lib/useSubmit'
import { Field } from './Field'
import { FormError } from './FormError'
import { Stepper } from './Stepper'
import { SubmitButton } from './SubmitButton'

export function ItemForm({
  initial = { name: '', category: '', quantity: 1 },
  submitLabel,
  onSave,
  onDone,
  children,
}: {
  initial?: Values
  submitLabel: string
  onSave: (values: Values) => Promise<void>
  onDone: () => void
  children?: ReactNode
}) {
  const [values, setValues] = useState(initial)
  const { busy, error, setError, submit } = useSubmit(onDone)
  const change = (patch: Partial<Values>) => setValues((current) => ({ ...current, ...patch }))

  const save = (event: FormEvent) => {
    event.preventDefault()
    const result = itemSchema.safeParse(values)
    if (!result.success) return setError(firstIssue(result.error))
    void submit(() => onSave({ ...result.data, quantity: Math.max(1, result.data.quantity) }))
  }

  return (
    <form onSubmit={save} className="flex flex-col gap-4">
      <Field
        label="Nome"
        value={values.name}
        placeholder="Ex.: Fita adesiva"
        enterKeyHint="done"
        onChange={(event) => change({ name: event.target.value })}
      />
      <Field
        label="Categoria (opcional)"
        value={values.category}
        placeholder="Ex.: Papelaria"
        enterKeyHint="done"
        onChange={(event) => change({ category: event.target.value })}
      />
      <div className="flex items-center justify-between">
        <span className="text-muted text-[15px] font-semibold">Quantidade</span>
        <Stepper value={values.quantity} onChange={(quantity) => change({ quantity })} />
      </div>
      {children}
      <FormError text={error} />
      <SubmitButton label={submitLabel} busy={busy} />
    </form>
  )
}
