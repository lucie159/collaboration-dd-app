import type { ChatMessage, Comment } from "@/types"

const messages: Record<string, ChatMessage[]> = {
  "1": [
    {
      id: 1,
      user: "Alice (Designer)",
      text: "Can we adjust the button padding to match our design system?",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
    },
    {
      id: 2,
      user: "Ben (Developer)",
      text: "Sure, I'll apply the 16px token from our spacing scale.",
      timestamp: new Date(Date.now() - 3000000).toISOString(),
    },
    {
      id: 3,
      user: "Alice (Designer)",
      text: "Perfect! Also, the primary color looks slightly off.",
      timestamp: new Date(Date.now() - 1800000).toISOString(),
    },
  ],
}

const comments: Comment[] = []

export async function getMessages(designId: string): Promise<ChatMessage[]> {
  await new Promise((r) => setTimeout(r, 300))
  return messages[designId] || []
}

export async function sendMessage(designId: string, text: string, user = "You"): Promise<ChatMessage> {
  await new Promise((r) => setTimeout(r, 300))

  const newMsg: ChatMessage = {
    id: Date.now(),
    user,
    text,
    timestamp: new Date().toISOString(),
  }

  if (!messages[designId]) {
    messages[designId] = []
  }
  messages[designId].push(newMsg)

  return newMsg
}

export async function getComments(designId: string): Promise<Comment[]> {
  await new Promise((r) => setTimeout(r, 300))
  return comments.filter((c) => c.designId === designId)
}

export async function addComment(designId: string, text: string, x: number, y: number, user = "You"): Promise<Comment> {
  await new Promise((r) => setTimeout(r, 300))

  const newComment: Comment = {
    id: Date.now(),
    designId,
    user,
    text,
    x,
    y,
    timestamp: new Date().toISOString(),
  }

  comments.push(newComment)
  return newComment
}
