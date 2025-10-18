import type { Design, DesignDetails } from "@/types"

const mockDesigns: Record<string, Design[]> = {
  "1": [
    {
      id: "1",
      projectId: "1",
      name: "Login Screen",
      imageUrl: "/modern-mobile-login-screen-with-email-and-password.jpg",
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      projectId: "1",
      name: "Dashboard UI",
      imageUrl: "/mobile-dashboard-with-cards-and-statistics.jpg",
      createdAt: "2024-01-16",
    },
    {
      id: "3",
      projectId: "1",
      name: "Profile Screen",
      imageUrl: "/user-profile-screen-with-avatar-and-settings.jpg",
      createdAt: "2024-01-17",
    },
  ],
  "2": [
    {
      id: "4",
      projectId: "2",
      name: "Hero Section",
      imageUrl: "/landing-page-hero-section-with-gradient-background.jpg",
      createdAt: "2024-01-10",
    },
    {
      id: "5",
      projectId: "2",
      name: "Features Grid",
      imageUrl: "/features-section-with-icon-grid-layout.jpg",
      createdAt: "2024-01-11",
    },
  ],
  "3": [
    {
      id: "6",
      projectId: "3",
      name: "Analytics Overview",
      imageUrl: "/analytics-dashboard.png",
      createdAt: "2024-01-05",
    },
  ],
}

export async function getDesigns(projectId: string): Promise<Design[]> {
  await new Promise((r) => setTimeout(r, 500))
  return mockDesigns[projectId] || []
}

export async function getDesignDetails(designId: string): Promise<DesignDetails | null> {
  await new Promise((r) => setTimeout(r, 500))

  // Find the design across all projects
  let design: Design | undefined
  for (const designs of Object.values(mockDesigns)) {
    design = designs.find((d) => d.id === designId)
    if (design) break
  }

  if (!design) return null

  return {
    id: design.id,
    name: design.name,
    imageUrl: design.imageUrl,
    specs: {
      colors: ["#0B5FFF", "#FFFFFF", "#E5E7EB", "#111827", "#F3F4F6"],
      typography: [
        "Inter 14px Regular",
        "Inter 16px Regular",
        "Inter 18px Medium",
        "Inter 24px Bold",
        "Inter 32px Bold",
      ],
      spacing: ["4px", "8px", "12px", "16px", "24px", "32px", "48px"],
      borders: ["1px solid #E5E7EB", "2px solid #0B5FFF"],
      shadows: ["0 1px 3px rgba(0,0,0,0.1)", "0 4px 6px rgba(0,0,0,0.1)", "0 10px 15px rgba(0,0,0,0.1)"],
    },
  }
}

export async function uploadDesign(projectId: string, file: File): Promise<Design> {
  await new Promise((r) => setTimeout(r, 1000))

  const newDesign: Design = {
    id: Date.now().toString(),
    projectId,
    name: file.name.replace(/\.[^/.]+$/, ""),
    imageUrl: URL.createObjectURL(file),
    createdAt: new Date().toISOString().split("T")[0],
  }

  if (!mockDesigns[projectId]) {
    mockDesigns[projectId] = []
  }
  mockDesigns[projectId].push(newDesign)

  return newDesign
}

export async function importFromFigma(projectId: string, figmaUrl: string): Promise<Design> {
  await new Promise((r) => setTimeout(r, 1500))

  const newDesign: Design = {
    id: Date.now().toString(),
    projectId,
    name: "Imported from Figma",
    imageUrl: "/figma-design-import-preview.jpg",
    createdAt: new Date().toISOString().split("T")[0],
  }

  if (!mockDesigns[projectId]) {
    mockDesigns[projectId] = []
  }
  mockDesigns[projectId].push(newDesign)

  return newDesign
}
