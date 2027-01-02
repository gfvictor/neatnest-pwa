import type { IconName } from '@neatnest/components/Icon'

export type Space = 'home' | 'work'

interface SpaceInfo {
  label: string
  icon: IconName
  path: string
  placePath: string
  one: string
  many: string
  parent: 'roomId' | 'sectionId'
}

export const SPACES: Record<Space, SpaceInfo> = {
  home: {
    label: 'Casa',
    icon: 'home',
    path: '/household',
    placePath: '/room',
    one: 'cômodo',
    many: 'cômodos',
    parent: 'roomId',
  },
  work: {
    label: 'Trabalho',
    icon: 'work',
    path: '/workplace',
    placePath: '/section',
    one: 'setor',
    many: 'setores',
    parent: 'sectionId',
  },
}
