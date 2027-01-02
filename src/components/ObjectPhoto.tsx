'use client'

import { useRef } from 'react'
import Image from 'next/image'
import type { Hue, SceneName } from '@neatnest/lib/looks'
import { useStatusBar } from '@neatnest/lib/statusBar'
import { Icon } from './Icon'
import { RoundButton } from './RoundButton'
import { Scene } from './Scene'

export function ObjectPhoto({
  hue,
  scene,
  photo,
  sending,
  onBack,
  onMenu,
  onPick,
}: {
  hue: Hue
  scene: SceneName
  photo: string | null
  sending: boolean
  onBack: () => void
  onMenu: () => void
  onPick: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  useStatusBar(ref, hue)

  return (
    <div
      ref={ref}
      data-hue={hue}
      className="bg-hue text-hue-ink relative h-[calc(var(--top)+288px)] overflow-hidden rounded-b-[32px]"
    >
      {photo ? (
        <Image src={photo} alt="Foto do objeto" fill unoptimized className="object-cover" />
      ) : (
        <>
          <Scene name={scene} className="right-3 w-[300px]" />
          <button
            type="button"
            onClick={onPick}
            className="bg-hue-chip absolute top-[calc(var(--top)+56px)] left-5 flex min-h-12 items-center gap-2.5 rounded-full pr-5 pl-4 font-semibold"
          >
            <Icon name="camera" size={22} />
            Adicionar foto
          </button>
        </>
      )}
      {sending && (
        <p
          role="status"
          className="bg-bg text-ink absolute bottom-5 left-5 rounded-full px-4 py-2 font-semibold"
        >
          Enviando foto...
        </p>
      )}
      <div className="absolute inset-x-5 top-(--top) flex justify-between">
        <RoundButton icon="back" label="Voltar" onClick={onBack} className="bg-bg text-ink" />
        <RoundButton icon="dots" label="Mais opções" onClick={onMenu} className="bg-bg text-ink" />
      </div>
    </div>
  )
}
