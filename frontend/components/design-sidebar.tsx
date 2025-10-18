"use client"

import Link from "next/link"
import { FileImage } from "lucide-react"
import type { Design } from "@/types"
import { cn } from "@/lib/utils"

interface DesignSidebarProps {
  designs: Design[]
  projectId: string
  currentDesignId: string
}

export function DesignSidebar({ designs, projectId, currentDesignId }: DesignSidebarProps) {
  return (
    <div className="w-64 bg-white border-r border-border flex flex-col">
      <div className="p-4 border-b border-border">
        <h2 className="font-semibold text-text">Designs</h2>
        <p className="text-xs text-text-secondary mt-1">{designs.length} files</p>
      </div>

      <div className="flex-1 overflow-auto">
        {designs.map((design) => (
          <Link key={design.id} href={`/project/${projectId}/design/${design.id}`}>
            <div
              className={cn(
                "p-3 border-b border-border hover:bg-surface transition-colors cursor-pointer",
                currentDesignId === design.id && "bg-primary/5 border-l-2 border-l-primary",
              )}
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-gray-100 rounded flex-shrink-0 overflow-hidden">
                  <img
                    src={design.imageUrl || "/placeholder.svg"}
                    alt={design.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm text-text truncate">{design.name}</h3>
                  <p className="text-xs text-text-secondary mt-1">{new Date(design.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}

        {designs.length === 0 && (
          <div className="p-8 text-center">
            <FileImage className="h-8 w-8 text-text-muted mx-auto mb-2" />
            <p className="text-sm text-text-secondary">No designs yet</p>
          </div>
        )}
      </div>
    </div>
  )
}
