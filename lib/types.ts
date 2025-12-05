export interface PNode {
  id: string
  status: "online" | "offline" | "degraded"
  perfScore: number
  storage: number // in GB
  stake: number // in XAND
  lastHeartbeat: string
  location: {
    country: string
    region: string
    city: string
    lat: number
    lng: number
  }
  ip: string
  uptime: number // percentage
  peers: number
  version: string
}

export interface PNodeHistory {
  timestamp: string
  perfScore: number
  storage: number
  uptime: number
  latency: number
}

export interface NetworkOverview {
  totalNodes: number
  onlineNodes: number
  totalStorage: number
  totalStake: number
  avgPerfScore: number
  avgUptime: number
  nodeGrowth: {
    date: string
    count: number
  }[]
  storageGrowth: {
    date: string
    storage: number
  }[]
}

export interface PeerInfo {
  id: string
  latency: number
  status: "connected" | "disconnected"
}
