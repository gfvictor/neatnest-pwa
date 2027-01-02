'use client'

import useSWR from 'swr'
import { usePlaces } from '@neatnest/lib/inventory'
import type { Hue, SceneName } from '@neatnest/lib/looks'
import { useNavigation } from '@neatnest/lib/navigation'
import { SPACES, type Space } from '@neatnest/lib/spaces'
import { plural } from '@neatnest/lib/text'
import { Footer } from './Footer'
import { LogoMark } from './Logo'
import { Scene } from './Scene'
import { Screen } from './Screen'

function SpaceCard({ space, hue, scene }: { space: Space; hue: Hue; scene: SceneName }) {
  const { label, path, one, many } = SPACES[space]
  const { places } = usePlaces(space)
  const { replace } = useNavigation()
  const total = places?.reduce((sum, place) => sum + place.objectCount, 0) ?? 0

  return (
    <button
      type="button"
      data-hue={hue}
      onClick={() => replace(path)}
      className="bg-hue text-hue-ink relative flex h-[200px] w-full flex-col overflow-hidden rounded-[28px] p-5 text-left"
    >
      <Scene name={scene} className="right-3 w-[220px]" />
      <span className="relative text-[32px] leading-[1.1] font-semibold">{label}</span>
      <span className="relative min-h-[22px] text-base font-medium">
        {places && `${plural(places.length, one, many)}, ${plural(total, 'objeto', 'objetos')}`}
      </span>
    </button>
  )
}

export function ChooseScreen() {
  const { data: user } = useSWR<{ name: string }>('/user/current')
  const isSayo = user?.name === 'Sayo'

  return (
    <Screen className="px-5 pt-(--top)">
      <div className="flex items-center justify-between gap-3">
        <h1 className="min-h-20 min-w-0 text-[38px] leading-[1.05] font-semibold">
          {user && (
            <>
              {isSayo ? 'Bem-vinda' : 'Bem-vindo'},
              <br />
              <span
                className={`break-words ${isSayo ? 'text-[#efa4eb]' : 'text-[#aad6ff]'} ${user.name.length > 10 ? 'text-[26px]' : ''}`}
              >
                {user.name}
              </span>
            </>
          )}
        </h1>
        <LogoMark className="size-[68px]" />
      </div>
      <p className="text-muted mt-2.5 mb-6 text-lg font-medium">O que você quer organizar?</p>
      <div className="flex flex-col gap-3.5">
        <SpaceCard space="home" hue="blue" scene="house" />
        <SpaceCard space="work" hue="green" scene="office" />
      </div>
      <Footer />
    </Screen>
  )
}
