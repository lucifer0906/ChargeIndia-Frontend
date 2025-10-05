"use client"

import { memo } from "react"

interface RiskChipsProps {
  counts: {
    low: number
    medium: number
    high: number
  }
}

export const RiskChips = memo(function RiskChips({ counts }: RiskChipsProps) {
  return (
    <div className="flex items-center gap-3 text-xs w-full justify-between">
      <span className="text-muted-foreground font-mono whitespace-nowrap">Risk:</span>
      <div className="flex gap-6 flex-1 justify-start">
        <div className="flex items-center gap-1.5 rounded border border-neon-green bg-neon-green/10 px-4 py-2">
          <span className="font-mono uppercase text-neon-green">Low</span>
          <span className="font-mono font-bold text-neon-green">{counts.low}</span>
        </div>
        <div className="flex items-center gap-1.5 rounded border border-neon-amber bg-neon-amber/10 px-4 py-2">
          <span className="font-mono uppercase text-neon-amber">Med</span>
          <span className="font-mono font-bold text-neon-amber">{counts.medium}</span>
        </div>
        <div className="flex items-center gap-1.5 rounded border border-neon-red bg-neon-red/10 px-4 py-2">
          <span className="font-mono uppercase text-neon-red">High</span>
          <span className="font-mono font-bold text-neon-red">{counts.high}</span>
        </div>
      </div>
    </div>
  )
})
