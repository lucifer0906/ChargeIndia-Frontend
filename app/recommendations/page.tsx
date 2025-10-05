"use client"
import { useState, useEffect } from "react"
import { useWebSocket } from "@/hooks/use-websocket"
import { CheckCircle2, Circle } from "lucide-react"

// Force dynamic rendering
export const dynamic = 'force-dynamic'

const MOCK_DATA = {
  recommendation: {
    text: "Switch to slow charging due to high temperature",
    confidence: 0.88,
    applied: false,
  },
  recommendation_history: [
    {
      timestamp: "2025-10-03T12:02:10Z",
      text: "Switch to trickle charging",
      confidence: 0.82,
      applied: false,
    },
    {
      timestamp: "2025-10-03T12:00:50Z",
      text: "Pause charging for 5 min",
      confidence: 0.75,
      applied: true,
    },
    {
      timestamp: "2025-10-03T11:58:30Z",
      text: "Reduce charging current to 10A",
      confidence: 0.91,
      applied: true,
    },
    {
      timestamp: "2025-10-03T11:55:20Z",
      text: "Continue current charging profile",
      confidence: 0.95,
      applied: true,
    },
    {
      timestamp: "2025-10-03T11:50:10Z",
      text: "Enable thermal monitoring",
      confidence: 0.88,
      applied: true,
    },
    {
      timestamp: "2025-10-03T11:45:00Z",
      text: "Switch to fast charging mode",
      confidence: 0.79,
      applied: false,
    },
  ],
  actionable_insights: [
    "Delay fast charging for 30 minutes to reduce thermal stress",
    "Monitor temperature closely during next charging cycle",
    "Consider ambient cooling if temperature exceeds 50°C",
  ],
  factors: {
    temperature_c: 45.0,
    soc_percent: 80,
    voltage_v: 52.1,
  },
}

