"use client"
import { useState, useEffect } from "react"
import { BatteryStatusCard } from "@/components/battery-status-card"
import { useWebSocket } from "@/hooks/use-websocket"
import { ChargingStationsMap } from "@/components/charging-stations-map"
import { QuickActions } from "@/components/quick-actions"
import { WeatherComponent } from "@/components/weather-component"
import { useToast } from "@/hooks/use-toast"

// Force dynamic rendering
export const dynamic = 'force-dynamic'

const MOCK_DATA = {
  timestamp: "2025-10-04T12:00:00Z",
  battery_id: "BATT-DEMO",
  battery_percent: 86,
  bhi: 85.5,
  range_km: 320,
  time_remaining_min: 210,
  last_charge: "2025-10-02T20:15:00Z",
  temperature_c: 42.3,
  voltage_v: 3.7,
  current_a: 15.8,
  soc_percent: 78,
  charging_stations: [
    {
      id: "s1",
      name: "ChargePoint A",
      lat: 19.07,
      lon: 72.88,
      distance_km: 3.2,
      connector: ["CCS", "Type2"],
      fast: true,
      recommended: true,
    },
    {
      id: "s2",
      name: "GreenCharge B",
      lat: 19.08,
      lon: 72.9,
      distance_km: 4.1,
      connector: ["Type2"],
      fast: false,
      recommended: false,
    },
    {
      id: "s3",
      name: "FastCharge C",
      lat: 19.06,
      lon: 72.87,
      distance_km: 2.8,
      connector: ["CCS", "CHAdeMO"],
      fast: true,
      recommended: true,
    },
    {
      id: "s4",
      name: "EcoCharge D",
      lat: 19.09,
      lon: 72.91,
      distance_km: 5.5,
      connector: ["Type2"],
      fast: false,
      recommended: false,
    },
  ],
}

