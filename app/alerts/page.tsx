"use client"

import { useState, useEffect } from "react"
import { AlertTriangle, ChevronDown } from "lucide-react"
import { useWebSocket } from "@/hooks/use-websocket"

// Force dynamic rendering
export const dynamic = 'force-dynamic'

interface Alert {
  id: string
  battery_id: string
  severity: "high" | "medium" | "low"
  summary: string
  timestamp: string
  acknowledged: boolean
}

const MOCK_ALERTS: Alert[] = [
  {
    id: "al1",
    battery_id: "BATT-1023",
    severity: "high",
    summary: "Temp spike +8°C",
    timestamp: "2025-10-03T17:30:50Z",
    acknowledged: false,
  },
  {
    id: "al2",
    battery_id: "BATT-1023",
    severity: "medium",
    summary: "Voltage fluctuation detected",
    timestamp: "2025-10-03T18:15:30Z",
    acknowledged: false,
  },
  {
    id: "al3",
    battery_id: "BATT-1023",
    severity: "low",
    summary: "Minor SOC variation",
    timestamp: "2025-10-03T17:00:15Z",
    acknowledged: true,
  },
  {
    id: "al4",
    battery_id: "BATT-1023",
    severity: "medium",
    summary: "Current spike detected",
    timestamp: "2025-10-03T16:45:00Z",
    acknowledged: false,
  },
  {
    id: "al5",
    battery_id: "BATT-1023",
    severity: "low",
    summary: "Temperature within normal range",
    timestamp: "2025-10-03T16:30:00Z",
    acknowledged: true,
  },
]

