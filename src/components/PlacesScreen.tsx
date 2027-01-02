'use client'

import { useEffect, useState } from 'react'
import { createPlace } from '@neatnest/actions/inventory'
import { enterSpace } from '@neatnest/lib/currentSpace'
import { usePlaces } from '@neatnest/lib/inventory'
import { useNavigation } from '@neatnest/lib/navigation'
import { SPACES, type Space } from '@neatnest/lib/spaces'
import { plural } from '@neatnest/lib/text'
import { LoadError, LoadingRows } from './ListState'
import { LogoMark } from './Logo'
import { NameForm } from './NameForm'
import { NewRow } from './NewRow'
import { PlaceCard } from './PlaceCard'
import { Screen } from './Screen'
import { Sheet } from './Sheet'

export function PlacesScreen({ space }: { space: Space }) {
  const { label, one, many, placePath } = SPACES[space]
  const { open } = useNavigation()
  const { places, failed, retry } = usePlaces(space)
  const [adding, setAdding] = useState(false)
  const total = places?.reduce((sum, place) => sum + place.objectCount, 0) ?? 0

  useEffect(() => enterSpace(space), [space])

  return (
    <Screen className="px-5 pt-(--top)">
      <div className="flex items-center justify-between">
        <h1 className="text-[44px] leading-none font-semibold">{label}</h1>
        <LogoMark className="size-[68px]" />
      </div>
      <p className="text-muted mt-1 mb-5 min-h-6 font-medium">
        {places && `${plural(places.length, one, many)}, ${plural(total, 'objeto', 'objetos')}`}
      </p>
      {failed && <LoadError onRetry={retry} />}
      {!places && !failed && <LoadingRows height="h-28" />}
      {places && (
        <div className="flex flex-col gap-3.5">
          {places.map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              onClick={() => open(`${placePath}?id=${place.id}`)}
            />
          ))}
          <NewRow label={`Novo ${one}`} onClick={() => setAdding(true)} />
        </div>
      )}
      {adding && (
        <Sheet title={`Novo ${one}`} onClose={() => setAdding(false)}>
          {(close) => (
            <NameForm
              placeholder={space === 'home' ? 'Ex.: Cozinha' : 'Ex.: Escritório'}
              onSave={(name) => createPlace(space, name)}
              onDone={close}
            />
          )}
        </Sheet>
      )}
    </Screen>
  )
}
