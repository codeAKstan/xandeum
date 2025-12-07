"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { StatsOverview } from "@/components/dashboard/stats-overview"
import { PNodesTable } from "@/components/dashboard/pnodes-table"
import { NetworkGrowthChart } from "@/components/charts/network-growth-chart"
import { StorageChart } from "@/components/charts/storage-chart"
import { usePNodes, useNetworkOverview } from "@/hooks/use-pnodes"
import { ArrowRight, Activity, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const { pnodes, isLoading: isLoadingPNodes, refresh } = usePNodes()
  const { overview, isLoading: isLoadingOverview } = useNetworkOverview()
  const [lastUpdated] = useState(new Date())

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      <Header />

      <main className="relative isolate">
        {/* Hero Section */}
        <div className="relative overflow-hidden pt-14 pb-16 sm:pb-24">
          <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
            <div
              className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary to-accent opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
              style={{
                clipPath:
                  "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
              }}
            />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="animate-fade-in-up">
              <div className="mb-8 flex items-center gap-2 text-sm font-medium text-primary">
                <span className="flex h-6 items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary ring-1 ring-inset ring-primary/20">
                  <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                  Live Network Stats
                </span>
                <span className="h-1 w-1 rounded-full bg-primary/50" />
                <span className="text-muted-foreground">Updated just now</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                <span className="block text-foreground">Xandeum Network</span>
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Analytics Dashboard
                </span>
              </h1>

              <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl">
                Real-time insights into the decentralized storage network. Monitor node performance, storage capacity, and network growth with precision.
              </p>

              <div className="mt-8 flex items-center gap-4">
                <Button className="h-12 rounded-full px-8 text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:scale-105">
                  View Nodes <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" className="h-12 rounded-full px-8 border-primary/20 backdrop-blur-sm transition-colors hover:bg-primary/5 hover:border-primary/50">
                  Documentation
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {/* Stats Overview */}
            <section aria-labelledby="overview-heading" className="relative">
              <div className="absolute inset-0 -z-10 translate-y-10 bg-primary/5 blur-3xl opacity-50 rounded-full" />
              <div className="flex items-center gap-2 mb-6">
                <Activity className="h-5 w-5 text-primary" />
                <h2 id="overview-heading" className="text-xl font-semibold tracking-tight">Network Overview</h2>
              </div>
              <StatsOverview overview={overview} isLoading={isLoadingOverview} />
            </section>

            {/* Charts Row */}
            <div className="grid gap-6 lg:grid-cols-2">
              <NetworkGrowthChart overview={overview} isLoading={isLoadingOverview} />
              <StorageChart overview={overview} isLoading={isLoadingOverview} />
            </div>

            {/* Nodes Table */}
            <section aria-labelledby="nodes-heading">
              <div className="mb-6">
                <h2 id="nodes-heading" className="text-xl font-semibold tracking-tight">Active pNodes</h2>
                <p className="text-sm text-muted-foreground">List of all participating nodes in the network</p>
              </div>
              <div className="rounded-xl border border-border/50 bg-card/50 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-primary/20 hover:shadow-md hover:shadow-primary/5">
                <PNodesTable pnodes={pnodes} isLoading={isLoadingPNodes} onRefresh={refresh} lastUpdated={lastUpdated} />
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
