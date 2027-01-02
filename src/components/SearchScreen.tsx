'use client'

import { useEffect, useState } from 'react'
import { rememberItem } from '@neatnest/actions/inventory'
import { useAllPlaces, useContainers, useSearch } from '@neatnest/lib/inventory'
import { useNavigation } from '@neatnest/lib/navigation'
import { placeIdOf } from '@neatnest/lib/removals'
import { SPACES } from '@neatnest/lib/spaces'
import { createStore, useStore } from '@neatnest/lib/store'
import { containerLabel } from '@neatnest/lib/text'
import { ListRow } from './ListRow'
import { Screen } from './Screen'

const DELAY = 250
const query = createStore('')

function Group({ title, children }: { title: string; children: React.ReactNode[] }) {
  return (
    children.length > 0 && (
      <section className="flex flex-col gap-2.5 pt-5">
        <h2 className="text-muted text-[15px] font-semibold">{title}</h2>
        {children}
      </section>
    )
  )
}

export function SearchScreen() {
  const text = useStore(query)
  const [term, setTerm] = useState(text.trim())
  const { results, failed, isLoading } = useSearch(term)
  const places = useAllPlaces()
  const { containers } = useContainers()
  const { open } = useNavigation()

  useEffect(() => {
    const timer = setTimeout(() => setTerm(text.trim()), DELAY)
    return () => clearTimeout(timer)
  }, [text])

  const placeOf = (id?: string) => places.find((place) => place.id === id)
  const found =
    results && results.objects.length + results.containers.length + results.places.length

  return (
    <Screen className="px-5 pt-(--top)">
      <h1 className="mb-4 text-[44px] leading-none font-semibold">Buscar</h1>
      <input
        type="search"
        aria-label="Buscar objetos, containers, cômodos e setores"
        placeholder="Nome, categoria ou lugar"
        autoComplete="off"
        enterKeyHint="search"
        value={text}
        onChange={(event) => query.set(event.target.value)}
        onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.blur()}
        className="bg-soft min-h-[52px] w-full rounded-2xl px-4 text-lg font-medium"
      />
      {!term && (
        <p className="text-muted my-6 font-medium">
          Procure por objeto, container, cômodo ou categoria.
        </p>
      )}
      {term && failed && (
        <p role="alert" className="text-muted my-6 font-medium">
          Não deu para buscar. Confira a conexão.
        </p>
      )}
      {term && found === 0 && !isLoading && (
        <p className="text-muted my-6 font-medium">Nada encontrado com esse nome.</p>
      )}
      {results && (
        <>
          <Group title="Objetos">
            {results.objects.map((item) => {
              const container = containers?.find(({ id }) => id === item.containerId)
              const place = placeOf(container?.placeId)
              return (
                <ListRow
                  key={item.id}
                  title={item.name}
                  subtitle={place && container && `${place.name}, ${container.label}`}
                  badge={item.quantity}
                  hue={place?.hue ?? 'yellow'}
                  onClick={() => {
                    void rememberItem(item)
                    open(`/object?id=${item.id}`)
                  }}
                />
              )
            })}
          </Group>
          <Group title="Containers">
            {results.containers.map((container) => {
              const place = placeOf(placeIdOf(container))
              return (
                <ListRow
                  key={container.id}
                  title={containerLabel(container)}
                  subtitle={place?.name}
                  hue={place?.hue ?? 'yellow'}
                  onClick={() => open(`/container?id=${container.id}`)}
                />
              )
            })}
          </Group>
          <Group title="Lugares">
            {results.places.flatMap(({ id }) => {
              const place = placeOf(id)
              return place
                ? [
                    <ListRow
                      key={id}
                      title={place.name}
                      subtitle={SPACES[place.space].label}
                      hue={place.hue}
                      onClick={() => open(`${SPACES[place.space].placePath}?id=${id}`)}
                    />,
                  ]
                : []
            })}
          </Group>
        </>
      )}
    </Screen>
  )
}
