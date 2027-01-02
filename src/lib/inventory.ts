import { useMemo } from 'react'
import useSWR from 'swr'
import { removals } from './feedback'
import { hueAt, sceneFor, type Hue, type SceneName } from './looks'
import {
  isRemoved,
  placeIdOf,
  withoutRemovedContainers,
  withoutRemovedItems,
  withoutRemovedPlaces,
} from './removals'
import { SPACES, type Space } from './spaces'
import { useStore } from './store'
import { containerLabel } from './text'
import type { ContainerData, Item, PlaceData, SearchResults } from './types'

export interface Place extends PlaceData {
  space: Space
  hue: Hue
  scene: SceneName
}

export interface Container extends ContainerData {
  label: string
  placeId: string
}

const oldestFirst = (a: { createdAt: string }, b: { createdAt: string }) =>
  a.createdAt.localeCompare(b.createdAt)

export function usePlaces(space: Space) {
  const hidden = useStore(removals)
  const { data, error, mutate } = useSWR<PlaceData[]>(SPACES[space].placePath)

  const places = useMemo(
    () =>
      data &&
      withoutRemovedPlaces<Place>(
        [...data].sort(oldestFirst).map((place, index) => ({
          ...place,
          space,
          hue: hueAt(index),
          scene: sceneFor(place.name),
        })),
        hidden,
      ),
    [data, hidden, space],
  )

  return { places, failed: !data && !!error, retry: () => void mutate() }
}

export function useContainers() {
  const hidden = useStore(removals)
  const { data, error, mutate } = useSWR<ContainerData[]>('/container')

  const containers = useMemo(
    () =>
      data &&
      withoutRemovedContainers<Container>(
        [...data].sort(oldestFirst).map((container) => ({
          ...container,
          label: containerLabel(container),
          placeId: placeIdOf(container),
        })),
        hidden,
      ),
    [data, hidden],
  )

  return { containers, failed: !data && !!error, retry: () => void mutate() }
}

export function useAllPlaces() {
  const { places: rooms } = usePlaces('home')
  const { places: sections } = usePlaces('work')
  return useMemo(() => [...(rooms ?? []), ...(sections ?? [])], [rooms, sections])
}

export function useItems(containerId: string) {
  const hidden = useStore(removals)
  const { data, error, mutate } = useSWR<Item[]>(
    containerId ? `/object/container/${containerId}` : null,
  )
  const items = useMemo(() => data && withoutRemovedItems(data, hidden), [data, hidden])
  return { items, failed: !data && !!error, retry: () => void mutate() }
}

export function useItem(id: string) {
  const { data: item, error, mutate } = useSWR<Item>(id ? `/object/${id}` : null)
  return { item, failed: !item && !!error, retry: () => void mutate() }
}

export function useSearch(term: string) {
  const hidden = useStore(removals)
  const { data, error, isLoading } = useSWR<SearchResults>(
    term ? `/search?q=${encodeURIComponent(term)}` : null,
    { keepPreviousData: true },
  )
  const { containers } = useContainers()

  const results = useMemo(() => {
    if (!data || !term) return undefined
    const placeOfContainer = new Map(containers?.map(({ id, placeId }) => [id, placeId]))
    return {
      objects: data.objects.filter(
        ({ id, containerId }) =>
          !isRemoved(hidden, {
            object: id,
            container: containerId,
            place: placeOfContainer.get(containerId),
          }),
      ),
      containers: data.containers.filter(
        (found) => !isRemoved(hidden, { container: found.id, place: placeIdOf(found) }),
      ),
      places: [...data.rooms, ...data.sections].filter(
        ({ id }) => !isRemoved(hidden, { place: id }),
      ),
    }
  }, [data, term, containers, hidden])

  return { results, failed: !data && !!error, isLoading }
}
