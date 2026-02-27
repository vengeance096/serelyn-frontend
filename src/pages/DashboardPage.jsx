// src/pages/DashboardPage.jsx
// Main chat interface. Manages message state, API calls, emotion + risk state.

import { useState, useRef, useEffect } from 'react'
import DashboardHeader from '../components/layout/DashboardHeader'
import MessageBubble from '../components/chat/MessageBubble'
import ChatInput from '../components/chat/ChatInput'
import CrisisBanner from '../components/ui/CrisisBanner'
import { sendMessage } from '../services/api'

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content: "Hey, I'm Serelyn. This is a safe space — no judgment, no pressure. How are you feeling right now?",
  emotion: null,
  confidence: null,
}

export default function DashboardPage() {
  const [messages, setMessages] = useState([WELCOME_MESSAGE])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [currentEmotion, setCurrentEmotion] = useState(null)
  const [currentConfidence, setCurrentConfidence] = useState(null)
  const [riskLevel, setRiskLevel] = useState('low')

  const bottomRef = useRef(null)

  // Auto-scroll on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const handleSend = async () => {
    const text = input.trim()
    if (!text || loading) return

    // Optimistically add user message
    const userMsg = { id: Date.now(), role: 'user', content: text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const data = await sendMessage(text)

      // Update global emotion/risk state
      setCurrentEmotion(data.emotion)
      setCurrentConfidence(data.confidence)
      setRiskLevel(data.risk_level)

      // Add assistant reply
      const assistantMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: data.response,
        emotion: data.emotion,
        confidence: data.confidence,
      }
      setMessages((prev) => [...prev, assistantMsg])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'assistant',
          content: "I'm having trouble connecting right now. Please try again in a moment.",
          emotion: null,
          confidence: null,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-surface-0 flex flex-col font-body">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-accent-teal/3 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-accent-blue/3 rounded-full blur-[100px]" />
      </div>

      {/* Header */}
      <DashboardHeader
        emotion={currentEmotion}
        confidence={currentConfidence}
        riskLevel={riskLevel}
      />

      {/* Crisis Banner — only when high risk */}
      {riskLevel === 'high' && <CrisisBanner />}

      {/* Message thread */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4 relative z-10">
        <div className="max-w-2xl mx-auto space-y-4">
          {messages.map((msg) => (
            <MessageBubble
              key={msg.id}
              role={msg.role}
              content={msg.content}
              emotion={msg.emotion}
              confidence={msg.confidence}
            />
          ))}

          {/* Typing indicator */}
          {loading && (
            <div className="flex justify-start animate-fade-in">
              <div className="bg-surface-2 border border-white/5 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
                {[0, 150, 300].map((delay) => (
                  <div
                    key={delay}
                    className="w-2 h-2 rounded-full bg-white/30 animate-bounce"
                    style={{ animationDelay: `${delay}ms` }}
                  />
                ))}
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input */}
      <div className="relative z-10 max-w-2xl mx-auto w-full">
        <ChatInput
          value={input}
          onChange={setInput}
          onSend={handleSend}
          disabled={loading}
        />
      </div>
    </div>
  )
}
