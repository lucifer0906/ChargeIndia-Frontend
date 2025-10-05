"use client"

import { memo } from "react"
import { useCountUp, formatCountUpValue } from "@/hooks/use-count-up"

interface BatteryStatusCardProps {
  batteryPercent: number
  healthIndex: number
  status: "nominal" | "warning" | "critical"
  isLive?: boolean
}

export const BatteryStatusCard = memo(function BatteryStatusCard({
  batteryPercent,
  healthIndex,
  status,
  isLive = false,
}: BatteryStatusCardProps) {
  // 2. Metric Value Count-Up Animation
  const { displayValue: animatedBatteryPercent, isAnimating: batteryAnimating } = useCountUp(batteryPercent, {
    duration: 2000,
    startOnMount: true
  })

  const { displayValue: animatedHealthIndex, isAnimating: healthAnimating } = useCountUp(healthIndex, {
    duration: 2500,
    startOnMount: true
  })

  const strokeColors = {
    nominal: "#10b981", // neon-green
    warning: "#f59e0b", // neon-amber  
    critical: "#ef4444", // neon-red
  }

  const textColors = {
    nominal: "text-neon-green",
    warning: "text-neon-amber",
    critical: "text-neon-red",
  }

  // Calculate the stroke dash array for the circular progress
  const radius = 80
  const circumference = 2 * Math.PI * radius
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (animatedBatteryPercent / 100) * circumference

  return (
    <div className="flex items-center justify-center relative">
      {/* Small LIVE pulse indicator */}
      {isLive && (
        <div className="absolute top-0 right-0 z-10">
          <div className="h-2 w-2 bg-neon-green rounded-full animate-ping"></div>
        </div>
      )}
      <div className="text-center">
        {/* Circular Progress Ring with Battery Icon */}
        <div className="relative inline-block">
          <svg
            width="200"
            height="200"
            viewBox="0 0 200 200"
            className="transform -rotate-90"
          >
            {/* Background Circle */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="4"
              fill="none"
            />
            {/* Progress Circle */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke={strokeColors[status]}
              strokeWidth="4"
              fill="none"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
              style={{
                filter: `drop-shadow(0 0 8px ${strokeColors[status]}40)`
              }}
            />
          </svg>
          
          {/* Battery Icon in Center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              {/* Battery Icon */}
              <div className="mb-1">
                <svg
                  width="40"
                  height="24"
                  viewBox="0 0 40 24"
                  className={`mx-auto ${textColors[status]}`}
                  fill="currentColor"
                >
                  {/* Battery Body */}
                  <rect
                    x="2"
                    y="4"
                    width="32"
                    height="16"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                  {/* Battery Tip */}
                  <rect
                    x="36"
                    y="8"
                    width="2"
                    height="8"
                    rx="1"
                    fill="currentColor"
                  />
                  {/* Battery Fill Level */}
                  <rect
                    x="4"
                    y="6"
                    width={Math.max(0, (animatedBatteryPercent / 100) * 28)}
                    height="12"
                    rx="1"
                    fill="currentColor"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
              </div>
              <div className={`text-sm text-muted-foreground transition-all duration-300 ${isLive ? 'animate-pulse' : ''}`}>
                {formatCountUpValue(animatedBatteryPercent, 0)}%
              </div>
            </div>
          </div>
        </div>

        {/* Battery Percentage */}
        <div className="mt-4">
          <div className={`metric-value text-5xl font-bold transition-all duration-300 ${textColors[status]} ${isLive ? 'animate-pulse' : ''} ${batteryAnimating ? 'metric-counting' : 'metric-final'}`}>
            {formatCountUpValue(animatedBatteryPercent, 0)}%
          </div>
        </div>

        {/* Status Text */}
        <div className="mt-2 text-sm text-muted-foreground font-bold">
          The battery is in use
        </div>

        {/* Battery Health Index */}
        <div className="mt-4 text-center">
          <div className="rounded-xl border border-border bg-background/50 p-4 relative">
            {/* Tiny pulse for health index when live */}
            {isLive && (
              <div className="absolute top-1 right-1">
                <div className="h-1 w-1 bg-neon-green rounded-full animate-ping"></div>
              </div>
            )}
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1 font-bold">
              BATTERY HEALTH INDEX
            </div>
            <div className={`metric-value text-2xl font-bold transition-all duration-300 ${textColors[status]} ${isLive ? 'animate-pulse' : ''} ${healthAnimating ? 'metric-counting' : 'metric-final'}`}>
              {formatCountUpValue(animatedHealthIndex, 1)}%
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})