"use client"

import { memo } from "react"

interface ActionableInsightsProps {
  items: string[]
}

export const ActionableInsights = memo(function ActionableInsights({ items }: ActionableInsightsProps) {
  const visibleItems = items.slice(0, 3)

  return (
    <div className="w-full space-y-2">
      {visibleItems.map((item, index) => (
        <div key={index} className="text-xs text-muted-foreground font-mono">
          <span className="text-neon-green">→</span> {item}
        </div>
      ))}
    </div>
  )
})
