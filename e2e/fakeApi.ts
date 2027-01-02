import { randomUUID } from 'node:crypto'
import { createServer, type IncomingMessage } from 'node:http'

interface Row {
  id: string
  name: string
  createdAt: string
  [key: string]: unknown
}

interface Account {
  name: string
  email: string
  password: string
  rooms: Row[]
  sections: Row[]
  containers: Row[]
  objects: Row[]
}

const PORT = 4010
const accounts = new Map<string, Account>()
const sessions = new Map<string, Account>()

class HttpError extends Error {
  readonly status: number

  constructor(status: number) {
    super(String(status))
    this.status = status
  }
}

const newestFirst = (rows: Row[]) =>
  rows.toSorted(
    (a, b) => b.createdAt.localeCompare(a.createdAt) || rows.indexOf(b) - rows.indexOf(a),
  )

const simplify = (text: unknown) =>
  String(text ?? '')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()

const placeOf = (container?: Row) => container?.roomId ?? container?.sectionId

function openSession(account: Account) {
  const refreshToken = randomUUID()
  sessions.set(refreshToken, account)
  return { accessToken: `access-${refreshToken}`, refreshToken }
}

function authenticate(request: IncomingMessage) {
  const token = request.headers.authorization?.replace('Bearer access-', '') ?? ''
  const account = sessions.get(token)
  if (!account) throw new HttpError(401)
  return account
}

function auth(action: string, body: Record<string, string>) {
  if (action === 'refresh') {
    if (!sessions.has(body.refreshToken)) throw new HttpError(401)
    return { accessToken: `access-${body.refreshToken}`, refreshToken: body.refreshToken }
  }
  if (action === 'logout') return void sessions.delete(body.refreshToken)

  const existing = accounts.get(body.email)
  if (action === 'login') {
    if (!existing || existing.password !== body.password) throw new HttpError(401)
    return openSession(existing)
  }
  if (existing) throw new HttpError(409)
  const account: Account = {
    name: body.name,
    email: body.email,
    password: body.password,
    rooms: [],
    sections: [],
    containers: [],
    objects: [],
  }
  accounts.set(body.email, account)
  return openSession(account)
}

function listPlaces(account: Account, places: Row[]) {
  return newestFirst(places).map((place) => {
    const containers = account.containers.filter((container) => placeOf(container) === place.id)
    return {
      ...place,
      containerCount: containers.length,
      objectCount: account.objects.filter((item) =>
        containers.some(({ id }) => id === item.containerId),
      ).length,
    }
  })
}

function listContainers(account: Account) {
  return newestFirst(account.containers).map((container) => {
    const objects = newestFirst(
      account.objects.filter(({ containerId }) => containerId === container.id),
    )
    return {
      ...container,
      objectCount: objects.length,
      preview: objects.slice(0, 3).map(({ name }) => name),
    }
  })
}

function search(account: Account, term: string) {
  const wanted = simplify(term)
  const has = (...texts: unknown[]) => texts.some((text) => simplify(text).includes(wanted))
  const places = [...account.rooms, ...account.sections]
  const words = (container?: Row) => [
    container?.number == null ? container?.name : `${container.name} ${String(container.number)}`,
    places.find(({ id }) => id === placeOf(container))?.name,
  ]
  return {
    objects: account.objects.filter((item) =>
      has(
        item.name,
        item.category,
        ...words(account.containers.find(({ id }) => id === item.containerId)),
      ),
    ),
    containers: account.containers.filter((container) => has(...words(container))),
    rooms: account.rooms.filter(({ name }) => has(name)),
    sections: account.sections.filter(({ name }) => has(name)),
  }
}

function prune(account: Account) {
  const places = [...account.rooms, ...account.sections]
  account.containers = account.containers.filter((container) =>
    places.some(({ id }) => id === placeOf(container)),
  )
  account.objects = account.objects.filter((item) =>
    account.containers.some(({ id }) => id === item.containerId),
  )
}

const TABLES = {
  room: 'rooms',
  section: 'sections',
  container: 'containers',
  object: 'objects',
} as const

function handle(request: IncomingMessage, body: Record<string, string>) {
  const url = new URL(request.url ?? '/', `http://localhost:${PORT}`)
  const [resource, id, parent] = url.pathname.slice(1).split('/')
  if (resource === 'health') return { ok: true }
  if (resource === 'auth') return auth(id, body)

  const account = authenticate(request)
  if (resource === 'user') return { name: account.name, email: account.email }
  if (resource === 'search') return search(account, url.searchParams.get('q') ?? '')
  if (!(resource in TABLES)) throw new HttpError(404)

  const table = TABLES[resource as keyof typeof TABLES]
  if (request.method === 'GET' && !id)
    return table === 'containers' ? listContainers(account) : listPlaces(account, account[table])
  if (request.method === 'GET' && parent)
    return newestFirst(account.objects.filter(({ containerId }) => containerId === parent))

  if (request.method === 'POST') {
    const empty =
      table === 'containers'
        ? { number: null, roomId: null, sectionId: null }
        : { category: null, image: null }
    const row: Row = {
      name: '',
      ...empty,
      ...body,
      id: randomUUID(),
      createdAt: new Date().toISOString(),
    }
    account[table].push(row)
    return row
  }

  const row = account[table].find((current) => current.id === id)
  if (!row) throw new HttpError(404)
  if (request.method === 'PATCH') return Object.assign(row, body)
  if (request.method === 'DELETE') {
    account[table] = account[table].filter((current) => current !== row)
    prune(account)
    return { message: 'deleted' }
  }
  return row
}

createServer(async (request, response) => {
  response.setHeader('Access-Control-Allow-Origin', request.headers.origin ?? '*')
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE')
  if (request.method === 'OPTIONS') return response.writeHead(204).end()

  try {
    const chunks: Buffer[] = []
    for await (const chunk of request) chunks.push(chunk as Buffer)
    const text = Buffer.concat(chunks).toString()
    const result = handle(request, text ? (JSON.parse(text) as Record<string, string>) : {})
    response.writeHead(result === undefined ? 204 : 200, { 'Content-Type': 'application/json' })
    response.end(result === undefined ? undefined : JSON.stringify(result))
  } catch (error) {
    response.writeHead(error instanceof HttpError ? error.status : 500).end()
  }
}).listen(PORT)
