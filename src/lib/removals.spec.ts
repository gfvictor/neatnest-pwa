import {
  type Removal,
  withoutRemovedContainers,
  withoutRemovedItems,
  withoutRemovedPlaces,
} from './removals'
import type { ContainerData, Item, PlaceData } from './types'

const place = (id: string, containerCount: number, objectCount: number): PlaceData => ({
  id,
  name: id,
  createdAt: '',
  containerCount,
  objectCount,
})

const container = (id: string, roomId: string, preview: string[]): ContainerData => ({
  id,
  name: id,
  number: null,
  roomId,
  sectionId: null,
  createdAt: '',
  objectCount: preview.length,
  preview,
})

const cup: Removal = {
  kind: 'object',
  id: 'cup',
  path: '/object/cup',
  name: 'Copo',
  containerId: 'shelf',
  placeId: 'kitchen',
}

describe('removals', () => {
  it('takes a removed object out of every count', () => {
    expect(withoutRemovedPlaces([place('kitchen', 2, 5)], [cup])).toMatchObject([
      { containerCount: 2, objectCount: 4 },
    ])
    expect(
      withoutRemovedContainers([container('shelf', 'kitchen', ['Copo', 'Copo', 'Prato'])], [cup]),
    ).toMatchObject([{ objectCount: 2, preview: ['Copo', 'Prato'] }])
    expect(withoutRemovedItems([{ id: 'cup' }, { id: 'plate' }] as Item[], [cup])).toEqual([
      { id: 'plate' },
    ])
  })

  it('takes a removed container and its objects out of the place', () => {
    const shelf: Removal = {
      kind: 'container',
      id: 'shelf',
      path: '/container/shelf',
      placeId: 'kitchen',
      objectCount: 3,
    }
    expect(
      withoutRemovedPlaces([place('kitchen', 2, 5), place('bedroom', 1, 1)], [shelf]),
    ).toMatchObject([
      { containerCount: 1, objectCount: 2 },
      { containerCount: 1, objectCount: 1 },
    ])
    expect(withoutRemovedContainers([container('shelf', 'kitchen', [])], [shelf])).toEqual([])
  })

  it('hides the containers of a removed place', () => {
    const kitchen: Removal = { kind: 'place', id: 'kitchen', path: '/room/kitchen' }
    expect(withoutRemovedPlaces([place('kitchen', 1, 1)], [kitchen])).toEqual([])
    expect(withoutRemovedContainers([container('shelf', 'kitchen', [])], [kitchen])).toEqual([])
  })
})
