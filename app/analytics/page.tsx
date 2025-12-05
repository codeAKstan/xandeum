"use client"

import { Header } from "@/components/layout/header"
import { StatsOverview } from "@/components/dashboard/stats-overview"
import { NetworkGrowthChart } from "@/components/charts/network-growth-chart"
import { StorageChart } from "@/components/charts/storage-chart"
import { WorldMap } from "@/components/analytics/world-map"
import { StatusDistribution } from "@/components/analytics/status-distribution"
import { usePNodes, useNetworkOverview } from "@/hooks/use-pnodes"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SkeletonChart } from "@/components/ui/skeleton-card"
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { useMemo } from "react"

export default function AnalyticsPage() {
  const { pnodes, isLoading: isLoadingPNodes } = usePNodes()
  const { overview, isLoading: isLoadingOverview } = useNetworkOverview()

  const perfDistribution = useMemo(() => {
    if (!pnodes) return []
    const ranges = [
      { label: "90-100%", min: 0.9, max: 1 },
      { label: "80-90%", min: 0.8, max: 0.9 },
      { label: "70-80%", min: 0.7, max: 0.8 },
      { label: "60-70%", min: 0.6, max: 0.7 },
      { label: "<60%", min: 0, max: 0.6 },
    ]
    return ranges.map(({ label, min, max }) => ({
      range: label,
      count: pnodes.filter((n) => n.perfScore >= min && n.perfScore < max).length,
    }))
  }, [pnodes])

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Global Analytics</h1>
          <p className="mt-1 text-muted-foreground">Network-wide statistics and insights for the Xandeum ecosystem</p>
        </div>

        <div className="space-y-8">
          <StatsOverview overview={overview} isLoading={isLoadingOverview} />

          <div className="grid gap-6 lg:grid-cols-2">
            <NetworkGrowthChart overview={overview} isLoading={isLoadingOverview} />
            <StorageChart overview={overview} isLoading={isLoadingOverview} />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <WorldMap pnodes={pnodes} isLoading={isLoadingPNodes} />
            <StatusDistribution pnodes={pnodes} isLoading={isLoadingPNodes} />
          </div>

          {/* Performance Distribution Chart */}
          {isLoadingPNodes ? (
            <SkeletonChart />
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-medium">Performance Distribution</CardTitle>
                <p className="text-xs text-muted-foreground">Number of nodes by performance score range</p>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={perfDistribution} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fill: "#71717a", fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: "#71717a", fontSize: 12 }} width={40} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1f2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                      labelStyle={{ color: "#9ca3af" }}
                      formatter={(value: number) => [value, "Nodes"]}
                    />
                    <Bar dataKey="count" fill="#22d3ee" radius={[4, 4, 0, 0]} maxBarSize={80} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}

          {/* Additional Stats Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">Avg Uptime</p>
                <p className="text-3xl font-bold text-success">{overview?.avgUptime.toFixed(2) || "—"}%</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">Online Rate</p>
                <p className="text-3xl font-bold text-primary">
                  {overview ? ((overview.onlineNodes / overview.totalNodes) * 100).toFixed(1) : "—"}%
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">Avg Storage</p>
                <p className="text-3xl font-bold">
                  {overview ? Math.round(overview.totalStorage / overview.totalNodes) : "—"} GB
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">Countries</p>
                <p className="text-3xl font-bold">
                  {pnodes ? new Set(pnodes.map((n) => n.location.country)).size : "—"}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
