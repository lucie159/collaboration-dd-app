"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, FileImage, Loader2, ExternalLink, ChevronLeft, Palette } from "lucide-react"
import type { Project, Design } from "@/types"
import { useToast } from "@/hooks/use-toast"

export default function ProjectPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { toast } = useToast()
  const [project, setProject] = useState<Project | null>(null)
  const [designs, setDesigns] = useState<Design[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [importing, setImporting] = useState(false)
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [figmaDialogOpen, setFigmaDialogOpen] = useState(false)
  const [figmaUrl, setFigmaUrl] = useState("")

  useEffect(() => {
    loadProjectData()
  }, [params.id])

  async function loadProjectData() {
    setLoading(true)
    const { getProject } = await import("@/lib/api/projects")
    const { getDesigns } = await import("@/lib/api/designs")

    const [projectData, designsData] = await Promise.all([getProject(params.id), getDesigns(params.id)])

    setProject(projectData)
    setDesigns(designsData)
    setLoading(false)
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const { uploadDesign } = await import("@/lib/api/designs")
      const newDesign = await uploadDesign(params.id, file)
      setDesigns([...designs, newDesign])
      setUploadDialogOpen(false)
      toast({
        title: "Design uploaded",
        description: "Your design has been uploaded successfully",
      })
    } catch (error) {
      toast({
        title: "Upload failed",
        description: "Failed to upload design. Please try again.",
        variant: "destructive",
      })
    } finally {
      setUploading(false)
    }
  }

  async function handleFigmaImport(e: React.FormEvent) {
    e.preventDefault()
    setImporting(true)

    try {
      const { importFromFigma } = await import("@/lib/api/designs")
      const newDesign = await importFromFigma(params.id, figmaUrl)
      setDesigns([...designs, newDesign])
      setFigmaUrl("")
      setFigmaDialogOpen(false)
      toast({
        title: "Figma import successful",
        description: "Your Figma design has been imported",
      })
    } catch (error) {
      toast({
        title: "Import failed",
        description: "Failed to import from Figma. Please try again.",
        variant: "destructive",
      })
    } finally {
      setImporting(false)
    }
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

  if (!project) {
    return (
      <div className="min-h-screen bg-surface">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Project not found</h1>
          <Button onClick={() => router.push("/dashboard")}>Back to Dashboard</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/3 to-chart-2/5">
      <Header />

      <main className="container mx-auto px-4 py-10">
        <div className="mb-8">
          <Link href="/dashboard">
            <Button variant="ghost" size="lg" className="mb-6 hover:bg-primary/10">
              <ChevronLeft className="mr-2 h-5 w-5" />
              Retour aux projets
            </Button>
          </Link>

          <div className="flex items-start justify-between gap-6">
            <div className="space-y-3">
              <h1 className="text-4xl font-bold text-foreground tracking-tight">{project.name}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">{project.description}</p>
            </div>

            <Link href={`/project/${params.id}/tokens`}>
              <Button
                variant="outline"
                size="lg"
                className="border-2 hover:border-primary hover:bg-primary/5 bg-transparent"
              >
                <Palette className="mr-2 h-5 w-5" />
                Design Tokens
              </Button>
            </Link>
          </div>
        </div>

        <Tabs defaultValue="designs" className="space-y-8">
          <TabsList className="bg-muted/50 p-1.5">
            <TabsTrigger value="designs" className="text-base px-6">
              Designs
            </TabsTrigger>
            <TabsTrigger value="upload" className="text-base px-6">
              Télécharger
            </TabsTrigger>
          </TabsList>

          <TabsContent value="designs" className="space-y-6">
            {designs.length === 0 ? (
              <Card className="border-2 border-dashed bg-card/50">
                <CardContent className="flex flex-col items-center justify-center py-20">
                  <div className="h-20 w-20 bg-gradient-to-br from-primary/20 to-chart-1/20 rounded-2xl flex items-center justify-center mb-6">
                    <FileImage className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-3">Aucun design</h3>
                  <p className="text-muted-foreground text-lg mb-6">Téléchargez ou importez votre premier design</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {designs.map((design) => (
                  <Link key={design.id} href={`/project/${params.id}/design/${design.id}`}>
                    <Card className="hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden group hover:scale-[1.03] border-border hover:border-primary/50">
                      <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 relative overflow-hidden">
                        <img
                          src={design.imageUrl || "/placeholder.svg?height=400&width=600"}
                          alt={design.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <CardContent className="p-5 space-y-2">
                        <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                          {design.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Créé le {new Date(design.createdAt).toLocaleDateString("fr-FR")}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="upload" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-8">
              <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
                <DialogTrigger asChild>
                  <Card className="hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 border-dashed hover:border-primary hover:bg-primary/5 group">
                    <CardContent className="flex flex-col items-center justify-center py-16">
                      <div className="h-16 w-16 bg-gradient-to-br from-primary/20 to-chart-1/20 group-hover:from-primary/30 group-hover:to-chart-1/30 rounded-2xl flex items-center justify-center mb-5 transition-colors">
                        <Upload className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2">Télécharger un Design</h3>
                      <p className="text-muted-foreground text-center">Images, PDFs ou fichiers de design</p>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Télécharger un Design File</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="file-upload">Sélectionnez le fichier</Label>
                      <Input
                        id="file-upload"
                        type="file"
                        accept="image/*,.pdf"
                        onChange={handleFileUpload}
                        disabled={uploading}
                      />
                    </div>
                    {uploading && (
                      <div className="flex items-center justify-center py-4">
                        <Loader2 className="h-6 w-6 animate-spin text-primary" />
                        <span className="ml-2 text-text-secondary">Téléchargement...</span>
                      </div>
                    )}
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog open={figmaDialogOpen} onOpenChange={setFigmaDialogOpen}>
                <DialogTrigger asChild>
                  <Card className="hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 border-dashed hover:border-chart-2 hover:bg-chart-2/5 group">
                    <CardContent className="flex flex-col items-center justify-center py-16">
                      <div className="h-16 w-16 bg-gradient-to-br from-chart-2/20 to-chart-3/20 group-hover:from-chart-2/30 group-hover:to-chart-3/30 rounded-2xl flex items-center justify-center mb-5 transition-colors">
                        <ExternalLink className="h-8 w-8 text-chart-2" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2">Importer depuis Figma</h3>
                      <p className="text-muted-foreground text-center">Connectez vos fichiers Figma</p>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Importer depuis Figma</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleFigmaImport} className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="figma-url">URL du fichier Figma</Label>
                      <Input
                        id="figma-url"
                        type="url"
                        placeholder="https://www.figma.com/file/..."
                        value={figmaUrl}
                        onChange={(e) => setFigmaUrl(e.target.value)}
                        required
                        disabled={importing}
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setFigmaDialogOpen(false)}
                        disabled={importing}
                      >
                        Annuler
                      </Button>
                      <Button type="submit" disabled={importing}>
                        {importing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Importer
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
