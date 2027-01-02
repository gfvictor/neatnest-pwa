import type { ContainerData, Item, PlaceData } from './types'

export type Removal =
  | { kind: 'place'; id: string; path: string }
  | { kind: 'container'; id: string; path: string; placeId: string; objectCount: number }
  | {
      kind: 'object'
      id: string
      path: string
      name: string
      containerId: string
      placeId: string
    }

export const placeIdOf = ({ roomId, sectionId }: Pick<ContainerData, 'roomId' | 'sectionId'>) =>
  roomId ?? sectionId ?? ''

export function isRemoved(
  removals: Removal[],
  ids: { object?: string; container?: string; place?: string },
) {
  return removals.some(({ kind, id }) => ids[kind] === id)
}

export function withoutRemovedPlaces<T extends PlaceData>(places: T[], removals: Removal[]): T[] {
  return places
    .filter(({ id }) => !isRemoved(removals, { place: id }))
    .map((place) =>
      removals.reduce((current, removal) => {
        if (removal.kind === 'place' || removal.placeId !== place.id) return current
        return removal.kind === 'container'
          ? {
              ...current,
              containerCount: current.containerCount - 1,
              objectCount: current.objectCount - removal.objectCount,
            }
          : { ...current, objectCount: current.objectCount - 1 }
      }, place),
    )
}

export function withoutRemovedContainers<T extends ContainerData>(
  containers: T[],
  removals: Removal[],
): T[] {
  return containers
    .filter((item) => !isRemoved(removals, { container: item.id, place: placeIdOf(item) }))
    .map((container) =>
      removals.reduce((current, removal) => {
        if (removal.kind !== 'object' || removal.containerId !== container.id) return current
        const position = current.preview.indexOf(removal.name)
        return {
          ...current,
          objectCount: current.objectCount - 1,
          preview: current.preview.filter((_, index) => index !== position),
        }
      }, container),
    )
}

export const withoutRemovedItems = (items: Item[], removals: Removal[]) =>
  items.filter(({ id }) => !isRemoved(removals, { object: id }))
