"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeft, Copy, Download, Check, Loader2 } from "lucide-react"
import type { DesignTokens, Project } from "@/types"
import { useToast } from "@/hooks/use-toast"

export default function TokensPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { toast } = useToast()
  const [project, setProject] = useState<Project | null>(null)
  const [tokens, setTokens] = useState<DesignTokens | null>(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    loadTokens()
  }, [params.id])

  async function loadTokens() {
    setLoading(true)
    const { getProject } = await import("@/lib/api/projects")
    const { getTokens } = await import("@/lib/api/tokens")

    const [projectData, tokensData] = await Promise.all([getProject(params.id), getTokens(params.id)])

    setProject(projectData)
    setTokens(tokensData)
    setLoading(false)
  }

  async function copyToClipboard(text: string, format: string) {
    await navigator.clipboard.writeText(text)
    setCopied(format)
    toast({
      title: "Copied to clipboard",
      description: `${format} tokens copied successfully`,
    })
    setTimeout(() => setCopied(null), 2000)
  }

  async function downloadTokens(content: string, filename: string) {
    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    toast({
      title: "Download started",
      description: `${filename} is being downloaded`,
    })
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

  if (!tokens || !project) {
    return (
      <div className="min-h-screen bg-surface">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Tokens not found</h1>
          <Button onClick={() => router.push("/dashboard")}>Back to Dashboard</Button>
        </div>
      </div>
    )
  }

  const { tokensToJSON, tokensToCSS, tokensToTailwind } = require("@/lib/api/tokens")
  const jsonTokens = tokensToJSON(tokens)
  const cssTokens = tokensToCSS(tokens)
  const tailwindTokens = tokensToTailwind(tokens)

  return (
    <div className="min-h-screen bg-surface">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <Button variant="ghost" size="sm" className="mb-4" onClick={() => router.push(`/project/${params.id}`)}>
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Project
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">Design Tokens</h1>
          <p className="text-text-secondary">Export your design system tokens in multiple formats</p>
        </div>

        <Tabs defaultValue="json" className="space-y-6">
          <TabsList>
            <TabsTrigger value="json">JSON</TabsTrigger>
            <TabsTrigger value="css">CSS Variables</TabsTrigger>
            <TabsTrigger value="tailwind">Tailwind Config</TabsTrigger>
          </TabsList>

          <TabsContent value="json">
            <Card>
              <CardHeader>
                <CardTitle>JSON Format</CardTitle>
                <CardDescription>Use these tokens in your JavaScript/TypeScript projects</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-auto max-h-96 text-sm">
                  <code>{jsonTokens}</code>
                </pre>
                <div className="flex gap-2">
                  <Button onClick={() => copyToClipboard(jsonTokens, "JSON")} variant="outline">
                    {copied === "JSON" ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                    Copy JSON
                  </Button>
                  <Button onClick={() => downloadTokens(jsonTokens, "design-tokens.json")} variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="css">
            <Card>
              <CardHeader>
                <CardTitle>CSS Variables</CardTitle>
                <CardDescription>Use these CSS custom properties in your stylesheets</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-auto max-h-96 text-sm">
                  <code>{cssTokens}</code>
                </pre>
                <div className="flex gap-2">
                  <Button onClick={() => copyToClipboard(cssTokens, "CSS")} variant="outline">
                    {copied === "CSS" ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                    Copy CSS
                  </Button>
                  <Button onClick={() => downloadTokens(cssTokens, "design-tokens.css")} variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tailwind">
            <Card>
              <CardHeader>
                <CardTitle>Tailwind Configuration</CardTitle>
                <CardDescription>Add these tokens to your tailwind.config.js file</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-auto max-h-96 text-sm">
                  <code>{tailwindTokens}</code>
                </pre>
                <div className="flex gap-2">
                  <Button onClick={() => copyToClipboard(tailwindTokens, "Tailwind")} variant="outline">
                    {copied === "Tailwind" ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                    Copy Config
                  </Button>
                  <Button onClick={() => downloadTokens(tailwindTokens, "tailwind.config.js")} variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Token Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-text mb-3">Colors</h3>
                <div className="space-y-2">
                  {Object.entries(tokens.colors).map(([key, value]) => (
                    <div key={key} className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded border border-border" style={{ backgroundColor: value }} />
                      <span className="text-sm text-text-secondary">{key}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-text mb-3">Spacing</h3>
                <div className="space-y-2">
                  {Object.entries(tokens.spacing).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">{key}</span>
                      <span className="text-sm font-mono text-text">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-text mb-3">Typography</h3>
                <div className="space-y-2">
                  {Object.entries(tokens.typography).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">{key}</span>
                      <span className="text-sm font-mono text-text">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
