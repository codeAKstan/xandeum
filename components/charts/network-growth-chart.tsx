"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SkeletonChart } from "@/components/ui/skeleton-card"
import type { NetworkOverview } from "@/lib/types"
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { format } from "date-fns"

interface NetworkGrowthChartProps {
  overview: NetworkOverview | undefined
  isLoading: boolean
}

export function NetworkGrowthChart({ overview, isLoading }: NetworkGrowthChartProps) {
  if (isLoading) {
    return <SkeletonChart />
  }

  if (!overview) {
    return null
  }

  const chartData = overview.nodeGrowth.map((item) => ({
    date: format(new Date(item.date), "MMM d"),
    nodes: item.count,
  }))

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium">Network Growth</CardTitle>
          <span className="text-2xl font-bold text-primary">{overview.totalNodes}</span>
        </div>
        <p className="text-xs text-muted-foreground">Total pNodes over time</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="nodeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: "#71717a", fontSize: 11 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "#71717a", fontSize: 11 }} width={35} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "1px solid #374151",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              labelStyle={{ color: "#9ca3af" }}
              formatter={(value: number) => [value.toLocaleString(), "Nodes"]}
            />
            <Area type="monotone" dataKey="nodes" stroke="#22d3ee" strokeWidth={2} fill="url(#nodeGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
