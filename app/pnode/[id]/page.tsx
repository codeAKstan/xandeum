"use client"

import { use } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { PNodeHeader } from "@/components/pnode/pnode-header"
import { PNodeTabs } from "@/components/pnode/pnode-tabs"
import { usePNode, usePNodeHistory } from "@/hooks/use-pnodes"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

interface PageProps {
  params: Promise<{ id: string }>
}

export default function PNodeDetailPage({ params }: PageProps) {
  const { id } = use(params)
  const router = useRouter()
  const { pnode, isLoading } = usePNode(id)
  const { history, isLoading: isLoadingHistory } = usePNodeHistory(id)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          className="mb-6 gap-2 text-muted-foreground hover:text-foreground"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>

        <div className="space-y-6">
          <PNodeHeader pnode={pnode} isLoading={isLoading} />
          <PNodeTabs pnode={pnode} history={history} isLoadingHistory={isLoadingHistory} />
        </div>
      </main>
    </div>
  )
}
