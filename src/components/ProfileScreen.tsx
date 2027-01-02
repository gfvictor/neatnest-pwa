'use client'

import { signOut } from '@neatnest/actions/auth'
import { useNavigation } from '@neatnest/lib/navigation'
import { useStore } from '@neatnest/lib/store'
import { theme, toggleTheme } from '@neatnest/lib/theme'
import { Icon } from './Icon'
import { Screen } from './Screen'

const row = 'flex min-h-16 w-full items-center gap-3.5 text-left text-lg font-semibold'

export function ProfileScreen() {
  const dark = useStore(theme) === 'dark'
  const { open } = useNavigation()

  return (
    <Screen className="px-5 pt-(--top)">
      <h1 className="mb-6 text-[44px] leading-none font-semibold">Perfil</h1>
      <div className="bg-card rounded-[22px] px-[18px] py-1">
        <button
          type="button"
          role="switch"
          aria-checked={dark}
          onClick={toggleTheme}
          className={row}
        >
          <Icon name="moon" size={22} />
          <span className="flex-1">Modo escuro</span>
          <span
            className={`h-8 w-[52px] rounded-full p-1 transition-colors ${dark ? 'bg-[#4f8f5a]' : 'bg-[#8d8d8d]'}`}
          >
            <span
              className={`block size-6 rounded-full bg-white transition-transform ${dark ? 'translate-x-5' : ''}`}
            />
          </span>
        </button>
        <button type="button" onClick={() => open('/dashboard')} className={row}>
          <Icon name="swap" size={22} />
          Casa ou trabalho
        </button>
        <button type="button" onClick={() => void signOut()} className={`text-danger ${row}`}>
          <Icon name="out" size={22} />
          Sair
        </button>
      </div>
      <p className="text-muted mt-[22px] text-center text-[15px] font-medium">
        NeatNest, versão {process.env.NEXT_PUBLIC_VERSION}
      </p>
    </Screen>
  )
}
