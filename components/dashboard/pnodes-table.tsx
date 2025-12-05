"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StatusBadge } from "@/components/ui/status-badge"
import { CopyButton } from "@/components/ui/copy-button"
import { SkeletonTable } from "@/components/ui/skeleton-card"
import { EmptyState } from "@/components/ui/empty-state"
import type { PNode } from "@/lib/types"
import { ArrowUpDown, ChevronLeft, ChevronRight, Download, RefreshCw, Search, Server } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { toast } from "sonner"

interface PNodesTableProps {
  pnodes: PNode[] | undefined
  isLoading: boolean
  onRefresh: () => void
  lastUpdated: Date
}

type SortField = "perfScore" | "storage" | "stake" | "lastHeartbeat" | "uptime"
type SortDirection = "asc" | "desc"

export function PNodesTable({ pnodes, isLoading, onRefresh, lastUpdated }: PNodesTableProps) {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [countryFilter, setCountryFilter] = useState<string>("all")
  const [minPerfScore, setMinPerfScore] = useState<string>("")
  const [sortField, setSortField] = useState<SortField>("perfScore")
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const countries = useMemo(() => {
    if (!pnodes) return []
    return [...new Set(pnodes.map((n) => n.location.country))].sort()
  }, [pnodes])

  const filteredAndSortedNodes = useMemo(() => {
    if (!pnodes) return []

    let result = [...pnodes]

    // Apply search
    if (search) {
      const searchLower = search.toLowerCase()
      result = result.filter(
        (node) =>
          node.id.toLowerCase().includes(searchLower) ||
          node.location.country.toLowerCase().includes(searchLower) ||
          node.location.city.toLowerCase().includes(searchLower),
      )
    }

    // Apply status filter
    if (statusFilter !== "all") {
      result = result.filter((node) => node.status === statusFilter)
    }

    // Apply country filter
    if (countryFilter !== "all") {
      result = result.filter((node) => node.location.country === countryFilter)
    }

    // Apply min perf score filter
    if (minPerfScore) {
      const minScore = Number.parseFloat(minPerfScore)
      if (!isNaN(minScore)) {
        result = result.filter((node) => node.perfScore >= minScore)
      }
    }

    // Apply sorting
    result.sort((a, b) => {
      let comparison = 0
      switch (sortField) {
        case "perfScore":
          comparison = a.perfScore - b.perfScore
          break
        case "storage":
          comparison = a.storage - b.storage
          break
        case "stake":
          comparison = a.stake - b.stake
          break
        case "uptime":
          comparison = a.uptime - b.uptime
          break
        case "lastHeartbeat":
          comparison = new Date(a.lastHeartbeat).getTime() - new Date(b.lastHeartbeat).getTime()
          break
      }
      return sortDirection === "asc" ? comparison : -comparison
    })

    return result
  }, [pnodes, search, statusFilter, countryFilter, minPerfScore, sortField, sortDirection])

  const paginatedNodes = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredAndSortedNodes.slice(start, start + itemsPerPage)
  }, [filteredAndSortedNodes, currentPage])

  const totalPages = Math.ceil(filteredAndSortedNodes.length / itemsPerPage)

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("desc")
    }
  }

  const exportToCSV = () => {
    if (!filteredAndSortedNodes.length) return

    const headers = [
      "ID",
      "Status",
      "Perf Score",
      "Storage (GB)",
      "Stake (XAND)",
      "Uptime (%)",
      "Country",
      "Last Heartbeat",
    ]
    const rows = filteredAndSortedNodes.map((node) => [
      node.id,
      node.status,
      node.perfScore,
      node.storage,
      node.stake,
      node.uptime.toFixed(2),
      node.location.country,
      node.lastHeartbeat,
    ])

    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `pnodes-export-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
    toast.success("Exported to CSV")
  }

  if (isLoading) {
    return <SkeletonTable />
  }

  return (
    <Card>
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <CardTitle className="text-xl">pNodes</CardTitle>
            <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
              {filteredAndSortedNodes.length} nodes
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Last updated: {formatDistanceToNow(lastUpdated, { addSuffix: true })}</span>
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onRefresh}>
              <RefreshCw className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-4 flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by ID, country, city..."
              className="pl-9"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setCurrentPage(1)
              }}
            />
          </div>
          <Select
            value={statusFilter}
            onValueChange={(v) => {
              setStatusFilter(v)
              setCurrentPage(1)
            }}
          >
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="online">Online</SelectItem>
              <SelectItem value="offline">Offline</SelectItem>
              <SelectItem value="degraded">Degraded</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={countryFilter}
            onValueChange={(v) => {
              setCountryFilter(v)
              setCurrentPage(1)
            }}
          >
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Countries</SelectItem>
              {countries.map((country) => (
                <SelectItem key={country} value={country}>
                  {country}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            type="number"
            placeholder="Min Perf Score"
            className="w-[140px]"
            min={0}
            max={1}
            step={0.01}
            value={minPerfScore}
            onChange={(e) => {
              setMinPerfScore(e.target.value)
              setCurrentPage(1)
            }}
          />
          <Button variant="outline" size="icon" onClick={exportToCSV}>
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {filteredAndSortedNodes.length === 0 ? (
          <EmptyState
            icon={Server}
            title="No pNodes found"
            description="No pNodes match your current filters. Try adjusting your search criteria."
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-[200px]">pNode ID</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="-ml-3 h-8 font-medium"
                        onClick={() => handleSort("perfScore")}
                      >
                        Perf Score
                        <ArrowUpDown className="ml-1 h-3.5 w-3.5" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="-ml-3 h-8 font-medium"
                        onClick={() => handleSort("storage")}
                      >
                        Storage
                        <ArrowUpDown className="ml-1 h-3.5 w-3.5" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="-ml-3 h-8 font-medium"
                        onClick={() => handleSort("stake")}
                      >
                        Stake
                        <ArrowUpDown className="ml-1 h-3.5 w-3.5" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="-ml-3 h-8 font-medium"
                        onClick={() => handleSort("lastHeartbeat")}
                      >
                        Last Heartbeat
                        <ArrowUpDown className="ml-1 h-3.5 w-3.5" />
                      </Button>
                    </TableHead>
                    <TableHead>Location</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedNodes.map((node) => (
                    <TableRow key={node.id} className="group cursor-pointer">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Link href={`/pnode/${node.id}`} className="font-mono text-sm text-primary hover:underline">
                            {node.id.slice(0, 16)}...
                          </Link>
                          <CopyButton value={node.id} />
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={node.status} size="sm" />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-secondary">
                            <div
                              className="h-full rounded-full bg-primary"
                              style={{ width: `${node.perfScore * 100}%` }}
                            />
                          </div>
                          <span className="text-sm tabular-nums">{(node.perfScore * 100).toFixed(0)}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="tabular-nums">{node.storage.toLocaleString()} GB</TableCell>
                      <TableCell className="tabular-nums">{node.stake.toLocaleString()} XAND</TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDistanceToNow(new Date(node.lastHeartbeat), { addSuffix: true })}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-sm">{node.location.city}</span>
                          <span className="text-xs text-muted-foreground">{node.location.country}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between border-t border-border px-4 py-3">
              <p className="text-sm text-muted-foreground">
                Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
                {Math.min(currentPage * itemsPerPage, filteredAndSortedNodes.length)} of {filteredAndSortedNodes.length}{" "}
                nodes
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 bg-transparent"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm tabular-nums">
                  {currentPage} / {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 bg-transparent"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
