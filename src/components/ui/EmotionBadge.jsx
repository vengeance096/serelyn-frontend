// src/components/ui/EmotionBadge.jsx
// Displays current detected emotion with color coding

const EMOTION_CONFIG = {
  anxious:    { color: 'text-amber-400 bg-amber-400/10 border-amber-400/20',   icon: '◎' },
  sad:        { color: 'text-blue-400 bg-blue-400/10 border-blue-400/20',      icon: '◌' },
  angry:      { color: 'text-red-400 bg-red-400/10 border-red-400/20',         icon: '◉' },
  overwhelmed:{ color: 'text-violet-400 bg-violet-400/10 border-violet-400/20',icon: '◈' },
  neutral:    { color: 'text-white/40 bg-white/5 border-white/10',             icon: '○' },
  hopeful:    { color: 'text-teal-400 bg-teal-400/10 border-teal-400/20',      icon: '◍' },
}

export default function EmotionBadge({ emotion, confidence }) {
  const key = emotion?.toLowerCase() || 'neutral'
  const config = EMOTION_CONFIG[key] || EMOTION_CONFIG.neutral
  const pct = confidence ? Math.round(confidence * 100) : null

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono font-medium ${config.color}`}>
      <span>{config.icon}</span>
      <span className="capitalize">{key}</span>
      {pct && <span className="opacity-60">{pct}%</span>}
    </div>
  )
}
