// src/components/layout/DashboardHeader.jsx
// Top bar showing Serelyn brand, current emotion state, and sign out

import EmotionBadge from '../ui/EmotionBadge'
import { useAuth } from '../../context/AuthContext'

export default function DashboardHeader({ emotion, confidence, riskLevel }) {
  const { user, signOut } = useAuth()

  const riskColors = {
    low:    'text-risk-low',
    medium: 'text-risk-medium',
    high:   'text-risk-high',
  }

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-surface-1/60 backdrop-blur-xl">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-teal to-accent-blue flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </div>
        <span className="font-display font-semibold text-white text-lg tracking-tight">Serelyn</span>
      </div>

      {/* Center — live state */}
      <div className="hidden sm:flex items-center gap-3">
        {emotion && <EmotionBadge emotion={emotion} confidence={confidence} />}
        {riskLevel && riskLevel !== 'low' && (
          <span className={`font-mono text-xs uppercase tracking-widest ${riskColors[riskLevel] || 'text-white/40'}`}>
            {riskLevel} risk
          </span>
        )}
      </div>

      {/* Right — user + sign out */}
      <div className="flex items-center gap-4">
        <span className="hidden sm:block text-white/30 text-xs font-mono truncate max-w-[160px]">
          {user?.email}
        </span>
        <button
          onClick={signOut}
          className="text-white/30 hover:text-white/70 text-xs font-medium transition-colors"
        >
          Sign out
        </button>
      </div>
    </header>
  )
}
