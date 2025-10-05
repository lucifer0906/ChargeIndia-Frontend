"use client"

import { useState } from "react"
import { Leaf, Zap } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function QuickActions() {
  const [ecoMode, setEcoMode] = useState(false)
  const { toast } = useToast()

  const toggleEcoMode = () => {
    setEcoMode(!ecoMode)
    toast({
      title: ecoMode ? "Eco Mode Disabled" : "Eco Mode Enabled",
      description: ecoMode ? "Switched to normal driving mode" : "Battery optimization enabled",
    })
  }

  const findFastCharger = () => {
    toast({
      title: "Finding Fast Chargers (Simulated)",
      description: "Filtering charging stations to show fast chargers only",
    })
  }

  return (
    <div className="rounded-xl border border-border bg-panel-bg p-6 fade-green-border transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
      <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">QUICK ACTIONS</h2>
      <div className="flex gap-4">
        <button
          onClick={toggleEcoMode}
          className={`btn-neon flex-1 px-4 py-3 rounded-xl border transition-all flex items-center justify-center gap-2 ${
            ecoMode
              ? "bg-neon-green/20 border-neon-green text-neon-green"
              : "bg-background border-border text-foreground hover:border-neon-green/50"
          }`}
        >
          <Leaf className="h-5 w-5" />
          <span className="text-sm font-medium">{ecoMode ? "ECO MODE ON" : "SWITCH TO ECO MODE"}</span>
        </button>
        <button
          onClick={findFastCharger}
          className="btn-neon flex-1 px-4 py-3 rounded-xl border bg-background border-border text-foreground hover:border-neon-amber/50 transition-all flex items-center justify-center gap-2"
        >
          <Zap className="h-5 w-5 text-neon-amber" />
          <span className="text-sm font-medium">FIND NEAREST FAST CHARGER</span>
        </button>
      </div>
    </div>
  )
}
