"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Copy, Check } from "lucide-react"
import type { DesignSpecs } from "@/types"
import { useToast } from "@/hooks/use-toast"

interface InspectPanelProps {
  specs: DesignSpecs
  onExportTokens?: () => void
}

export function InspectPanel({ specs, onExportTokens }: InspectPanelProps) {
  const { toast } = useToast()
  const [copiedItem, setCopiedItem] = useState<string | null>(null)

  const copyToClipboard = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedItem(label)
    toast({
      title: "Copied to clipboard",
      description: `${label} copied successfully`,
    })
    setTimeout(() => setCopiedItem(null), 2000)
  }

  const generateCSS = () => {
    return `.element {
  color: ${specs.colors[0]};
  background: ${specs.colors[1]};
  font-family: ${specs.typography[0].split(" ")[0]};
  padding: ${specs.spacing[3]};
  border: ${specs.borders?.[0] || "none"};
  box-shadow: ${specs.shadows?.[0] || "none"};
}`
  }

  return (
    <div className="h-full flex flex-col bg-white border-l border-border">
      <div className="p-4 border-b border-border">
        <h2 className="font-semibold text-text mb-2">Inspect</h2>
        <p className="text-sm text-text-secondary">Click on elements to view their properties</p>
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-4">
        <Tabs defaultValue="colors" className="w-full">
          <TabsList className="w-full">
            <TabsTrigger value="colors" className="flex-1">
              Colors
            </TabsTrigger>
            <TabsTrigger value="typography" className="flex-1">
              Type
            </TabsTrigger>
            <TabsTrigger value="spacing" className="flex-1">
              Space
            </TabsTrigger>
          </TabsList>

          <TabsContent value="colors" className="space-y-3 mt-4">
            {specs.colors.map((color, index) => (
              <Card key={index}>
                <CardContent className="p-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md border border-border" style={{ backgroundColor: color }} />
                    <span className="font-mono text-sm text-text">{color}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(color, "Color")}
                    className="h-8 w-8 p-0"
                  >
                    {copiedItem === "Color" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="typography" className="space-y-3 mt-4">
            {specs.typography.map((font, index) => (
              <Card key={index}>
                <CardContent className="p-3 flex items-center justify-between">
                  <span className="text-sm text-text">{font}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(font, "Typography")}
                    className="h-8 w-8 p-0"
                  >
                    {copiedItem === "Typography" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="spacing" className="space-y-3 mt-4">
            {specs.spacing.map((space, index) => (
              <Card key={index}>
                <CardContent className="p-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center">
                      <div className="bg-primary rounded-sm" style={{ width: space, height: space }} />
                    </div>
                    <span className="font-mono text-sm text-text">{space}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(space, "Spacing")}
                    className="h-8 w-8 p-0"
                  >
                    {copiedItem === "Spacing" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        {specs.borders && specs.borders.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Borders</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {specs.borders.map((border, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">{border}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(border, "Border")}
                    className="h-8 w-8 p-0"
                  >
                    {copiedItem === "Border" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {specs.shadows && specs.shadows.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Shadows</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {specs.shadows.map((shadow, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary text-xs">{shadow}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(shadow, "Shadow")}
                    className="h-8 w-8 p-0"
                  >
                    {copiedItem === "Shadow" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>

      <div className="p-4 border-t border-border space-y-2">
        <Button
          variant="outline"
          className="w-full bg-transparent"
          onClick={() => copyToClipboard(generateCSS(), "CSS")}
        >
          <Copy className="mr-2 h-4 w-4" />
          Copy CSS
        </Button>
        {onExportTokens && (
          <Button className="w-full" onClick={onExportTokens}>
            Export Tokens
          </Button>
        )}
      </div>
    </div>
  )
}
