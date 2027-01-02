import { simplify } from './text'

export const HUES = ['yellow', 'blue', 'green', 'pink'] as const
export type Hue = (typeof HUES)[number]

const SCENE_WORDS = {
  office: /escritorio|estudo|home office|reuniao|mesa|computador/,
  kitchen: /cozinha|copa|despensa|refeitorio/,
  bedroom: /quarto|suite|dormitorio|closet/,
  laundry: /lavanderia|servico/,
  bath: /banheiro|lavabo/,
  garage: /garagem|oficina|ferramenta|deposito/,
  garden: /varanda|jardim|quintal|sacada|terraco/,
  living: /\bsala\b|\btv\b/,
}

export type SceneName = keyof typeof SCENE_WORDS | 'shelf' | 'house'

export const hueAt = (index: number): Hue => HUES[index % HUES.length]

export function sceneFor(name: string): SceneName {
  const text = simplify(name)
  const scenes = Object.keys(SCENE_WORDS) as (keyof typeof SCENE_WORDS)[]
  return scenes.find((scene) => SCENE_WORDS[scene].test(text)) ?? 'shelf'
}
