'use client'

import { currentSpace } from '@neatnest/lib/currentSpace'
import { useNavigation } from '@neatnest/lib/navigation'
import { SPACES } from '@neatnest/lib/spaces'
import { useStore } from '@neatnest/lib/store'
import { Screen } from './Screen'

export function Missing({ text }: { text: string }) {
  const space = SPACES[useStore(currentSpace)]
  const { back } = useNavigation()

  return (
    <Screen className="grid place-items-center px-5 pt-(--top)">
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="font-medium">{text}</p>
        <button
          type="button"
          onClick={() => back(space.path)}
          className="bg-soft min-h-11 rounded-full px-5 font-semibold"
        >
          Voltar
        </button>
      </div>
    </Screen>
  )
}
