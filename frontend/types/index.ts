export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface Project {
  id: string
  name: string
  description: string
  createdAt: string
  updatedAt: string
}

export interface Design {
  id: string
  projectId: string
  name: string
  imageUrl: string
  createdAt: string
}

export interface DesignSpecs {
  colors: string[]
  typography: string[]
  spacing: string[]
  borders?: string[]
  shadows?: string[]
}

export interface DesignDetails {
  id: string
  name: string
  imageUrl: string
  specs: DesignSpecs
}

export interface ChatMessage {
  id: number
  user: string
  text: string
  timestamp: string
}

export interface Comment {
  id: number
  designId: string
  user: string
  text: string
  x: number
  y: number
  timestamp: string
}

export interface DesignTokens {
  colors: Record<string, string>
  spacing: Record<string, string>
  typography: Record<string, string>
  borderRadius?: Record<string, string>
  shadows?: Record<string, string>
}
