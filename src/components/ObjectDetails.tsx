'use client'

import { useRef, useState } from 'react'
import { updateItem, uploadPhoto } from '@neatnest/actions/inventory'
import { notify, removeWithUndo } from '@neatnest/lib/feedback'
import { useAllPlaces, useContainers, type Container } from '@neatnest/lib/inventory'
import { useNavigation } from '@neatnest/lib/navigation'
import type { Item } from '@neatnest/lib/types'
import { useQuantity } from '@neatnest/lib/useQuantity'
import { ContainerList } from './ContainerList'
import { Icon } from './Icon'
import { ItemForm } from './ItemForm'
import { MenuRow } from './MenuRow'
import { ObjectPhoto } from './ObjectPhoto'
import { Sheet } from './Sheet'
import { Stepper } from './Stepper'

type Step = 'menu' | 'edit' | 'move'

const TITLES = { edit: 'Editar objeto', move: 'Mover para' }
const FAILED = 'Não deu para salvar. Confira a conexão e tente de novo.'

export function ObjectDetails({ item }: { item: Item }) {
  const { back } = useNavigation()
  const places = useAllPlaces()
  const { containers } = useContainers()
  const [quantity, setQuantity] = useQuantity(item)
  const [step, setStep] = useState<Step | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const input = useRef<HTMLInputElement>(null)

  const container = containers?.find(({ id }) => id === item.containerId)
  const place = places.find(({ id }) => id === container?.placeId)

  const sendPhoto = async (file: File) => {
    const url = URL.createObjectURL(file)
    setPreview(url)
    try {
      await uploadPhoto(item, file)
    } catch {
      notify('Não deu para enviar a foto. Tente de novo.')
    } finally {
      setPreview(null)
      URL.revokeObjectURL(url)
    }
  }

  const move = async (target: Container) => {
    try {
      const moved = await updateItem(item, { containerId: target.id })
      notify(`Movido para ${target.label}`, () => {
        notify('Movimento desfeito')
        updateItem(moved, { containerId: item.containerId }).catch(() => notify(FAILED))
      })
    } catch {
      notify(FAILED)
    }
  }

  const remove = () => {
    removeWithUndo(
      {
        kind: 'object',
        id: item.id,
        path: `/object/${item.id}`,
        name: item.name,
        containerId: item.containerId,
        placeId: container?.placeId ?? '',
      },
      'Objeto excluído',
    )
    back(`/container?id=${item.containerId}`)
  }

  return (
    <>
      <ObjectPhoto
        hue={place?.hue ?? 'yellow'}
        scene={place?.scene ?? 'shelf'}
        photo={preview ?? item.image}
        sending={!!preview}
        onBack={() => back(`/container?id=${item.containerId}`)}
        onMenu={() => setStep('menu')}
        onPick={() => input.current?.click()}
      />
      <input
        ref={input}
        type="file"
        accept="image/*"
        hidden
        data-photo-input
        onChange={(event) => {
          const file = event.target.files?.[0]
          event.target.value = ''
          if (file) void sendPhoto(file)
        }}
      />
      <div className="flex flex-col gap-5 px-5 py-6">
        <div>
          <h1 className="text-[33px] leading-[1.08] font-semibold break-words">{item.name}</h1>
          <p className="text-muted mt-1 font-medium">{item.category || 'Sem categoria'}</p>
        </div>
        <div className="flex flex-col gap-2.5">
          <div className="bg-card flex h-16 items-center justify-between rounded-[20px] px-4">
            <span className="text-lg font-semibold">Quantidade</span>
            <Stepper value={quantity} onChange={setQuantity} />
          </div>
          <button
            type="button"
            onClick={() => setStep('move')}
            className="bg-card flex h-16 w-full items-center gap-3.5 rounded-[20px] px-4 text-left"
          >
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-muted truncate text-[15px] font-medium">{place?.name}</span>
              <span className="truncate text-lg leading-tight font-semibold">
                {container?.label}
              </span>
            </span>
            <span className="flex items-center gap-2 font-semibold">
              <Icon name="move" size={20} />
              Mover
            </span>
          </button>
        </div>
      </div>
      {step && (
        <Sheet title={step === 'menu' ? item.name : TITLES[step]} onClose={() => setStep(null)}>
          {(close) => (
            <>
              {step === 'menu' && (
                <>
                  <MenuRow icon="edit" label="Editar" onClick={() => setStep('edit')} />
                  <MenuRow
                    icon="move"
                    label="Mover para outro container"
                    onClick={() => setStep('move')}
                  />
                  <MenuRow
                    icon="camera"
                    label={item.image ? 'Trocar foto' : 'Adicionar foto'}
                    onClick={() => {
                      input.current?.click()
                      close()
                    }}
                  />
                  {item.image && (
                    <MenuRow
                      icon="minus"
                      label="Remover foto"
                      onClick={() => {
                        updateItem(item, { image: null }).catch(() => notify(FAILED))
                        close()
                      }}
                    />
                  )}
                  <MenuRow icon="trash" label="Excluir" danger onClick={remove} />
                </>
              )}
              {step === 'edit' && (
                <ItemForm
                  initial={{ name: item.name, category: item.category ?? '', quantity }}
                  submitLabel="Salvar"
                  onSave={async (values) => {
                    await updateItem(item, { ...values, category: values.category || null })
                    notify('Alterações salvas')
                  }}
                  onDone={close}
                />
              )}
              {step === 'move' && (
                <ContainerList
                  currentId={item.containerId}
                  onPick={(target) => {
                    if (target.id !== item.containerId) void move(target)
                    close()
                  }}
                />
              )}
            </>
          )}
        </Sheet>
      )}
    </>
  )
}
