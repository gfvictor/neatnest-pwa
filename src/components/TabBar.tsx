'use client'

import { Suspense, useState } from 'react'
import { usePathname } from 'next/navigation'
import { currentSpace } from '@neatnest/lib/currentSpace'
import { useContainers, useItem } from '@neatnest/lib/inventory'
import { useNavigation } from '@neatnest/lib/navigation'
import { SPACES } from '@neatnest/lib/spaces'
import { useStore } from '@neatnest/lib/store'
import { useQueryId } from '@neatnest/lib/useQueryId'
import { AddSheet } from './AddSheet'
import { Icon } from './Icon'

const SPACE_ROUTES = ['/household', '/workplace', '/room', '/section', '/container', '/object']

function AddButton({ pathname }: { pathname: string }) {
  const id = useQueryId()
  const { item } = useItem(pathname === '/object' ? id : '')
  const { containers } = useContainers()
  const [adding, setAdding] = useState(false)

  const containerId = pathname === '/container' ? id : item?.containerId
  const placeId = ['/room', '/section'].includes(pathname)
    ? id
    : containers?.find((container) => container.id === containerId)?.placeId

  return (
    <>
      <div className="rounded-full bg-(image:--brand) pb-[5px] shadow-[0_6px_24px_rgb(0_0_0/0.14)]">
        <button
          type="button"
          aria-label="Adicionar objeto"
          onClick={() => setAdding(true)}
          className="bg-cta flex h-[60px] w-[62px] items-center justify-center rounded-full"
        >
          <Icon name="plus" size={28} weight={2.4} />
        </button>
      </div>
      {adding && (
        <AddSheet containerId={containerId} placeId={placeId} onClose={() => setAdding(false)} />
      )}
    </>
  )
}

export function TabBar() {
  const pathname = usePathname()
  const { replace } = useNavigation()
  const space = SPACES[useStore(currentSpace)]

  const tabs = [
    {
      icon: space.icon,
      label: space.label,
      path: space.path,
      active: SPACE_ROUTES.includes(pathname),
    },
    { icon: 'search', label: 'Buscar', path: '/search', active: pathname === '/search' },
    { icon: 'user', label: 'Perfil', path: '/profile', active: pathname === '/profile' },
  ] as const

  if (!tabs.some(({ active }) => active)) return null

  return (
    <div
      data-tab-bar
      className="fixed inset-x-4 bottom-(--bottom) z-10 mx-auto flex max-w-[528px] items-center gap-3"
    >
      <nav
        aria-label="Principal"
        className="bg-bar flex flex-1 rounded-[32px] px-2 shadow-[0_6px_24px_rgb(0_0_0/0.14)]"
      >
        {tabs.map(({ icon, label, path, active }) => (
          <button
            key={path}
            type="button"
            aria-current={active ? 'page' : undefined}
            onClick={() =>
              pathname === path ? window.scrollTo({ top: 0, behavior: 'smooth' }) : replace(path)
            }
            className={`flex h-[60px] flex-1 flex-col items-center justify-center gap-0.5 text-[13px] font-semibold ${active ? 'text-ink' : 'text-muted'}`}
          >
            <Icon name={icon} weight={2.1} />
            {label}
          </button>
        ))}
      </nav>
      <Suspense>
        <AddButton pathname={pathname} />
      </Suspense>
    </div>
  )
}
