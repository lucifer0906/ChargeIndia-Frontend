"use client"

import { memo } from "react"
import { TrendingUp, TrendingDown, Zap } from "lucide-react"

interface Anomaly {
  id: string
  type: string
  severity: "low" | "medium" | "high"
  desc: string
  timestamp: string
}

interface AnomalyListProps {
  anomalies: Anomaly[]
}

export const AnomalyList = memo(function AnomalyList({ anomalies }: AnomalyListProps) {
  const visibleAnomalies = anomalies.slice(0, 6)

  const getIcon = (type: string) => {
    if (type.includes("spike") || type.includes("rise")) {
      return <TrendingUp className="h-4 w-4" />
    }
    if (type.includes("drop") || type.includes("fall")) {
      return <TrendingDown className="h-4 w-4" />
    }
    return <Zap className="h-4 w-4" />
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "text-neon-red"
      case "medium":
        return "text-neon-amber"
      case "low":
        return "text-neon-green"
      default:
        return "text-foreground"
    }
  }

  return (
    <div className="w-full space-y-2 mt-4">
      <div className="text-xs text-muted-foreground font-mono mb-2">Recent Anomalies:</div>
      <div className="space-y-1">
        {visibleAnomalies.length === 0 ? (
          <div className="text-xs text-muted-foreground font-mono">No anomalies detected</div>
        ) : (
          visibleAnomalies.map((anomaly) => (
            <div key={anomaly.id} className="flex items-start gap-2 text-xs font-mono text-muted-foreground">
              <span className={getSeverityColor(anomaly.severity)}>•</span>
              <div className="flex-1">
                <span>{anomaly.desc}</span>
                <span className="ml-2 opacity-60">({new Date(anomaly.timestamp).toLocaleTimeString()})</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
})
