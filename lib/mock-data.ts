import type { PNode, PNodeHistory, NetworkOverview, PeerInfo } from "./types"

const countries = [
  "United States",
  "Germany",
  "Japan",
  "Singapore",
  "Netherlands",
  "France",
  "United Kingdom",
  "Canada",
  "Australia",
  "Brazil",
]
const regions = ["North America", "Europe", "Asia Pacific", "South America"]
const cities = [
  "New York",
  "Frankfurt",
  "Tokyo",
  "Singapore",
  "Amsterdam",
  "Paris",
  "London",
  "Toronto",
  "Sydney",
  "São Paulo",
]

function generateId(): string {
  return `pnode_${Math.random().toString(36).substring(2, 10)}`
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min
}

export function generateMockPNodes(count: number): PNode[] {
  return Array.from({ length: count }, (_, i) => {
    const statuses: PNode["status"][] = ["online", "online", "online", "online", "online", "degraded", "offline"]
    const status = randomChoice(statuses)
    const countryIdx = i % countries.length

    return {
      id: generateId(),
      status,
      perfScore: status === "offline" ? 0 : Number(randomBetween(0.7, 0.99).toFixed(2)),
      storage: Math.floor(randomBetween(100, 10000)),
      stake: Math.floor(randomBetween(1000, 100000)),
      lastHeartbeat: new Date(
        Date.now() - Math.floor(randomBetween(0, status === "offline" ? 3600000 : 60000)),
      ).toISOString(),
      location: {
        country: countries[countryIdx],
        region: randomChoice(regions),
        city: cities[countryIdx],
        lat: randomBetween(-60, 60),
        lng: randomBetween(-180, 180),
      },
      ip: `${Math.floor(randomBetween(1, 255))}.${Math.floor(randomBetween(1, 255))}.${Math.floor(randomBetween(1, 255))}.${Math.floor(randomBetween(1, 255))}`,
      uptime: status === "offline" ? randomBetween(50, 80) : randomBetween(95, 99.99),
      peers: Math.floor(randomBetween(5, 50)),
      version: `v${Math.floor(randomBetween(1, 3))}.${Math.floor(randomBetween(0, 9))}.${Math.floor(randomBetween(0, 9))}`,
    }
  })
}

export function generateMockHistory(days = 30): PNodeHistory[] {
  const history: PNodeHistory[] = []
  const now = Date.now()

  for (let i = days; i >= 0; i--) {
    const timestamp = new Date(now - i * 24 * 60 * 60 * 1000).toISOString()
    history.push({
      timestamp,
      perfScore: Number(randomBetween(0.85, 0.98).toFixed(2)),
      storage: Math.floor(randomBetween(2000, 5000)),
      uptime: Number(randomBetween(97, 99.9).toFixed(2)),
      latency: Math.floor(randomBetween(10, 100)),
    })
  }

  return history
}

export function generateMockPeers(count: number): PeerInfo[] {
  return Array.from({ length: count }, () => ({
    id: generateId(),
    latency: Math.floor(randomBetween(5, 200)),
    status: Math.random() > 0.1 ? "connected" : "disconnected",
  }))
}

export function generateNetworkOverview(): NetworkOverview {
  const nodes = generateMockPNodes(150)
  const onlineNodes = nodes.filter((n) => n.status === "online").length

  const nodeGrowth = []
  const storageGrowth = []
  const now = Date.now()

  for (let i = 30; i >= 0; i--) {
    const date = new Date(now - i * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
    nodeGrowth.push({
      date,
      count: Math.floor(100 + (30 - i) * 1.5 + Math.random() * 10),
    })
    storageGrowth.push({
      date,
      storage: Math.floor(500000 + (30 - i) * 15000 + Math.random() * 10000),
    })
  }

  return {
    totalNodes: nodes.length,
    onlineNodes,
    totalStorage: nodes.reduce((acc, n) => acc + n.storage, 0),
    totalStake: nodes.reduce((acc, n) => acc + n.stake, 0),
    avgPerfScore: Number(
      (nodes.filter((n) => n.status !== "offline").reduce((acc, n) => acc + n.perfScore, 0) / onlineNodes).toFixed(2),
    ),
    avgUptime: Number((nodes.reduce((acc, n) => acc + n.uptime, 0) / nodes.length).toFixed(2)),
    nodeGrowth,
    storageGrowth,
  }
}

// Stable mock data for consistent renders
let cachedPNodes: PNode[] | null = null
let cachedOverview: NetworkOverview | null = null

export function getMockPNodes(): PNode[] {
  if (!cachedPNodes) {
    cachedPNodes = generateMockPNodes(50)
  }
  return cachedPNodes
}

export function getMockOverview(): NetworkOverview {
  if (!cachedOverview) {
    cachedOverview = generateNetworkOverview()
  }
  return cachedOverview
}

export function getMockPNodeById(id: string): PNode | undefined {
  return getMockPNodes().find((n) => n.id === id) || getMockPNodes()[0]
}
