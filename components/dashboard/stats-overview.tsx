"use client"

import { StatCard } from "@/components/ui/stat-card"
import { SkeletonCard } from "@/components/ui/skeleton-card"
import type { NetworkOverview } from "@/lib/types"
import { Database, Layers, Users, Zap } from "lucide-react"

interface StatsOverviewProps {
  overview: NetworkOverview | undefined
  isLoading: boolean
}

export function StatsOverview({ overview, isLoading }: StatsOverviewProps) {
  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (!overview) return null

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total pNodes"
        value={overview.totalNodes.toLocaleString()}
        subtitle={`${overview.onlineNodes} online`}
        icon={Users}
        trend={{ value: 12.5, isPositive: true }}
      />
      <StatCard
        title="Network Storage"
        value={`${(overview.totalStorage / 1000).toFixed(1)} TB`}
        subtitle="Total contributed"
        icon={Database}
        trend={{ value: 8.3, isPositive: true }}
      />
      <StatCard
        title="Avg Performance"
        value={`${(overview.avgPerfScore * 100).toFixed(1)}%`}
        subtitle="Network average"
        icon={Zap}
        trend={{ value: 2.1, isPositive: true }}
      />
      <StatCard
        title="Total Stake"
        value={`${(overview.totalStake / 1000000).toFixed(2)}M`}
        subtitle="XAND staked"
        icon={Layers}
        trend={{ value: 15.7, isPositive: true }}
      />
    </div>
  )
}
