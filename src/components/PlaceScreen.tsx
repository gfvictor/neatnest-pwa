'use client'

import { useEffect, useState } from 'react'
import { createContainer, renamePlace } from '@neatnest/actions/inventory'
import { enterSpace } from '@neatnest/lib/currentSpace'
import { removeWithUndo } from '@neatnest/lib/feedback'
import { useContainers, usePlaces } from '@neatnest/lib/inventory'
import { useNavigation } from '@neatnest/lib/navigation'
import { SPACES, type Space } from '@neatnest/lib/spaces'
import { plural } from '@neatnest/lib/text'
import { useQueryId } from '@neatnest/lib/useQueryId'
import { ListRow } from './ListRow'
import { LoadError, LoadingRows } from './ListState'
import { ManageSheet } from './ManageSheet'
import { Missing } from './Missing'
import { NameForm } from './NameForm'
import { NewRow } from './NewRow'
import { PlaceHeader } from './PlaceHeader'
import { Screen } from './Screen'
import { Sheet } from './Sheet'

export function PlaceScreen({ space }: { space: Space }) {
  const id = useQueryId()
  const { path, placePath, one } = SPACES[space]
  const { open, back } = useNavigation()
  const { places, failed: placesFailed, retry: retryPlaces } = usePlaces(space)
  const { containers, failed: containersFailed, retry: retryContainers } = useContainers()
  const [sheet, setSheet] = useState<'manage' | 'new' | null>(null)

  useEffect(() => enterSpace(space), [space])

  const place = places?.find((current) => current.id === id)
  const failed = placesFailed || containersFailed
  const closeSheet = () => setSheet(null)

  if (places && !place) return <Missing text={`Este ${one} não existe mais.`} />

  const containerText = plural(place?.containerCount ?? 0, 'container', 'containers')
  const objectText = plural(place?.objectCount ?? 0, 'objeto', 'objetos')

  return (
    <Screen>
      {place && (
        <PlaceHeader
          hue={place.hue}
          scene={place.scene}
          title={place.name}
          subtitle={`${containerText}, ${objectText}`}
          onBack={() => back(path)}
          onMenu={() => setSheet('manage')}
        />
      )}
      <div className={`flex flex-col gap-2.5 p-5 ${place ? '' : 'pt-(--top)'}`}>
        {failed && (
          <LoadError
            onRetry={() => {
              retryPlaces()
              retryContainers()
            }}
          />
        )}
        {!failed && (!place || !containers) && <LoadingRows height="h-16" />}
        {place && containers && (
          <>
            {containers
              .filter(({ placeId }) => placeId === id)
              .map((container) => (
                <ListRow
                  key={container.id}
                  title={container.label}
                  subtitle={container.preview.join(', ') || 'Vazio'}
                  badge={container.objectCount}
                  hue={place.hue}
                  onClick={() => open(`/container?id=${container.id}`)}
                />
              ))}
            <NewRow label="Novo container" onClick={() => setSheet('new')} />
          </>
        )}
      </div>
      {place && sheet === 'manage' && (
        <ManageSheet
          name={place.name}
          warning={`Isso também apaga ${containerText} e ${objectText}.`}
          onRename={(name) => renamePlace(space, id, name)}
          onDelete={() => {
            removeWithUndo(
              { kind: 'place', id, path: `${placePath}/${id}` },
              `${place.name} excluído`,
            )
            back(path)
          }}
          onClose={closeSheet}
        />
      )}
      {sheet === 'new' && (
        <Sheet title="Novo container" onClose={closeSheet}>
          {(close) => (
            <NameForm
              placeholder="Ex.: Armário 1"
              onSave={(name) => createContainer(space, id, name)}
              onDone={close}
            />
          )}
        </Sheet>
      )}
    </Screen>
  )
}
