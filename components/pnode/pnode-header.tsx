"use client"
import { Card, CardContent } from "@/components/ui/card"
import { StatusBadge } from "@/components/ui/status-badge"
import { CopyButton } from "@/components/ui/copy-button"
import { Skeleton } from "@/components/ui/skeleton"
import type { PNode } from "@/lib/types"
import { Globe, MapPin, Server } from "lucide-react"

interface PNodeHeaderProps {
  pnode: PNode | undefined
  isLoading: boolean
}

export function PNodeHeader({ pnode, isLoading }: PNodeHeaderProps) {
  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-4 w-48" />
            </div>
            <Skeleton className="h-10 w-24" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!pnode) return null

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Server className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-mono text-xl font-bold">{pnode.id}</h1>
                  <CopyButton value={pnode.id} />
                </div>
                <p className="text-sm text-muted-foreground">Version {pnode.version}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <StatusBadge status={pnode.status} size="lg" />
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Globe className="h-4 w-4" />
                <span className="font-mono">{pnode.ip}</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>
                  {pnode.location.city}, {pnode.location.country}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-lg bg-secondary p-3">
              <p className="text-xs text-muted-foreground">Performance</p>
              <p className="text-xl font-bold text-primary">{(pnode.perfScore * 100).toFixed(1)}%</p>
            </div>
            <div className="rounded-lg bg-secondary p-3">
              <p className="text-xs text-muted-foreground">Uptime</p>
              <p className="text-xl font-bold text-success">{pnode.uptime.toFixed(2)}%</p>
            </div>
            <div className="rounded-lg bg-secondary p-3">
              <p className="text-xs text-muted-foreground">Storage</p>
              <p className="text-xl font-bold">{pnode.storage.toLocaleString()} GB</p>
            </div>
            <div className="rounded-lg bg-secondary p-3">
              <p className="text-xs text-muted-foreground">Stake</p>
              <p className="text-xl font-bold">{pnode.stake.toLocaleString()} XAND</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
