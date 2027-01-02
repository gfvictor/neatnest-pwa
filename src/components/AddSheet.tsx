'use client'

import { useState } from 'react'
import { createContainer, createItem } from '@neatnest/actions/inventory'
import { notify } from '@neatnest/lib/feedback'
import { useAllPlaces } from '@neatnest/lib/inventory'
import { SPACES } from '@neatnest/lib/spaces'
import { useContainerChoices } from '@neatnest/lib/useContainerChoices'
import { ItemForm } from './ItemForm'
import { NameForm } from './NameForm'
import { Sheet } from './Sheet'

const LAST_KEY = 'last-container'

export function AddSheet({
  containerId,
  placeId,
  onClose,
}: {
  containerId?: string
  placeId?: string
  onClose: () => void
}) {
  const places = useAllPlaces()
  const choices = useContainerChoices(placeId)
  const [picked, setPicked] = useState<string | null>(containerId ?? null)
  const [last] = useState(() => localStorage.getItem(LAST_KEY))

  const place = places.find(({ id }) => id === placeId)
  const here = choices.filter((choice) => choice.place.id === placeId)
  const chosen =
    choices.find(({ container }) => container.id === picked) ??
    here[0] ??
    choices.find(({ container }) => container.id === last) ??
    choices[0]

  if (place && !here.length)
    return (
      <Sheet title="Novo container" onClose={onClose}>
        {(close) => (
          <>
            <p className="mb-4 font-medium">
              {place.name} ainda não tem onde guardar objetos. Crie o primeiro container.
            </p>
            <NameForm
              placeholder="Ex.: Armário 1"
              onSave={(name) => createContainer(place.space, place.id, name)}
              onDone={close}
            />
          </>
        )}
      </Sheet>
    )

  return (
    <Sheet title="Novo objeto" onClose={onClose}>
      {(close) =>
        chosen ? (
          <ItemForm
            submitLabel="Adicionar"
            onSave={async (values) => {
              await createItem(chosen.container.id, values)
              localStorage.setItem(LAST_KEY, chosen.container.id)
              notify(`Guardado em ${chosen.container.label}`)
            }}
            onDone={close}
          >
            <div role="group" aria-label="Guardar em" className="flex flex-col gap-2">
              <span className="text-muted text-[15px] font-semibold">Guardar em</span>
              <div className="-m-1 flex max-h-[168px] flex-wrap gap-2 overflow-y-auto p-1">
                {choices.map(({ container, place: { hue } }) => (
                  <button
                    key={container.id}
                    type="button"
                    data-hue={hue}
                    aria-pressed={container === chosen.container}
                    onClick={() => setPicked(container.id)}
                    className="bg-soft aria-pressed:bg-hue aria-pressed:text-hue-ink min-h-11 max-w-full truncate rounded-full px-3.5 text-base font-semibold"
                  >
                    {container.label}
                  </button>
                ))}
              </div>
              <span className="text-muted text-[15px] font-medium">
                Fica em {chosen.place.name}
              </span>
            </div>
          </ItemForm>
        ) : (
          <p className="font-medium">
            Para guardar um objeto, crie antes um {SPACES.home.one} e um container dentro dele.
          </p>
        )
      }
    </Sheet>
  )
}
