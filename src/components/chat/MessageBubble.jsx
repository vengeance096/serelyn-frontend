// src/components/chat/MessageBubble.jsx
// Renders a single message. Role: 'user' | 'assistant'

import EmotionBadge from '../ui/EmotionBadge'

export default function MessageBubble({ role, content, emotion, confidence }) {
  const isUser = role === 'user'

  return (
    <div className={`flex animate-slide-up ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[75%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-1.5`}>

        {/* Bubble */}
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
            isUser
              ? 'bg-accent-blue/20 border border-accent-blue/20 text-white rounded-tr-sm'
              : 'bg-surface-2 border border-white/5 text-white/85 rounded-tl-sm'
          }`}
        >
          {content}
        </div>

        {/* Emotion badge — only on assistant messages when emotion is present */}
        {!isUser && emotion && emotion !== 'neutral' && (
          <EmotionBadge emotion={emotion} confidence={confidence} />
        )}
      </div>
    </div>
  )
}
