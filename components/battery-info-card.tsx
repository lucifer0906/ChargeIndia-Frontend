"use client"

import { Battery, Activity, RotateCcw, Shield } from "lucide-react"

interface BatteryInfoCardProps {
  capacity_kwh: number
  health_percent: number
  cycle_count: number
  warranty_years_remaining: number
}

export function BatteryInfoCard({
  capacity_kwh,
  health_percent,
  cycle_count,
  warranty_years_remaining,
}: BatteryInfoCardProps) {
  return (
    <div className="rounded-xl border border-border bg-panel-bg p-6 fade-green-border transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
      <h2 className="mb-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">BATTERY INFORMATION</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-neon-green/10 p-2">
            <Battery className="h-5 w-5 text-neon-green" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-bold">Capacity</p>
            <p className="text-2xl font-bold text-foreground">{capacity_kwh} kWh</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-neon-green/10 p-2">
            <Activity className="h-5 w-5 text-neon-green" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-bold">Health</p>
            <p className="text-2xl font-bold text-foreground">{health_percent}%</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-neon-amber/10 p-2">
            <RotateCcw className="h-5 w-5 text-neon-amber" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-bold">Cycle Count</p>
            <p className="text-2xl font-bold text-foreground">{cycle_count}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-neon-blue/10 p-2">
            <Shield className="h-5 w-5 text-neon-blue" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-bold">Warranty</p>
            <p className="text-2xl font-bold text-foreground">{warranty_years_remaining} years</p>
          </div>
        </div>
      </div>
    </div>
  )
}
