"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SkeletonChart } from "@/components/ui/skeleton-card"
import type { PNodeHistory } from "@/lib/types"
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { format } from "date-fns"

interface PerformanceChartProps {
  history: PNodeHistory[] | undefined
  isLoading: boolean
  title?: string
  dataKey?: keyof PNodeHistory
  color?: string
  formatValue?: (value: number) => string
}

export function PerformanceChart({
  history,
  isLoading,
  title = "Performance Score",
  dataKey = "perfScore",
  color = "#22d3ee",
  formatValue = (v) => `${(v * 100).toFixed(1)}%`,
}: PerformanceChartProps) {
  if (isLoading) {
    return <SkeletonChart />
  }

  if (!history || history.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-medium">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-64 items-center justify-center text-muted-foreground">No data available</div>
        </CardContent>
      </Card>
    )
  }

  const chartData = history.map((h) => ({
    ...h,
    date: format(new Date(h.timestamp), "MMM d"),
  }))

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`gradient-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: "#71717a", fontSize: 12 }} dy={10} />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#71717a", fontSize: 12 }}
              width={45}
              tickFormatter={(v) => (dataKey === "perfScore" ? `${(v * 100).toFixed(0)}%` : v.toLocaleString())}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "1px solid #374151",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              labelStyle={{ color: "#9ca3af" }}
              formatter={(value: number) => [formatValue(value), title]}
            />
            <Area type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} fill={`url(#gradient-${dataKey})`} />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
