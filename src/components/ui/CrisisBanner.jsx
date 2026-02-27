// src/components/ui/CrisisBanner.jsx
// Renders ONLY when risk_level === 'high'. Non-negotiable safety component.

export default function CrisisBanner() {
  return (
    <div className="animate-pulse-ring mx-4 mt-4 rounded-2xl border border-risk-high/30 bg-risk-high/10 px-5 py-4">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-risk-high/20 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-risk-high" />
        </div>
        <div>
          <p className="text-risk-high font-display font-semibold text-sm tracking-wide">
            We hear you — you're not alone
          </p>
          <p className="text-white/50 text-xs mt-1 leading-relaxed">
            If you're in immediate distress, please reach out to a trained counselor.
          </p>
          <div className="flex flex-wrap gap-3 mt-3">
            <a
              href="tel:9152987821"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-risk-high/15 border border-risk-high/25 text-risk-high text-xs font-mono font-medium hover:bg-risk-high/25 transition-colors"
            >
              📞 iCall — 9152987821
            </a>
            <a
              href="tel:1800599019"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-risk-high/15 border border-risk-high/25 text-risk-high text-xs font-mono font-medium hover:bg-risk-high/25 transition-colors"
            >
              📞 Vandrevala — 1800-599-0019
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
