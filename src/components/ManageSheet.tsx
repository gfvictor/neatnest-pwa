'use client'

import { useState } from 'react'
import { MenuRow } from './MenuRow'
import { NameForm } from './NameForm'
import { Sheet } from './Sheet'

export function ManageSheet({
  name,
  warning,
  onRename,
  onDelete,
  onClose,
}: {
  name: string
  warning: string
  onRename: (name: string) => Promise<void>
  onDelete: () => void
  onClose: () => void
}) {
  const [step, setStep] = useState<'menu' | 'rename' | 'confirm'>('menu')
  const title = { menu: name, rename: 'Renomear', confirm: `Excluir ${name}?` }[step]

  return (
    <Sheet title={title} onClose={onClose}>
      {(close) => (
        <>
          {step === 'menu' && (
            <>
              <MenuRow icon="edit" label="Renomear" onClick={() => setStep('rename')} />
              <MenuRow icon="trash" label="Excluir" danger onClick={() => setStep('confirm')} />
            </>
          )}
          {step === 'rename' && <NameForm initial={name} onSave={onRename} onDone={close} />}
          {step === 'confirm' && (
            <>
              <p className="mb-5 font-medium">{warning}</p>
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={onDelete}
                  className="bg-danger-fill min-h-14 rounded-[20px] text-[19px] font-semibold text-white"
                >
                  Excluir
                </button>
                <button
                  type="button"
                  onClick={close}
                  className="bg-soft min-h-[52px] rounded-[20px] text-lg font-semibold"
                >
                  Cancelar
                </button>
              </div>
            </>
          )}
        </>
      )}
    </Sheet>
  )
}
