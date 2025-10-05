"use client"
import { useState, useEffect } from "react"
import { BatteryHealthGauge } from "@/components/battery-health-gauge"
import { AnomalyTimeline } from "@/components/anomaly-timeline"
import { RiskChips } from "@/components/risk-chips"
import { useWebSocket } from "@/hooks/use-websocket"
import { BatteryInfoCard } from "@/components/battery-info-card"
import { MetricsGrid } from "@/components/metrics-grid"
import { ConsumptionBreakdown } from "@/components/consumption-breakdown"
import { EnvironmentalImpact } from "@/components/environmental-impact"

// Force dynamic rendering
export const dynamic = 'force-dynamic'

const MOCK_DATA = {
  timestamp: "2025-10-04T12:00:00Z",
  battery_id: "BATT-DEMO",
  bhi: 85.5,
  capacity_kwh: 72,
  health_percent: 92,
  cycle_count: 412,
  warranty_years_remaining: 3,
  temperature_c: 42.3,
  voltage_v: 52.1,
  current_a: 15.8,
  soc_percent: 78,
  environmental_impact: {
    co2_saved: 1.2,
    trees_equivalent: 18,
    target_co2: 2
  },
  metrics_history: Array.from({ length: 60 }, (_, i) => ({
    timestamp: new Date(1728043200000 - (60 - i) * 5000).toISOString(), // Static base timestamp
    voltage: 52.1 + Math.sin(i / 10) * 2,
    current: 15.8 + Math.cos(i / 8) * 2.5,
    temperature: 42.3 + Math.sin(i / 12) * 3.5,
  })),
  consumption_breakdown: { drive: 70, ac: 15, infotainment: 10, other: 5 },
  anomalies: [
    {
      id: "demo1",
      type: "temp_variation",
      severity: "low" as const,
      desc: "Minor temperature fluctuation detected",
      timestamp: "2025-10-04T11:58:00Z",
    },
  ],
  risk_counts: { low: 12, medium: 3, high: 1 },
}

