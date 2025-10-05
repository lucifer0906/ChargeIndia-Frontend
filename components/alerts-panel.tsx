"use client"

import { memo, useState, useEffect } from "react"
import { X, AlertTriangle } from "lucide-react"

interface Alert {
  id: string
  severity: "low" | "medium" | "high"
  message: string
  timestamp: string
  acknowledged: boolean
}

interface AlertsPanelProps {
  alerts: Alert[]
  batteryId?: string
}

export const AlertsPanel = memo(function AlertsPanel({ alerts, batteryId }: AlertsPanelProps) {
  const [localAlerts, setLocalAlerts] = useState<Alert[]>([])
  const [criticalBanner, setCriticalBanner] = useState<Alert | null>(null)

  useEffect(() => {
    if (alerts && alerts.length > 0) {
      setLocalAlerts(alerts.slice(0, 5))

      const critical = alerts.find((a) => a.severity === "high" && !a.acknowledged)
      if (critical) {
        setCriticalBanner(critical)
      }
    }
  }, [alerts])

  const handleAcknowledge = (id: string) => {
    setLocalAlerts((prev) => prev.map((alert) => (alert.id === id ? { ...alert, acknowledged: true } : alert)))
  }

  const handleDismissBanner = () => {
    if (criticalBanner) {
      handleAcknowledge(criticalBanner.id)
      setCriticalBanner(null)
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "high":
        return <span className="px-2 py-1 text-xs font-bold rounded bg-neon-red text-background">CRITICAL</span>
      case "medium":
        return <span className="px-2 py-1 text-xs font-bold rounded bg-neon-amber text-background">WARNING</span>
      case "low":
        return <span className="px-2 py-1 text-xs font-bold rounded bg-neon-green text-background">SAFE</span>
      default:
        return null
    }
  }

  return (
    <div className="w-full space-y-3">
      {/* Critical Banner */}
      {criticalBanner && (
        <div
          className="pulse-glow relative rounded-xl border-2 border-neon-red bg-neon-red/20 p-4"
          role="alert"
          aria-live="assertive"
        >
          <button
            onClick={handleDismissBanner}
            className="absolute right-2 top-2 text-neon-red hover:text-neon-red/80"
            aria-label="Dismiss critical alert"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 flex-shrink-0 text-neon-red" />
            <div>
              <p className="text-sm font-bold text-neon-red">CRITICAL: {criticalBanner.message}</p>
              <p className="text-xs text-neon-red/80 font-mono mt-1">
                {batteryId} — {new Date(criticalBanner.timestamp).toLocaleTimeString()}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {localAlerts.length === 0 ? (
          <div className="flex h-16 items-center justify-center text-sm text-muted-foreground">No alerts</div>
        ) : (
          localAlerts.map((alert) => (
            <div
              key={alert.id}
              className="flex items-start justify-between gap-3 rounded-md border border-border bg-background p-3"
            >
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground font-mono mb-1">
                  {new Date(alert.timestamp).toLocaleString()} • {alert.id}
                </p>
                <p className="text-sm font-medium text-foreground">{alert.message}</p>
              </div>
              <div className="flex-shrink-0">{getSeverityBadge(alert.severity)}</div>
            </div>
          ))
        )}
      </div>
    </div>
  )
})
