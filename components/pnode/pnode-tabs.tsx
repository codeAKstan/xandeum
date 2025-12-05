"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PerformanceChart } from "@/components/charts/performance-chart"
import type { PNode, PNodeHistory } from "@/lib/types"
import { Activity, BarChart3, FileJson, Network } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { generateMockPeers } from "@/lib/mock-data"
import { useMemo } from "react"

interface PNodeTabsProps {
  pnode: PNode | undefined
  history: PNodeHistory[] | undefined
  isLoadingHistory: boolean
}

export function PNodeTabs({ pnode, history, isLoadingHistory }: PNodeTabsProps) {
  const peers = useMemo(() => generateMockPeers(pnode?.peers || 20), [pnode?.peers])

  if (!pnode) return null

  return (
    <Tabs defaultValue="overview" className="space-y-6">
      <TabsList className="w-full justify-start bg-secondary">
        <TabsTrigger value="overview" className="gap-2">
          <Activity className="h-4 w-4" />
          Overview
        </TabsTrigger>
        <TabsTrigger value="charts" className="gap-2">
          <BarChart3 className="h-4 w-4" />
          Charts
        </TabsTrigger>
        <TabsTrigger value="network" className="gap-2">
          <Network className="h-4 w-4" />
          Network
        </TabsTrigger>
        <TabsTrigger value="raw" className="gap-2">
          <FileJson className="h-4 w-4" />
          Raw Data
        </TabsTrigger>
      </TabsList>

      <TabsContent value="overview" className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <MetricRow label="Performance Score" value={`${(pnode.perfScore * 100).toFixed(1)}%`} />
              <MetricRow label="Uptime" value={`${pnode.uptime.toFixed(2)}%`} />
              <MetricRow label="Storage Contributed" value={`${pnode.storage.toLocaleString()} GB`} />
              <MetricRow label="Stake Amount" value={`${pnode.stake.toLocaleString()} XAND`} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Node Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <MetricRow label="Version" value={pnode.version} />
              <MetricRow label="IP Address" value={pnode.ip} mono />
              <MetricRow label="Region" value={pnode.location.region} />
              <MetricRow
                label="Last Heartbeat"
                value={formatDistanceToNow(new Date(pnode.lastHeartbeat), { addSuffix: true })}
              />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Heartbeats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1">
              {Array.from({ length: 24 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-8 w-2 rounded-sm ${Math.random() > 0.1 ? "bg-success" : "bg-destructive"}`}
                  title={`${24 - i}h ago`}
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Heartbeat history over the last 24 hours</p>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="charts" className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <PerformanceChart
            history={history}
            isLoading={isLoadingHistory}
            title="Performance Score"
            dataKey="perfScore"
            color="#22d3ee"
            formatValue={(v) => `${(v * 100).toFixed(1)}%`}
          />
          <PerformanceChart
            history={history}
            isLoading={isLoadingHistory}
            title="Uptime"
            dataKey="uptime"
            color="#4ade80"
            formatValue={(v) => `${v.toFixed(2)}%`}
          />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <PerformanceChart
            history={history}
            isLoading={isLoadingHistory}
            title="Storage"
            dataKey="storage"
            color="#facc15"
            formatValue={(v) => `${v.toLocaleString()} GB`}
          />
          <PerformanceChart
            history={history}
            isLoading={isLoadingHistory}
            title="Latency"
            dataKey="latency"
            color="#f472b6"
            formatValue={(v) => `${v}ms`}
          />
        </div>
      </TabsContent>

      <TabsContent value="network" className="space-y-6">
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Connected Peers</p>
              <p className="text-3xl font-bold">{peers.filter((p) => p.status === "connected").length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Avg Latency</p>
              <p className="text-3xl font-bold">
                {Math.round(peers.reduce((acc, p) => acc + p.latency, 0) / peers.length)}ms
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Gossip Connections</p>
              <p className="text-3xl font-bold">{pnode.peers}</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Peer Connections</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {peers.map((peer) => (
                <div key={peer.id} className="flex items-center justify-between rounded-lg bg-secondary p-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        peer.status === "connected" ? "bg-success" : "bg-destructive"
                      }`}
                    />
                    <span className="font-mono text-sm">{peer.id}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{peer.latency}ms</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="raw">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Raw pRPC Response</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="overflow-auto rounded-lg bg-secondary p-4 text-sm">
              <code className="text-foreground">{JSON.stringify(pnode, null, 2)}</code>
            </pre>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}

function MetricRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={`text-sm font-medium ${mono ? "font-mono" : ""}`}>{value}</span>
    </div>
  )
}
