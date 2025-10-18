"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react"

interface CanvasViewerProps {
  imageUrl: string
  designName: string
  onElementClick?: (x: number, y: number) => void
}

export function CanvasViewer({ imageUrl, designName, onElementClick }: CanvasViewerProps) {
  const [zoom, setZoom] = useState(100)

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 25, 200))
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 25, 50))
  const handleFitToScreen = () => setZoom(100)

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onElementClick) return

    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100

    onElementClick(x, y)
  }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="flex items-center justify-between p-4 bg-white border-b border-border">
        <h2 className="font-semibold text-text">{designName}</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleZoomOut} disabled={zoom <= 50}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-sm text-text-secondary min-w-[60px] text-center">{zoom}%</span>
          <Button variant="outline" size="sm" onClick={handleZoomIn} disabled={zoom >= 200}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={handleFitToScreen}>
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-8 flex items-center justify-center">
        <div
          className="relative bg-white shadow-lg rounded-lg overflow-hidden cursor-crosshair transition-transform"
          style={{ transform: `scale(${zoom / 100})` }}
          onClick={handleCanvasClick}
        >
          <img src={imageUrl || "/placeholder.svg"} alt={designName} className="max-w-full h-auto" />
        </div>
      </div>
    </div>
  )
}