export default function HomePage() {
  const { data, isConnected } = useWebSocket("ws://localhost:8080")
  const [lowBatteryAlert, setLowBatteryAlert] = useState(true)
  const [alertSounds, setAlertSounds] = useState(true)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    // Load localStorage value after component mounts
    const stored = localStorage.getItem("lowBatteryAlert")
    if (stored !== null) {
      setLowBatteryAlert(stored === "true")
    }
    
    const storedSounds = localStorage.getItem("alertSounds")
    if (storedSounds !== null) {
      setAlertSounds(storedSounds === "true")
    }
  }, [])
  const [selectedStation, setSelectedStation] = useState<string | null>(null)
  const { toast } = useToast()

  const displayData = data || MOCK_DATA

  const toggleLowBatteryAlert = () => {
    const newValue = !lowBatteryAlert
    setLowBatteryAlert(newValue)
    if (typeof window !== "undefined") {
      localStorage.setItem("lowBatteryAlert", String(newValue))
    }
    toast({
      title: newValue ? "Low Battery Alert Enabled" : "Low Battery Alert Disabled",
      description: newValue ? "You will be notified when battery is below 20%" : "Low battery notifications disabled",
    })
  }

  const toggleAlertSounds = () => {
    const newValue = !alertSounds
    setAlertSounds(newValue)
    if (typeof window !== "undefined") {
      localStorage.setItem("alertSounds", String(newValue))
    }
    toast({
      title: newValue ? "Alert Sounds Enabled" : "Alert Sounds Disabled",
      description: newValue ? "Audio notifications will play for critical alerts" : "Alert sounds disabled",
    })
  }

  const showLowBatteryWarning = lowBatteryAlert && displayData.battery_percent < 20

  // Prevent hydration mismatches by not rendering client-specific content until hydrated
  if (!isClient) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-green mx-auto mb-4"></div>
          <p className="text-sm text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Low Battery Warning Banner */}
      {showLowBatteryWarning && (
        <div className="mx-6 mt-4 rounded-xl border-2 border-neon-red/60 bg-neon-red/15 p-6 animate-pulse shadow-lg">
          <div className="flex items-start gap-4">
            <div className="text-neon-red text-3xl animate-bounce">⚠</div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-neon-red mb-2">CRITICAL: Low Battery Warning</h3>
              <p className="text-sm text-muted-foreground font-medium">
                Battery level is at {displayData.battery_percent}%. Please charge immediately.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content - Enhanced spacing and prominence */}
      <div className="flex-1 p-6 space-y-8 overflow-y-auto">
        {/* Top Cards Section - Larger and more prominent */}
        <div className="grid grid-cols-12 gap-8">

          {/* Battery Status - Enhanced with LIVE indicator */}
          <div className="col-span-4 rounded-xl border-2 border-border bg-panel-bg p-8 fade-green-border relative transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
            {/* LIVE Indicator */}
            {isConnected && (
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <div className="h-2 w-2 bg-neon-green rounded-full animate-pulse"></div>
                <span className="text-xs font-bold text-neon-green animate-pulse">LIVE</span>
              </div>
            )}
            <h2 className="mb-6 text-sm font-bold uppercase tracking-wider text-muted-foreground">BATTERY STATUS</h2>
            <BatteryStatusCard
              batteryPercent={displayData.battery_percent}
              healthIndex={displayData.bhi}
              status={displayData.battery_percent >= 80 ? "nominal" : displayData.battery_percent >= 50 ? "warning" : "critical"}
              isLive={isConnected}
            />
          </div>

          {/* Range and Time Remaining - Enhanced with LIVE indicator */}
          <div className="col-span-4 rounded-xl border-2 border-border bg-panel-bg p-8 fade-green-border relative transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
            {/* LIVE Indicator */}
            {isConnected && (
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <div className="h-2 w-2 bg-neon-green rounded-full animate-pulse"></div>
                <span className="text-xs font-bold text-neon-green animate-pulse">LIVE</span>
              </div>
            )}
            <h2 className="mb-6 text-sm font-bold uppercase tracking-wider text-muted-foreground">RANGE & TIME</h2>
            <div className="space-y-8">
              <div className="text-center">
                <div className="rounded-xl border-2 border-border bg-background/50 p-6 relative transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
                  {/* LIVE pulse indicator for range */}
                  {isConnected && (
                    <div className="absolute top-2 right-2">
                      <div className="h-1.5 w-1.5 bg-neon-green rounded-full animate-ping"></div>
                    </div>
                  )}
                  <div className="text-sm text-muted-foreground mb-3 uppercase tracking-wider font-bold">ESTIMATED RANGE</div>
                  <div className={`text-6xl font-bold transition-all duration-300 ${isConnected ? 'text-neon-green animate-pulse' : 'text-neon-green'}`}>
                    {displayData.range_km} <span className="text-xl font-bold text-muted-foreground">km</span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <div className="rounded-xl border-2 border-border bg-background/50 p-6 relative transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
                  {/* LIVE pulse indicator for time */}
                  {isConnected && (
                    <div className="absolute top-2 right-2">
                      <div className="h-1.5 w-1.5 bg-neon-green rounded-full animate-ping"></div>
                    </div>
                  )}
                  <div className="text-sm text-muted-foreground mb-3 uppercase tracking-wider font-bold">TIME REMAINING</div>
                  <div className={`text-6xl font-bold transition-all duration-300 ${isConnected ? 'text-neon-green animate-pulse' : 'text-neon-green'}`}>
                    {Math.floor(displayData.time_remaining_min / 60)}h {displayData.time_remaining_min % 60}m
                  </div>
                </div>
              </div>
              
              {/* Weather Component */}
              <WeatherComponent className="text-center" />
            </div>
          </div>

          {/* Settings - Enhanced */}
          <div className="col-span-4 rounded-xl border-2 border-border bg-panel-bg p-8 fade-green-border transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
            <h2 className="mb-6 text-sm font-bold uppercase tracking-wider text-muted-foreground">SETTINGS</h2>
            <div className="space-y-4">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 relative">
                  {/* Circular progress ring */}
                  <svg width="64" height="64" viewBox="0 0 64 64" className="absolute inset-0">
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="rgba(16,185,129,0.2)"
                      strokeWidth="4"
                      fill="none"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#10b981"
                      strokeWidth="4"
                      fill="none"
                      strokeDasharray={176}
                      strokeDashoffset={44}
                      strokeLinecap="round"
                      className="transform -rotate-90"
                      style={{ transformOrigin: "32px 32px" }}
                    />
                  </svg>
                  {/* Shield icon */}
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    className="text-neon-green relative z-10"
                    fill="currentColor"
                  >
                    <path d="M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1ZM10 17L6 13L7.41 11.59L10 14.17L16.59 7.58L18 9L10 17Z" />
                  </svg>
                </div>
                <div className="text-sm font-bold text-neon-green mb-1">Active</div>
                <div className="text-xs text-muted-foreground font-bold">5yr remaining</div>
              </div>
              
              <div className="pt-2">
                <div className="rounded-xl border border-border bg-background/50 p-4">
                  <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-bold">LAST CHARGE</div>
                  <div className="text-lg font-bold text-foreground">
                    {new Date(displayData.last_charge).toLocaleDateString('en-US', { 
                      month: '2-digit', 
                      day: '2-digit', 
                      year: 'numeric' 
                    })}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(displayData.last_charge).toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: true
                    })}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div>
                  <div className="text-sm text-foreground font-bold">Low Battery Alert</div>
                  <div className="text-xs text-muted-foreground font-bold">Notify below 20%</div>
                </div>
                <button
                  onClick={toggleLowBatteryAlert}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    lowBatteryAlert ? "bg-neon-green" : "bg-muted"
                  }`}
                  aria-label="Toggle low battery alert"
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      lowBatteryAlert ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div className="text-sm text-foreground font-bold">Alert Sounds</div>
                <button
                  onClick={toggleAlertSounds}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    alertSounds ? "bg-neon-green" : "bg-muted"
                  }`}
                  aria-label="Toggle alert sounds"
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      alertSounds ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <QuickActions />

        {/* Charging Stations */}
        <ChargingStationsMap
          stations={displayData.charging_stations}
          selectedStation={selectedStation}
          onSelectStation={setSelectedStation}
        />
      </div>
    </div>
  )
}