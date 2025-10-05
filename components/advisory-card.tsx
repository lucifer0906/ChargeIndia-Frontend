"use client"

import { memo, useState } from "react"
import { Button } from "@/components/ui/button"

interface AdvisoryCardProps {
  recommendation: string
  confidence: number
  onApply: () => void
}

export const AdvisoryCard = memo(function AdvisoryCard({ recommendation, confidence, onApply }: AdvisoryCardProps) {
  const [applied, setApplied] = useState(false)

  const handleApply = () => {
    setApplied(true)
    onApply()
  }

  return (
    <div className="rounded-md border border-border bg-background p-4">
      <p className="mb-3 text-sm text-foreground leading-relaxed">{recommendation}</p>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs text-muted-foreground">Confidence:</span>
          <span className="ml-2 text-sm font-bold text-neon-green font-mono">{Math.round(confidence * 100)}%</span>
        </div>
        <Button
          onClick={handleApply}
          disabled={applied}
          className="bg-neon-green text-background hover:bg-neon-green/90 font-bold"
        >
          {applied ? "Applied" : "Apply"}
        </Button>
      </div>
    </div>
  )
})
