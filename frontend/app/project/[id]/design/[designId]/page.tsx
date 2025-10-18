"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { CanvasViewer } from "@/components/canvas-viewer"
import { InspectPanel } from "@/components/inspect-panel"
import { DesignSidebar } from "@/components/design-sidebar"
import { ChatPanel } from "@/components/chat-panel"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Loader2 } from "lucide-react"
import type { Design, DesignDetails } from "@/types"

export default function DesignViewerPage({
  params,
}: {
  params: { id: string; designId: string }
}) {
  const router = useRouter()
  const [designs, setDesigns] = useState<Design[]>([])
  const [designDetails, setDesignDetails] = useState<DesignDetails | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDesignData()
  }, [params.designId])

  async function loadDesignData() {
    setLoading(true)
    const { getDesigns, getDesignDetails } = await import("@/lib/api/designs")

    const [designsData, detailsData] = await Promise.all([getDesigns(params.id), getDesignDetails(params.designId)])

    setDesigns(designsData)
    setDesignDetails(detailsData)
    setLoading(false)
  }

  const handleElementClick = (x: number, y: number) => {
    console.log("[v0] Element clicked at:", { x, y })
    // In a real app, this would highlight the element and show its specific properties
  }

  const handleExportTokens = () => {
    router.push(`/project/${params.id}/tokens`)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-surface">
        <Header />
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    )
  }

  if (!designDetails) {
    return (
      <div className="min-h-screen bg-surface">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Design not found</h1>
          <Button onClick={() => router.push(`/project/${params.id}`)}>Back to Project</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Header />

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white border-b border-border px-4 py-2">
          <Button variant="ghost" size="sm" onClick={() => router.push(`/project/${params.id}`)}>
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Project
          </Button>
        </div>

        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 flex overflow-hidden">
            <DesignSidebar designs={designs} projectId={params.id} currentDesignId={params.designId} />

            <div className="flex-1 flex overflow-hidden">
              <div className="flex-1">
                <CanvasViewer
                  imageUrl={designDetails.imageUrl}
                  designName={designDetails.name}
                  onElementClick={handleElementClick}
                />
              </div>

              <div className="w-80">
                <InspectPanel specs={designDetails.specs} onExportTokens={handleExportTokens} />
              </div>
            </div>
          </div>

          <ChatPanel designId={params.designId} />
        </div>
      </div>
    </div>
  )
}
