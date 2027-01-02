'use client'

import { useContainers, type Container } from '@neatnest/lib/inventory'
import { useContainerChoices } from '@neatnest/lib/useContainerChoices'

export function ContainerList({
  currentId,
  onPick,
}: {
  currentId: string
  onPick: (container: Container) => void
}) {
  const { containers } = useContainers()
  const choices = useContainerChoices(containers?.find(({ id }) => id === currentId)?.placeId)

  return (
    <div className="flex flex-col gap-2.5">
      {choices.map(({ container, place }) => (
        <button
          key={container.id}
          type="button"
          data-row
          onClick={() => onPick(container)}
          className="bg-soft flex h-16 w-full flex-none items-center gap-3.5 rounded-[20px] px-4 text-left"
        >
          <span
            aria-hidden="true"
            data-hue={place.hue}
            className="bg-hue-stem h-9 w-3.5 flex-none rounded-full"
          />
          <span className="min-w-0 flex-1 truncate text-lg font-semibold">{container.label}</span>
          <span className="text-muted max-w-[45%] truncate text-[15px] font-medium">
            {container.id === currentId ? 'Está aqui' : place.name}
          </span>
        </button>
      ))}
    </div>
  )
}
