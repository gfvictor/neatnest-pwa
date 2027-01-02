'use client'

import { useRef } from 'react'
import type { Hue, SceneName } from '@neatnest/lib/looks'
import { useStatusBar } from '@neatnest/lib/statusBar'
import { RoundButton } from './RoundButton'
import { Scene } from './Scene'

export function PlaceHeader({
  hue,
  scene,
  title,
  subtitle,
  onBack,
  onMenu,
}: {
  hue: Hue
  scene: SceneName
  title: string
  subtitle: string
  onBack: () => void
  onMenu: () => void
}) {
  const ref = useRef<HTMLElement>(null)
  useStatusBar(ref, hue)

  return (
    <header
      ref={ref}
      data-hue={hue}
      className="bg-hue text-hue-ink relative flex h-[calc(var(--top)+166px)] flex-col overflow-hidden rounded-b-[32px] px-5 pt-(--top) pb-[26px]"
    >
      <Scene name={scene} className="right-3.5 w-[min(168px,calc(100%-222px))]" />
      <div className="relative flex justify-between">
        <RoundButton icon="back" label="Voltar" onClick={onBack} className="bg-hue-chip" />
        <RoundButton icon="dots" label="Mais opções" onClick={onMenu} className="bg-hue-chip" />
      </div>
      <h1
        className={`relative mt-auto line-clamp-2 max-w-[196px] leading-[1.05] font-semibold break-words ${title.length > 10 ? 'text-[29px]' : 'text-[38px]'}`}
      >
        {title}
      </h1>
      <p className="relative mt-1.5 truncate font-medium">{subtitle}</p>
    </header>
  )
}
