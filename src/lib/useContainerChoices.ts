import { useMemo } from 'react'
import { useAllPlaces, useContainers } from './inventory'

export function useContainerChoices(placeId?: string) {
  const places = useAllPlaces()
  const { containers } = useContainers()

  return useMemo(() => {
    const space = places.find(({ id }) => id === placeId)?.space
    const rank = (place: (typeof places)[number]) =>
      place.id === placeId ? 0 : place.space === space ? 1 : 2

    return [...places]
      .sort((a, b) => rank(a) - rank(b))
      .flatMap((place) =>
        (containers ?? [])
          .filter((container) => container.placeId === place.id)
          .map((container) => ({ container, place })),
      )
  }, [places, containers, placeId])
}
