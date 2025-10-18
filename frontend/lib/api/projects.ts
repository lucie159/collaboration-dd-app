import type { Project } from "@/types"

const mockProjects: Project[] = [
  {
    id: "1",
    name: "Mobile App UI",
    description: "Figma prototype for iOS app with modern design system",
    createdAt: "2024-01-15",
    updatedAt: "2024-01-20",
  },
  {
    id: "2",
    name: "Landing Page",
    description: "Marketing site for DesignSync with hero section and features",
    createdAt: "2024-01-10",
    updatedAt: "2024-01-18",
  },
  {
    id: "3",
    name: "Dashboard Redesign",
    description: "Analytics dashboard with charts and data visualization",
    createdAt: "2024-01-05",
    updatedAt: "2024-01-22",
  },
]

export async function getProjects(): Promise<Project[]> {
  await new Promise((r) => setTimeout(r, 500))
  return mockProjects
}

export async function getProject(id: string): Promise<Project | null> {
  await new Promise((r) => setTimeout(r, 400))
  return mockProjects.find((p) => p.id === id) || null
}

export async function createProject(name: string, description: string): Promise<Project> {
  await new Promise((r) => setTimeout(r, 600))
  const newProject: Project = {
    id: Date.now().toString(),
    name,
    description,
    createdAt: new Date().toISOString().split("T")[0],
    updatedAt: new Date().toISOString().split("T")[0],
  }
  mockProjects.push(newProject)
  return newProject
}