export default function AlertsPage() {
  const { data, isConnected } = useWebSocket("ws://localhost:8080")
  const [alerts, setAlerts] = useState<Alert[]>(MOCK_ALERTS)
  const [severityFilter, setSeverityFilter] = useState<Set<string>>(new Set(["low", "medium", "high"]))
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (data?.alerts && Array.isArray(data.alerts)) {
      const formattedAlerts = data.alerts.map((alert: any) => ({
        id: alert.id,
        battery_id: data.battery_id || "BATT-DEMO",
        severity: alert.severity,
        summary: alert.message || alert.summary,
        timestamp: alert.timestamp,
        acknowledged: alert.acknowledged || false,
      }))
      setAlerts(formattedAlerts)
    }
  }, [data])

  const unresolvedHighCount = alerts.filter((a) => a.severity === "high" && !a.acknowledged).length
  const unresolvedCount = alerts.filter((a) => !a.acknowledged).length

  const filteredAlerts = alerts.filter((a) => severityFilter.has(a.severity))

  const toggleSeverity = (severity: string) => {
    const newFilter = new Set(severityFilter)
    if (newFilter.has(severity)) {
      newFilter.delete(severity)
    } else {
      newFilter.add(severity)
    }
    setSeverityFilter(newFilter)
  }

  const handleAcknowledge = (id: string) => {
    setAlerts((prev) => prev.map((alert) => (alert.id === id ? { ...alert, acknowledged: true } : alert)))
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "border-neon-red bg-neon-red/10"
      case "medium":
        return "border-neon-amber bg-neon-amber/10"
      default:
        return "border-border bg-panel-bg"
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "high":
        return <span className="px-3 py-1 text-xs font-bold rounded bg-neon-red/20 text-neon-red border border-neon-red uppercase">HIGH</span>
      case "medium":
        return <span className="px-3 py-1 text-xs font-bold rounded bg-neon-amber/20 text-neon-amber border border-neon-amber uppercase">MEDIUM</span>
      default:
        return <span className="px-3 py-1 text-xs font-bold rounded bg-muted/20 text-muted-foreground border border-muted uppercase">LOW</span>
    }
  }

  // Prevent hydration mismatches by not rendering client-specific content until hydrated
  if (!isClient) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-green mx-auto mb-4"></div>
          <p className="text-sm text-muted-foreground font-bold">Loading alerts...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1">
      <div className="p-6 max-w-7xl mx-auto">
        {/* Page Title */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-2">Alert Management</h1>
          <p className="text-sm text-muted-foreground font-bold">
            Monitor and manage battery system alerts
          </p>
        </div>

        {/* Summary Cards */}
                {/* Alert Statistics */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="rounded-xl border border-border bg-panel-bg p-6 transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
            <div className="text-center">
              <div className="text-4xl font-bold text-foreground mb-2">{alerts.length}</div>
              <div className="text-sm text-muted-foreground font-bold">Total Alerts</div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-panel-bg p-6 transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
            <div className="text-center">
              <div className="text-4xl font-bold text-neon-amber mb-2">{unresolvedCount}</div>
              <div className="text-sm text-muted-foreground font-bold">Pending Review</div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-panel-bg p-6 transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
            <div className="text-center">
              <div className="text-4xl font-bold text-neon-red mb-2">{unresolvedHighCount}</div>
              <div className="text-sm text-muted-foreground font-bold">Critical Alerts</div>
            </div>
          </div>
        </div>

        {/* Critical Banner */}
        {unresolvedHighCount > 0 && (
          <div
            className="mb-6 pulse-glow rounded-xl border-2 border-neon-red bg-neon-red/20 p-4"
            role="alert"
            aria-live="assertive"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 flex-shrink-0 text-neon-red" />
              <div className="flex-1">
                <p className="text-base font-bold text-neon-red">
                  1 Critical Alert Require Attention
                </p>
                <p className="text-sm text-neon-red/80 mt-1 font-bold">
                  Please review and acknowledge high-priority alerts
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Filter Buttons */}
        <div className="mb-6 flex justify-center gap-3">
          <button
            onClick={() => toggleSeverity("high")}
            className={`px-6 py-2 text-sm font-bold rounded transition-all ${
              severityFilter.has("high")
                ? "bg-neon-red/20 border-neon-red text-neon-red border"
                : "bg-background border-border text-muted-foreground border"
            }`}
          >
            High
          </button>
          <button
            onClick={() => toggleSeverity("medium")}
            className={`px-6 py-2 text-sm font-bold rounded transition-all ${
              severityFilter.has("medium")
                ? "bg-neon-amber/20 border-neon-amber text-neon-amber border"
                : "bg-background border-border text-muted-foreground border"
            }`}
          >
            Medium
          </button>
          <button
            onClick={() => toggleSeverity("low")}
            className={`px-6 py-2 text-sm font-bold rounded transition-all ${
              severityFilter.has("low")
                ? "bg-neon-green/20 border-neon-green text-neon-green border"
                : "bg-background border-border text-muted-foreground border"
            }`}
          >
            Low
          </button>
        </div>

        {/* Alert Cards */}
        <div className="space-y-4">
          {filteredAlerts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-sm text-muted-foreground font-bold">No alerts match the selected filters</p>
            </div>
          ) : (
            filteredAlerts.map((alert, index) => (
              <div
                key={alert.id}
                className={`alert-card rounded-xl border p-4 ${getSeverityColor(alert.severity)}`}
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      {getSeverityBadge(alert.severity)}
                      <span className="text-sm font-bold text-foreground">{alert.battery_id}</span>
                      <span className="text-xs text-muted-foreground font-bold">
                        {new Date(alert.timestamp).toLocaleDateString("en-US", {
                          month: "2-digit",
                          day: "2-digit",
                          year: "numeric",
                        })}, {new Date(alert.timestamp).toLocaleTimeString("en-US", {
                          hour: "numeric",
                          minute: "2-digit",
                          hour12: true,
                        })}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {!alert.acknowledged && (
                      <button
                        onClick={() => handleAcknowledge(alert.id)}
                        className="px-4 py-1 text-xs font-bold rounded bg-neon-green/20 text-neon-green border border-neon-green hover:bg-neon-green/30 transition-colors"
                      >
                        Acknowledge
                      </button>
                    )}
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="mt-3">
                  <h3 className="text-base font-bold text-foreground">{alert.summary}</h3>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
