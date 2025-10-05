"use client"

import { memo } from "react"
import { useCountUp, formatCountUpValue } from "@/hooks/use-count-up"

interface BatteryHealthGaugeProps {
  value: number
  status: "nominal" | "warning" | "critical"
  lastUpdated: string
  size?: "default" | "large"
}

export const BatteryHealthGauge = memo(function BatteryHealthGauge({
  value,
  status,
  lastUpdated,
  size = "default",
}: BatteryHealthGaugeProps) {
  // 2. Metric Value Count-Up Animation for BHI gauge
  const { displayValue: animatedValue, isAnimating } = useCountUp(value, {
    duration: 2000,
    startOnMount: true
  })

  const statusColors = {
    nominal: "text-neon-green",
    warning: "text-neon-amber",
    critical: "text-neon-red",
  }

  const borderColors = {
    nominal: "border-neon-green",
    warning: "border-neon-amber",
    critical: "border-neon-red",
  }

  const glowColors = {
    nominal: "shadow-[0_0_30px_rgba(16,185,129,0.5)]",
    warning: "shadow-[0_0_30px_rgba(255,165,0,0.5)]",
    critical: "shadow-[0_0_30px_rgba(255,0,0,0.5)]",
  }

  const sizeClasses = {
    default: "h-[280px] w-[280px]",
    large: "h-[320px] w-[320px]",
  }

  const textSizes = {
    default: "text-6xl",
    large: "text-7xl",
  }

  const percentSizes = {
    default: "text-2xl",
    large: "text-3xl",
  }

  return (
    <div
      className={`bhi-gauge ${status === 'critical' ? 'gauge-critical' : status === 'warning' ? 'gauge-warning' : 'gauge-good'} green-glow relative flex items-center justify-center rounded-full border-4 bg-background p-6 ${sizeClasses[size]} ${borderColors[status]} ${glowColors[status]} interactive-card`}
      role="status"
      aria-live="polite"
      aria-label={`Battery Health Index: ${value} percent, ${status}`}
    >
      <div className="text-center">
        <div className="mb-2">
          <span className={`metric-value font-bold font-mono ${textSizes[size]} ${statusColors[status]} ${isAnimating ? 'metric-counting' : 'metric-final'}`}>{formatCountUpValue(animatedValue, 0)}</span>
          <span className={`font-mono ${percentSizes[size]} ${statusColors[status]}`}>%</span>
        </div>
        <div className="mb-2">
          <span className={`text-xs font-mono uppercase tracking-widest ${statusColors[status]}`}>{status}</span>
        </div>
        <div className="text-xs text-muted-foreground font-mono">Cell Imbalance: 1.2mV</div>
      </div>
    </div>
  )
})
