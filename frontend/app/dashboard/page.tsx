"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, FolderOpen, Loader2, Calendar } from "lucide-react"
import type { Project } from "@/types"
import { useLanguage } from "@/lib/i18n/language-context"

export default function DashboardPage() {
  const { t } = useLanguage()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [formData, setFormData] = useState({ name: "", description: "" })

  useEffect(() => {
    loadProjects()
  }, [])

  async function loadProjects() {
    setLoading(true)
    const { getProjects } = await import("@/lib/api/projects")
    const data = await getProjects()
    setProjects(data)
    setLoading(false)
  }

  async function handleCreateProject(e: React.FormEvent) {
    e.preventDefault()
    setCreating(true)

    try {
      const { createProject } = await import("@/lib/api/projects")
      const newProject = await createProject(formData.name, formData.description)
      setProjects([...projects, newProject])
      setFormData({ name: "", description: "" })
      setDialogOpen(false)
    } catch (error) {
      console.error("Failed to create project:", error)
    } finally {
      setCreating(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/3 to-chart-2/5">
      <Header />

      <main className="container mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-10">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground tracking-tight">{t("myProjects")}</h1>
            <p className="text-lg text-muted-foreground">Gérez et organisez tous vos projets de design</p>
          </div>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="shadow-lg h-12 px-6 bg-gradient-to-r from-primary to-chart-1">
                <Plus className="mr-2 h-5 w-5" />
                {t("createProject")}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("createProject")}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreateProject} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="project-name">{t("projectName")}</Label>
                  <Input
                    id="project-name"
                    placeholder="Mobile App UI"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    disabled={creating}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="project-description">{t("projectDescription")}</Label>
                  <Textarea
                    id="project-description"
                    placeholder={t("projectDescription")}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    disabled={creating}
                    rows={3}
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)} disabled={creating}>
                    {t("cancel")}
                  </Button>
                  <Button type="submit" disabled={creating}>
                    {creating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {t("create")}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-32">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        ) : projects.length === 0 ? (
          <Card className="border-2 border-dashed bg-card/50 backdrop-blur">
            <CardContent className="flex flex-col items-center justify-center py-20">
              <div className="h-20 w-20 bg-gradient-to-br from-accent/20 to-chart-3/20 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <FolderOpen className="h-10 w-10 text-accent" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-3">{t("noDesigns")}</h3>
              <p className="text-muted-foreground text-lg mb-6 text-center max-w-md">
                Créez votre premier projet pour commencer à collaborer
              </p>
              <Button onClick={() => setDialogOpen(true)} size="lg" className="shadow-lg">
                <Plus className="mr-2 h-5 w-5" />
                {t("createProject")}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Link key={project.id} href={`/project/${project.id}`}>
                <Card className="hover:shadow-2xl transition-all duration-300 cursor-pointer h-full border-border bg-card hover:scale-[1.03] hover:border-primary/50 group">
                  <CardHeader className="space-y-4">
                    <CardTitle className="flex items-start justify-between gap-4">
                      <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {project.name}
                      </span>
                      <div className="h-12 w-12 bg-gradient-to-br from-primary/10 to-chart-1/10 group-hover:from-primary/20 group-hover:to-chart-1/20 rounded-xl flex items-center justify-center transition-colors shadow-sm">
                        <FolderOpen className="h-6 w-6 text-primary flex-shrink-0" />
                      </div>
                    </CardTitle>
                    <CardDescription className="line-clamp-2 text-base leading-relaxed">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm text-muted-foreground bg-muted/50 rounded-lg px-3 py-2">
                      <Calendar className="h-4 w-4 mr-2 text-primary" />
                      Mis à jour le {new Date(project.updatedAt).toLocaleDateString("fr-FR")}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
