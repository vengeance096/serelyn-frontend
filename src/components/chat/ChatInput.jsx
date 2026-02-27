// src/components/chat/ChatInput.jsx
// Message input with send button. Supports Enter to send.

export default function ChatInput({ value, onChange, onSend, disabled }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onSend()
    }
  }

  return (
    <div className="p-4 border-t border-white/5 bg-surface-1/80 backdrop-blur-xl">
      <div className="flex items-end gap-3 bg-surface-2 border border-white/5 rounded-2xl px-4 py-3 focus-within:border-accent-teal/30 focus-within:ring-1 focus-within:ring-accent-teal/10 transition-all">
        <textarea
          rows={1}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="How are you feeling right now?"
          disabled={disabled}
          className="flex-1 bg-transparent text-white placeholder-white/20 text-sm resize-none focus:outline-none leading-relaxed font-body max-h-32 overflow-y-auto"
          style={{ fieldSizing: 'content' }}
        />
        <button
          onClick={onSend}
          disabled={disabled || !value.trim()}
          className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-accent-teal to-accent-blue flex items-center justify-center transition-all hover:opacity-90 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          {disabled ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          )}
        </button>
      </div>
      <p className="text-white/15 text-xs text-center mt-2">
        Not a therapy service · In crisis? Call iCall: 9152987821
      </p>
    </div>
  )
}
