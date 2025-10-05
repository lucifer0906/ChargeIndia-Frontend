"use client"

import { memo, useState } from "react"
import { ChevronDown, ChevronRight, TrendingUp, TrendingDown, Zap, AlertTriangle } from "lucide-react"

interface Anomaly {
  id: string
  type: string
  severity: "low" | "medium" | "high"
  desc: string
  timestamp: string
}

interface AnomalyTimelineProps {
  anomalies: Anomaly[]
}

export const AnomalyTimeline = memo(function AnomalyTimeline({ anomalies }: AnomalyTimelineProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const getIcon = (type: string) => {
    if (type.includes("spike") || type.includes("rise")) {
      return <TrendingUp className="h-4 w-4" />
    }
    if (type.includes("drop") || type.includes("fall")) {
      return <TrendingDown className="h-4 w-4" />
    }
    if (type.includes("temp")) {
      return <AlertTriangle className="h-4 w-4" />
    }
    return <Zap className="h-4 w-4" />
  }

  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case "high":
        return {
          chip: "bg-neon-red/20 border-neon-red text-neon-red",
          icon: "text-neon-red",
          border: "border-neon-red/30",
        }
      case "medium":
        return {
          chip: "bg-neon-amber/20 border-neon-amber text-neon-amber",
          icon: "text-neon-amber",
          border: "border-neon-amber/30",
        }
      case "low":
        return {
          chip: "bg-neon-green/20 border-neon-green text-neon-green",
          icon: "text-neon-green",
          border: "border-neon-green/30",
        }
      default:
        return {
          chip: "bg-muted border-border text-foreground",
          icon: "text-foreground",
          border: "border-border",
        }
    }
  }

  const visibleAnomalies = anomalies.slice(0, 20)

  return (
    <div className="space-y-2 w-full">
      {visibleAnomalies.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground text-sm font-mono">No anomalies match the filter</div>
      ) : (
        visibleAnomalies.map((anomaly, index) => {
          const styles = getSeverityStyles(anomaly.severity)
          const isExpanded = expandedId === anomaly.id

          return (
            <div
              key={anomaly.id}
              className={`rounded-xl border ${styles.border} bg-background/50 p-4 transition-all hover:bg-background cursor-pointer w-full ${
                index < 6 ? "" : "opacity-80"
              }`}
              onClick={() => setExpandedId(isExpanded ? null : anomaly.id)}
            >
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div className={`mt-0.5 ${styles.icon}`}>{getIcon(anomaly.type)}</div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex-1">
                      <div className="text-sm font-medium text-foreground mb-1">{anomaly.desc}</div>
                      <div className="text-xs text-muted-foreground font-mono">
                        {new Date(anomaly.timestamp).toLocaleString()}
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded border text-xs font-mono uppercase ${styles.chip}`}>
                      {anomaly.severity}
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="mt-3 pt-3 border-t border-border space-y-2">
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <span className="text-muted-foreground font-mono">Anomaly ID:</span>
                          <span className="ml-2 text-foreground font-mono">{anomaly.id}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground font-mono">Type:</span>
                          <span className="ml-2 text-foreground font-mono">{anomaly.type}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground font-mono">Severity:</span>
                          <span className={`ml-2 font-mono uppercase ${styles.icon}`}>{anomaly.severity}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground font-mono">Detected:</span>
                          <span className="ml-2 text-foreground font-mono">
                            {new Date(anomaly.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Expand Icon */}
                <div className="text-muted-foreground">
                  {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </div>
              </div>
            </div>
          )
        })
      )}
    </div>
  )
})
