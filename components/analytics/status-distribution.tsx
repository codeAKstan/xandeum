"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SkeletonChart } from "@/components/ui/skeleton-card"
import type { PNode } from "@/lib/types"
import { useMemo } from "react"
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"

interface StatusDistributionProps {
  pnodes: PNode[] | undefined
  isLoading: boolean
}

export function StatusDistribution({ pnodes, isLoading }: StatusDistributionProps) {
  const data = useMemo(() => {
    if (!pnodes) return []
    const online = pnodes.filter((n) => n.status === "online").length
    const offline = pnodes.filter((n) => n.status === "offline").length
    const degraded = pnodes.filter((n) => n.status === "degraded").length
    return [
      { name: "Online", value: online, color: "#4ade80" },
      { name: "Degraded", value: degraded, color: "#facc15" },
      { name: "Offline", value: offline, color: "#f87171" },
    ]
  }, [pnodes])

  if (isLoading) {
    return <SkeletonChart />
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-medium">Status Distribution</CardTitle>
        <p className="text-xs text-muted-foreground">Current node status breakdown</p>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-8">
          <ResponsiveContainer width={160} height={160}>
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={2} dataKey="value">
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-3">
            {data.map((item) => (
              <div key={item.name} className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.value} nodes</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
