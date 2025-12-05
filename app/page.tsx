"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { StatsOverview } from "@/components/dashboard/stats-overview"
import { PNodesTable } from "@/components/dashboard/pnodes-table"
import { NetworkGrowthChart } from "@/components/charts/network-growth-chart"
import { StorageChart } from "@/components/charts/storage-chart"
import { usePNodes, useNetworkOverview } from "@/hooks/use-pnodes"

export default function DashboardPage() {
  const { pnodes, isLoading: isLoadingPNodes, refresh } = usePNodes()
  const { overview, isLoading: isLoadingOverview } = useNetworkOverview()
  const [lastUpdated] = useState(new Date())

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">Real-time analytics for the Xandeum pNode network</p>
        </div>

        <div className="space-y-8">
          <StatsOverview overview={overview} isLoading={isLoadingOverview} />

          <div className="grid gap-6 lg:grid-cols-2">
            <NetworkGrowthChart overview={overview} isLoading={isLoadingOverview} />
            <StorageChart overview={overview} isLoading={isLoadingOverview} />
          </div>

          <PNodesTable pnodes={pnodes} isLoading={isLoadingPNodes} onRefresh={refresh} lastUpdated={lastUpdated} />
        </div>
      </main>
    </div>
  )
}
