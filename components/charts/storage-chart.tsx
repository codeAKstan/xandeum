"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SkeletonChart } from "@/components/ui/skeleton-card"
import type { NetworkOverview } from "@/lib/types"
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { format } from "date-fns"

interface StorageChartProps {
  overview: NetworkOverview | undefined
  isLoading: boolean
}

export function StorageChart({ overview, isLoading }: StorageChartProps) {
  if (isLoading) {
    return <SkeletonChart />
  }

  if (!overview) {
    return null
  }

  const chartData = overview.storageGrowth.map((item) => ({
    date: format(new Date(item.date), "MMM d"),
    storage: Math.round(item.storage / 1000), // Convert to TB
  }))

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium">Storage Growth</CardTitle>
          <span className="text-2xl font-bold text-chart-3">{(overview.totalStorage / 1000).toFixed(1)} TB</span>
        </div>
        <p className="text-xs text-muted-foreground">Network storage capacity over time</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: "#71717a", fontSize: 11 }} dy={10} />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#71717a", fontSize: 11 }}
              width={40}
              tickFormatter={(v) => `${v}TB`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "1px solid #374151",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              labelStyle={{ color: "#9ca3af" }}
              formatter={(value: number) => [`${value} TB`, "Storage"]}
            />
            <Bar dataKey="storage" fill="#facc15" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
