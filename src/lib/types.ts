export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface PlaceData {
  id: string
  name: string
  createdAt: string
  containerCount: number
  objectCount: number
}

export interface ContainerData {
  id: string
  name: string
  number: number | null
  roomId: string | null
  sectionId: string | null
  createdAt: string
  objectCount: number
  preview: string[]
}

export interface Item {
  id: string
  name: string
  quantity: number
  category: string | null
  image: string | null
  containerId: string
}

type Named = { id: string; name: string }

export type FoundContainer = Pick<ContainerData, 'id' | 'name' | 'number' | 'roomId' | 'sectionId'>

export interface SearchResults {
  objects: Item[]
  containers: FoundContainer[]
  rooms: Named[]
  sections: Named[]
}
