import type { ContainerData } from './types'

export const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`

export const simplify = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export const containerLabel = ({ name, number }: Pick<ContainerData, 'name' | 'number'>) =>
  number === null || number === undefined ? name : `${name} ${number}`

export function parseContainerLabel(label: string): { name: string; number: number | null } {
  const text = label.trim()
  const match = /^(.*\S)\s+(0|[1-9]\d{0,8})$/.exec(text)
  return match ? { name: match[1], number: Number(match[2]) } : { name: text, number: null }
}
