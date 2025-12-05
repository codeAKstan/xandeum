"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SkeletonChart } from "@/components/ui/skeleton-card"
import type { PNode } from "@/lib/types"
import { useMemo } from "react"

interface WorldMapProps {
  pnodes: PNode[] | undefined
  isLoading: boolean
}

export function WorldMap({ pnodes, isLoading }: WorldMapProps) {
  const nodesByCountry = useMemo(() => {
    if (!pnodes) return {}
    return pnodes.reduce(
      (acc, node) => {
        const country = node.location.country
        acc[country] = (acc[country] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )
  }, [pnodes])

  if (isLoading) {
    return <SkeletonChart />
  }

  const sortedCountries = Object.entries(nodesByCountry)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)

  const maxCount = Math.max(...sortedCountries.map(([, count]) => count))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-medium">Geographic Distribution</CardTitle>
        <p className="text-xs text-muted-foreground">pNodes by country</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sortedCountries.map(([country, count]) => (
            <div key={country} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span>{country}</span>
                <span className="font-medium tabular-nums">{count} nodes</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${(count / maxCount) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