export default function BatteryDetailsPage() {
  const { data, isConnected } = useWebSocket("ws://localhost:8080")
  const [severityFilter, setSeverityFilter] = useState<Set<string>>(new Set(["low", "medium", "high"]))
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const displayData = data || MOCK_DATA

  const riskCounts = displayData.risk_counts || {
    low: displayData.anomalies.filter((a) => a.severity === "low").length,
    medium: displayData.anomalies.filter((a) => a.severity === "medium").length,
    high: displayData.anomalies.filter((a) => a.severity === "high").length,
  }

  const filteredAnomalies = displayData.anomalies.filter((a) => severityFilter.has(a.severity))

  const toggleSeverity = (severity: string) => {
    const newFilter = new Set(severityFilter)
    if (newFilter.has(severity)) {
      newFilter.delete(severity)
    } else {
      newFilter.add(severity)
    }
    setSeverityFilter(newFilter)
  }

  // Prevent hydration mismatches by not rendering client-specific content until hydrated
  if (!isClient) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-green mx-auto mb-4"></div>
          <p className="text-sm text-muted-foreground">Loading battery details...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1">
      {/* Main Content - Enhanced spacing */}
      <div className="p-6 space-y-8">
        {/* Top Row: BHI Gauge and Battery Info + Environmental Impact - Enhanced */}
        <div className="grid grid-cols-2 gap-8">
          {/* BHI Gauge - Enhanced for prominence with LIVE indicator */}
          <div className="rounded-xl border-2 border-border bg-panel-bg p-8 fade-green-border relative transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
            {/* LIVE Indicator for BHI */}
            {isConnected && (
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <div className="h-2 w-2 bg-neon-green rounded-full animate-pulse"></div>
                <span className="text-xs font-bold text-neon-green animate-pulse">LIVE</span>
              </div>
            )}
            <h2 className="mb-8 text-sm font-bold uppercase tracking-wider text-muted-foreground">
              BATTERY HEALTH INDEX
            </h2>
            <div className="flex justify-center">
              <BatteryHealthGauge
                value={displayData.bhi}
                status={displayData.bhi >= 80 ? "nominal" : displayData.bhi >= 50 ? "warning" : "critical"}
                lastUpdated={displayData.timestamp}
              />
            </div>
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground font-bold">
                {isConnected && (
                  <span className="inline-flex items-center gap-1">
                    <div className="h-1 w-1 bg-neon-green rounded-full animate-ping"></div>
                    Live Update: 
                  </span>
                )}
                {!isConnected && "Last Updated: "}
                {new Date(displayData.timestamp).toLocaleString()}
              </p>
            </div>
          </div>

          {/* Right Column: Battery Info + Environmental Impact - Enhanced */}
          <div className="space-y-8">
            {/* Battery Info Card */}
            <BatteryInfoCard
              capacity_kwh={displayData.capacity_kwh || MOCK_DATA.capacity_kwh}
              health_percent={displayData.health_percent || MOCK_DATA.health_percent}
              cycle_count={displayData.cycle_count || MOCK_DATA.cycle_count}
              warranty_years_remaining={displayData.warranty_years_remaining || MOCK_DATA.warranty_years_remaining}
            />

            {/* Environmental Impact */}
            <EnvironmentalImpact 
              co2Saved={MOCK_DATA.environmental_impact.co2_saved}
              treesEquivalent={MOCK_DATA.environmental_impact.trees_equivalent}
              targetCo2={MOCK_DATA.environmental_impact.target_co2}
            />
          </div>
        </div>

        {/* Detailed Metrics Grid */}
        <MetricsGrid
          temperature_c={displayData.temperature_c}
          voltage_v={displayData.voltage_v}
          current_a={displayData.current_a}
          soc_percent={displayData.soc_percent}
          metrics_history={displayData.metrics_history || MOCK_DATA.metrics_history}
        />

        {/* Anomaly Timeline - Enhanced for prominence */}
        <div className="rounded-xl border-2 border-border bg-panel-bg p-8 fade-green-border transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
          <h2 className="mb-8 text-sm font-bold uppercase tracking-wider text-muted-foreground">ANOMALY TIMELINE</h2>
          <AnomalyTimeline anomalies={filteredAnomalies} />
        </div>

        {/* Consumption Breakdown */}
        <ConsumptionBreakdown consumption={displayData.consumption_breakdown || MOCK_DATA.consumption_breakdown} />

        {/* Risk Breakdown - Enhanced for prominence */}
        <div className="rounded-xl border-2 border-border bg-panel-bg p-8 fade-green-border transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
          <h2 className="mb-8 text-sm font-bold uppercase tracking-wider text-muted-foreground">RISK BREAKDOWN</h2>
          
          {/* Risk Chips */}
          <div className="mb-8">
            <RiskChips counts={riskCounts} />
          </div>

          {/* Severity Filter */}
          <div>
            <div className="text-xs text-muted-foreground font-bold mb-4">Filter Anomalies by Severity:</div>
            <div className="flex gap-3">
              <button
                onClick={() => toggleSeverity("low")}
                className={`px-4 py-2 text-xs font-bold rounded border transition-all ${
                  severityFilter.has("low")
                    ? "bg-neon-green/20 border-neon-green text-neon-green"
                    : "bg-background border-border text-muted-foreground hover:border-neon-green/50"
                }`}
              >
                LOW
              </button>
              <button
                onClick={() => toggleSeverity("medium")}
                className={`px-4 py-2 text-xs font-bold rounded border transition-all ${
                  severityFilter.has("medium")
                    ? "bg-neon-amber/20 border-neon-amber text-neon-amber"
                    : "bg-background border-border text-muted-foreground hover:border-neon-amber/50"
                }`}
              >
                MEDIUM
              </button>
              <button
                onClick={() => toggleSeverity("high")}
                className={`px-4 py-2 text-xs font-bold rounded border transition-all ${
                  severityFilter.has("high")
                    ? "bg-neon-red/20 border-neon-red text-neon-red"
                    : "bg-background border-border text-muted-foreground hover:border-neon-red/50"
                }`}
              >
                HIGH
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
