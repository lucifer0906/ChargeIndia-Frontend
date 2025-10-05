"use client"

import { LineChart, Line, ResponsiveContainer } from "recharts"
import { Thermometer, Zap, Activity, Battery } from "lucide-react"
import { useWebSocket } from "@/hooks/use-websocket"

interface MetricsGridProps {
  temperature_c: number
  voltage_v: number
  current_a: number
  soc_percent: number
  metrics_history: Array<{
    timestamp: string
    voltage: number
    current: number
    temperature: number
  }>
}

export function MetricsGrid({ temperature_c, voltage_v, current_a, soc_percent, metrics_history }: MetricsGridProps) {
  const { isConnected } = useWebSocket("ws://localhost:8080")
  
  // Prepare sparkline data
  const tempData = metrics_history.map((m) => ({ value: m.temperature }))
  const voltageData = metrics_history.map((m) => ({ value: m.voltage }))
  const currentData = metrics_history.map((m) => ({ value: m.current }))

  return (
    <div className="rounded-xl border border-border bg-panel-bg p-6 fade-green-border relative transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
      {/* LIVE Indicator for Metrics */}
      {isConnected && (
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <div className="h-2 w-2 bg-neon-green rounded-full animate-pulse"></div>
          <span className="text-xs font-bold text-neon-green animate-pulse">LIVE</span>
        </div>
      )}
      <h2 className="mb-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">DETAILED METRICS</h2>
      
      {/* Main Grid Title */}
      <div className="mb-4">
        <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">ELECTRICAL PARAMETERS</h3>
      </div>
      
      {/* 2x2 Grid Layout */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Voltage */}
        <div className="rounded-xl border border-border bg-background/50 p-4 relative transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
          {/* Small pulse indicator */}
          {isConnected && (
            <div className="absolute top-2 right-2">
              <div className="h-1 w-1 bg-neon-amber rounded-full animate-ping"></div>
            </div>
          )}
          <div className="flex items-center gap-2 mb-3">
            <Zap className="h-4 w-4 text-neon-amber" />
            <span className="text-xs text-muted-foreground font-bold">VOLTAGE</span>
          </div>
          <div className={`text-3xl font-bold text-foreground mb-2 transition-all duration-300 ${isConnected ? 'animate-pulse' : ''}`}>
            {voltage_v.toFixed(1)} V
          </div>
          <div className="h-12">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={voltageData}>
                <Line type="monotone" dataKey="value" stroke="#ffa500" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Current */}
        <div className="rounded-xl border border-border bg-background/50 p-4 relative transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
          {/* Small pulse indicator */}
          {isConnected && (
            <div className="absolute top-2 right-2">
              <div className="h-1 w-1 bg-neon-blue rounded-full animate-ping"></div>
            </div>
          )}
          <div className="flex items-center gap-2 mb-3">
            <Activity className="h-4 w-4 text-neon-blue" />
            <span className="text-xs text-muted-foreground font-bold">CURRENT</span>
          </div>
          <div className={`text-3xl font-bold text-foreground mb-2 transition-all duration-300 ${isConnected ? 'animate-pulse' : ''}`}>
            {current_a.toFixed(1)} A
          </div>
          <div className="h-12">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={currentData}>
                <Line type="monotone" dataKey="value" stroke="#00bfff" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Physical Parameters Section */}
      <div className="mb-4">
        <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">PHYSICAL PARAMETERS</h3>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {/* Temperature */}
        <div className="rounded-xl border border-border bg-background/50 p-4 relative transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
          {/* Small pulse indicator */}
          {isConnected && (
            <div className="absolute top-2 right-2">
              <div className="h-1 w-1 bg-neon-red rounded-full animate-ping"></div>
            </div>
          )}
          <div className="flex items-center gap-2 mb-3">
            <Thermometer className="h-4 w-4 text-neon-red" />
            <span className="text-xs text-muted-foreground font-bold">TEMPERATURE</span>
          </div>
          <div className={`text-3xl font-bold text-foreground mb-2 transition-all duration-300 ${isConnected ? 'animate-pulse' : ''}`}>
            {temperature_c.toFixed(1)}°C
          </div>
          <div className="h-12">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={tempData}>
                <Line type="monotone" dataKey="value" stroke="#ff0000" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* State of Charge */}
        <div className="rounded-xl border border-border bg-background/50 p-4 relative transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
          {/* Small pulse indicator */}
          {isConnected && (
            <div className="absolute top-2 right-2">
              <div className="h-1 w-1 bg-neon-green rounded-full animate-ping"></div>
            </div>
          )}
          <div className="flex items-center gap-2 mb-3">
            <Battery className="h-4 w-4 text-neon-green" />
            <span className="text-xs text-muted-foreground font-bold">STATE OF CHARGE</span>
          </div>
          <div className={`text-3xl font-bold text-foreground mb-2 transition-all duration-300 ${isConnected ? 'animate-pulse' : ''}`}>
            {soc_percent}%
          </div>
          <div className="h-12 flex items-end">
            <div className="w-full bg-muted rounded-full h-3">
              <div className={`bg-neon-green h-3 rounded-full transition-all duration-300 ${isConnected ? 'animate-pulse' : ''}`} style={{ width: `${soc_percent}%` }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