export default function RecommendationsPage() {
  const { data, isConnected } = useWebSocket("ws://localhost:8080")
  const displayData = data || MOCK_DATA
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const [appliedState, setAppliedState] = useState(displayData.recommendation?.applied || false)

  const recommendation = displayData.recommendation || MOCK_DATA.recommendation
  const history = displayData.recommendation_history || MOCK_DATA.recommendation_history
  const insights = displayData.actionable_insights || MOCK_DATA.actionable_insights
  const factors = MOCK_DATA.factors

  const handleApply = () => {
    setAppliedState(!appliedState)
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return "text-neon-green"
    if (confidence >= 0.6) return "text-neon-amber"
    return "text-neon-red"
  }

  const getConfidenceBarColor = (confidence: number) => {
    if (confidence >= 0.8) return "bg-neon-green"
    if (confidence >= 0.6) return "bg-neon-amber"
    return "bg-neon-red"
  }

  // Prevent hydration mismatches by not rendering client-specific content until hydrated
  if (!isClient) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-green mx-auto mb-4"></div>
          <p className="text-sm text-muted-foreground">Loading recommendations...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1">
        {/* Page Content */}
        <div className="p-6 space-y-6 max-w-7xl mx-auto">
          {/* Page Title */}
          <div>
            <h1 className="text-2xl font-bold text-neon-green mb-2">Safe Charging Recommendations</h1>
            <p className="text-sm text-muted-foreground">
              AI-powered recommendations from the Reinforcement Learning agent
            </p>
          </div>

          {/* Section 1: Current Active Recommendation */}
          <div className="rounded-xl border border-neon-green/30 bg-panel-bg p-8 fade-green-border transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
            <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-6">
              CURRENT ACTIVE RECOMMENDATION
            </h2>

            <div className="space-y-6">
              {/* Recommendation Text */}
              <div className="text-center">
                <p className="text-2xl font-semibold text-neon-green mb-4">{recommendation.text}</p>
              </div>

              {/* Confidence Indicator */}
              <div className="flex flex-col items-center gap-4">
                <div className="w-full max-w-md">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-muted-foreground">CONFIDENCE SCORE</span>
                    <span className={`text-lg font-bold ${getConfidenceColor(recommendation.confidence)}`}>
                      {Math.round(recommendation.confidence * 100)}%
                    </span>
                  </div>
                  <div className="h-3 bg-background rounded-xl overflow-hidden border border-border">
                    <div
                      className={`h-full ${getConfidenceBarColor(recommendation.confidence)} transition-all duration-500`}
                      style={{ width: `${recommendation.confidence * 100}%` }}
                    />
                  </div>
                </div>

                {/* Apply Button */}
                <button
                  onClick={handleApply}
                  className={`btn-apply px-8 py-3 rounded-lg font-semibold text-sm transition-all ${
                    appliedState
                      ? "bg-neon-green/20 border-2 border-neon-green text-neon-green"
                      : "bg-neon-green text-background hover:bg-neon-green/90"
                  }`}
                >
                  {appliedState ? "✓ Applied" : "Apply Recommendation"}
                </button>
              </div>
            </div>
          </div>

          {/* Section 2: Recommendation History */}
          <div className="rounded-xl border border-border bg-panel-bg p-6 transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
            <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-6">
              RECOMMENDATION HISTORY
            </h2>

            <div className="overflow-x-auto">
              <div className="max-h-[400px] overflow-y-auto">
                <table className="w-full">
                  <thead className="border-b border-border sticky top-0 bg-panel-bg">
                    <tr>
                      <th className="text-left py-3 px-4 text-xs font-bold text-muted-foreground">TIMESTAMP</th>
                      <th className="text-left py-3 px-4 text-xs font-bold text-muted-foreground">RECOMMENDATION</th>
                      <th className="text-left py-3 px-4 text-xs font-bold text-muted-foreground">CONFIDENCE</th>
                      <th className="text-left py-3 px-4 text-xs font-bold text-muted-foreground">STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.slice(0, 10).map((item, index) => (
                      <tr key={index} className="border-b border-border/50 hover:bg-background/50 transition-colors">
                        <td className="py-3 px-4 text-sm text-muted-foreground">
                          {new Date(item.timestamp).toLocaleString()}
                        </td>
                        <td className="py-3 px-4 text-sm text-foreground">{item.text}</td>
                        <td className="py-3 px-4">
                          <span className={`text-sm font-bold ${getConfidenceColor(item.confidence)}`}>
                            {Math.round(item.confidence * 100)}%
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            {item.applied ? (
                              <>
                                <CheckCircle2 className="h-4 w-4 text-neon-green" />
                                <span className="text-sm text-neon-green">Applied</span>
                              </>
                            ) : (
                              <>
                                <Circle className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm text-muted-foreground">Not Applied</span>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Section 3: Key Factors & Actionable Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Key Factors */}
            <div className="rounded-xl border border-border bg-panel-bg p-6 transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
              <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-6">
                KEY INFLUENCING FACTORS
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded bg-background border border-border">
                  <span className="text-sm text-muted-foreground">Temperature</span>
                  <span
                    className={`text-lg font-bold ${factors.temperature_c > 40 ? "text-neon-red" : "text-neon-green"}`}
                  >
                    {factors.temperature_c}°C
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded bg-background border border-border">
                  <span className="text-sm text-muted-foreground">State of Charge</span>
                  <span className="text-lg font-bold text-neon-green">{factors.soc_percent}%</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded bg-background border border-border">
                  <span className="text-sm text-muted-foreground">Voltage</span>
                  <span className="text-lg font-bold text-neon-green">{factors.voltage_v}V</span>
                </div>
              </div>
            </div>

            {/* Actionable Insights */}
            <div className="rounded-xl border border-border bg-panel-bg p-6 transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
              <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-6">
                ACTIONABLE INSIGHTS
              </h2>
              <div className="space-y-3">
                {insights.map((insight, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded bg-background border border-border">
                    <div className="mt-0.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-neon-green" />
                    </div>
                    <p className="text-sm text-foreground flex-1">{insight}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}
