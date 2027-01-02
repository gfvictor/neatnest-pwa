'use client'

import { useState } from 'react'
import { rememberItem, renameContainer } from '@neatnest/actions/inventory'
import { removeWithUndo } from '@neatnest/lib/feedback'
import { useAllPlaces, useContainers, useItems } from '@neatnest/lib/inventory'
import { useNavigation } from '@neatnest/lib/navigation'
import { SPACES } from '@neatnest/lib/spaces'
import { plural } from '@neatnest/lib/text'
import { useQueryId } from '@neatnest/lib/useQueryId'
import { ListRow } from './ListRow'
import { LoadError, LoadingRows } from './ListState'
import { ManageSheet } from './ManageSheet'
import { Missing } from './Missing'
import { PlaceHeader } from './PlaceHeader'
import { Screen } from './Screen'

export function ContainerScreen() {
  const id = useQueryId()
  const { open, back } = useNavigation()
  const places = useAllPlaces()
  const { containers, failed: containersFailed, retry: retryContainers } = useContainers()
  const { items, failed: itemsFailed, retry: retryItems } = useItems(id)
  const [managing, setManaging] = useState(false)

  const container = containers?.find((current) => current.id === id)
  const place = places.find((current) => current.id === container?.placeId)
  const failed = containersFailed || itemsFailed

  if (containers && !container) return <Missing text="Este container não existe mais." />

  const parent = place ? `${SPACES[place.space].placePath}?id=${place.id}` : '/'
  const count = container?.objectCount ?? 0

  return (
    <Screen>
      {container && place && (
        <PlaceHeader
          hue={place.hue}
          scene={place.scene}
          title={container.label}
          subtitle={`${place.name}, ${plural(count, 'objeto', 'objetos')}`}
          onBack={() => back(parent)}
          onMenu={() => setManaging(true)}
        />
      )}
      <div className={`flex flex-col gap-2.5 p-5 ${place ? '' : 'pt-(--top)'}`}>
        {failed && (
          <LoadError
            onRetry={() => {
              retryContainers()
              retryItems()
            }}
          />
        )}
        {!failed && (!place || !items) && <LoadingRows height="h-16" />}
        {place &&
          items?.map((item) => (
            <ListRow
              key={item.id}
              title={item.name}
              subtitle={item.category ?? undefined}
              badge={item.quantity}
              hue={place.hue}
              onClick={() => {
                void rememberItem(item)
                open(`/object?id=${item.id}`)
              }}
            />
          ))}
        {items?.length === 0 && (
          <p className="text-muted my-7 text-center font-medium">
            Nada guardado aqui ainda. Toque no + para adicionar.
          </p>
        )}
      </div>
      {managing && container && (
        <ManageSheet
          name={container.label}
          warning={
            count
              ? `Isso também apaga ${plural(count, 'objeto que está', 'objetos que estão')} aqui dentro.`
              : 'Este container está vazio.'
          }
          onRename={(label) => renameContainer(id, label)}
          onDelete={() => {
            removeWithUndo(
              {
                kind: 'container',
                id,
                path: `/container/${id}`,
                placeId: container.placeId,
                objectCount: count,
              },
              `${container.label} excluído`,
            )
            back(parent)
          }}
          onClose={() => setManaging(false)}
        />
      )}
    </Screen>
  )
}
