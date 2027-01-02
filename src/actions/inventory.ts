import { mutate } from 'swr'
import { request } from '@neatnest/lib/api'
import { refreshLists } from '@neatnest/lib/cache'
import { preparePhoto } from '@neatnest/lib/photo'
import type { ItemForm } from '@neatnest/lib/schemas'
import { SPACES, type Space } from '@neatnest/lib/spaces'
import { parseContainerLabel } from '@neatnest/lib/text'
import type { Item } from '@neatnest/lib/types'

export const rememberItem = (item: Item) =>
  mutate(`/object/${item.id}`, item, { revalidate: false })

const listPath = ({ containerId }: Item) => `/object/container/${containerId}`

async function saved(item: Item) {
  await rememberItem(item)
  await refreshLists()
  return item
}

export async function createPlace(space: Space, name: string) {
  await request('POST', SPACES[space].placePath, { body: { name } })
  await refreshLists()
}

export async function renamePlace(space: Space, id: string, name: string) {
  await request('PATCH', `${SPACES[space].placePath}/${id}`, { body: { name } })
  await refreshLists()
}

export async function createContainer(space: Space, placeId: string, label: string) {
  const { name, number } = parseContainerLabel(label)
  await request('POST', '/container', {
    body: { name, number: number ?? undefined, [SPACES[space].parent]: placeId },
  })
  await refreshLists()
}

export async function renameContainer(id: string, label: string) {
  await request('PATCH', `/container/${id}`, { body: parseContainerLabel(label) })
  await refreshLists()
}

export async function createItem(containerId: string, { category, ...form }: ItemForm) {
  await request('POST', '/object', {
    body: { ...form, category: category || undefined, containerId },
  })
  await refreshLists()
}

export async function updateItem(
  item: Item,
  changes: Partial<Pick<Item, 'name' | 'quantity' | 'category' | 'containerId' | 'image'>>,
) {
  await mutate<Item[]>(
    listPath(item),
    (items) =>
      items?.map((current) => (current.id === item.id ? { ...current, ...changes } : current)),
    { revalidate: false },
  )
  try {
    return await saved(
      await request<Item>('PATCH', `/object/${item.id}`, { body: changes, keepalive: true }),
    )
  } catch (error) {
    await refreshLists()
    throw error
  }
}

export async function uploadPhoto(item: Item, file: File) {
  const body = new FormData()
  body.append('file', await preparePhoto(file), 'foto.jpg')
  await saved(await request<Item>('PATCH', `/object/${item.id}/image`, { body }))
}
