import type { User } from "@/types"

// Mock user storage
let currentUser: User | null = null

export async function login(email: string, password: string): Promise<User> {
  await new Promise((r) => setTimeout(r, 500))

  // Mock validation
  if (!email || !password) {
    throw new Error("Email and password are required")
  }

  const user: User = {
    id: "1",
    name: email.split("@")[0],
    email,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
  }

  currentUser = user
  return user
}

export async function register(name: string, email: string, password: string): Promise<User> {
  await new Promise((r) => setTimeout(r, 500))

  if (!name || !email || !password) {
    throw new Error("All fields are required")
  }

  const user: User = {
    id: Date.now().toString(),
    name,
    email,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
  }

  currentUser = user
  return user
}

export async function logout(): Promise<void> {
  await new Promise((r) => setTimeout(r, 300))
  currentUser = null
}

export async function getCurrentUser(): Promise<User | null> {
  await new Promise((r) => setTimeout(r, 200))
  return currentUser
}
