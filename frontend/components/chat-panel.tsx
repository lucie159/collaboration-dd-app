"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Send, MessageSquare } from "lucide-react"
import type { ChatMessage } from "@/types"

interface ChatPanelProps {
  designId: string
}

export function ChatPanel({ designId }: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [sending, setSending] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    loadMessages()
  }, [designId])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  async function loadMessages() {
    const { getMessages } = await import("@/lib/api/chat")
    const data = await getMessages(designId)
    setMessages(data)
  }

  async function handleSendMessage(e: React.FormEvent) {
    e.preventDefault()
    if (!newMessage.trim() || sending) return

    setSending(true)
    try {
      const { sendMessage } = await import("@/lib/api/chat")
      const message = await sendMessage(designId, newMessage)
      setMessages([...messages, message])
      setNewMessage("")
    } catch (error) {
      console.error("Failed to send message:", error)
    } finally {
      setSending(false)
    }
  }

  function scrollToBottom() {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  function formatTime(timestamp: string) {
    const date = new Date(timestamp)
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className="h-80 bg-white border-t border-border flex flex-col">
      <div className="p-3 border-b border-border flex items-center gap-2">
        <MessageSquare className="h-4 w-4 text-primary" />
        <h3 className="font-semibold text-sm text-text">Team Chat</h3>
        <span className="text-xs text-text-secondary ml-auto">{messages.length} messages</span>
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-3">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-text-secondary text-sm">
            No messages yet. Start the conversation!
          </div>
        ) : (
          messages.map((message) => (
            <Card key={message.id} className="p-3">
              <div className="flex items-start justify-between mb-1">
                <span className="font-medium text-sm text-text">{message.user}</span>
                <span className="text-xs text-text-secondary">{formatTime(message.timestamp)}</span>
              </div>
              <p className="text-sm text-text-secondary">{message.text}</p>
            </Card>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="p-3 border-t border-border">
        <div className="flex gap-2">
          <Input
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            disabled={sending}
            className="flex-1"
          />
          <Button type="submit" disabled={sending || !newMessage.trim()} size="sm">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  )
}
