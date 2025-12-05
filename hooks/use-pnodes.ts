"use client"

import useSWR from "swr"
import type { PNode, PNodeHistory, NetworkOverview } from "@/lib/types"
import { getMockPNodes, generateMockHistory, getMockOverview, getMockPNodeById } from "@/lib/mock-data"

// Mock fetcher that simulates API calls
const fetcher = async <T,>(key: string): Promise<T> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  if (key === "/api/pnodes") {
    return getMockPNodes() as T
  }

  if (key === "/api/overview") {
    return getMockOverview() as T
  }

  if (key.startsWith("/api/pnodes/") && key.endsWith("/history")) {
    return generateMockHistory(30) as T
  }

  if (key.startsWith("/api/pnodes/")) {
    const id = key.replace("/api/pnodes/", "")
    return getMockPNodeById(id) as T
  }

  throw new Error("Unknown endpoint")
}

export function usePNodes() {
  const { data, error, isLoading, mutate } = useSWR<PNode[]>("/api/pnodes", fetcher, {
    refreshInterval: 30000, // Refresh every 30 seconds
    revalidateOnFocus: true,
  })

  return {
    pnodes: data,
    isLoading,
    isError: error,
    refresh: mutate,
  }
}

export function usePNode(id: string) {
  const { data, error, isLoading, mutate } = useSWR<PNode>(id ? `/api/pnodes/${id}` : null, fetcher)

  return {
    pnode: data,
    isLoading,
    isError: error,
    refresh: mutate,
  }
}

export function usePNodeHistory(id: string) {
  const { data, error, isLoading } = useSWR<PNodeHistory[]>(id ? `/api/pnodes/${id}/history` : null, fetcher)

  return {
    history: data,
    isLoading,
    isError: error,
  }
}

export function useNetworkOverview() {
  const { data, error, isLoading, mutate } = useSWR<NetworkOverview>("/api/overview", fetcher, {
    refreshInterval: 30000,
  })

  return {
    overview: data,
    isLoading,
    isError: error,
    refresh: mutate,
  }
}
