"use client"

import { useState } from "react"
import { MapPin, Navigation, Zap } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { ChargingStation } from "@/hooks/use-websocket"

interface ChargingStationsMapProps {
  stations: ChargingStation[]
  selectedStation: string | null
  onSelectStation: (id: string | null) => void
}

export function ChargingStationsMap({ stations, selectedStation, onSelectStation }: ChargingStationsMapProps) {
  const [filterFast, setFilterFast] = useState(false)
  const { toast } = useToast()

  const filteredStations = filterFast ? stations.filter((s) => s.fast) : stations

  const handleNavigate = (station: ChargingStation) => {
    toast({
      title: "Navigation Started (Simulated)",
      description: `Navigating to ${station.name} - ETA: ${Math.ceil(station.distance_km * 2)} minutes`,
    })
  }

  return (
    <div className="rounded-xl border border-border bg-panel-bg p-6 fade-green-border transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">NEAREST CHARGING STATIONS</h2>
        <button
          onClick={() => setFilterFast(!filterFast)}
          className={`px-3 py-1 text-xs font-mono rounded border transition-all ${
            filterFast
              ? "bg-neon-green/20 border-neon-green text-neon-green"
              : "bg-background border-border text-muted-foreground"
          }`}
        >
          {filterFast ? "SHOWING FAST ONLY" : "SHOW FAST ONLY"}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Map Placeholder */}
        <div className="rounded-xl border border-border bg-background/50 p-4 relative h-[400px]">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">Static Map Placeholder</p>
              <p className="text-xs text-muted-foreground mt-1">{filteredStations.length} stations nearby</p>
            </div>
          </div>
          {/* Simulated markers */}
          <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-neon-green rounded-full animate-pulse" />
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-neon-amber rounded-full" />
          <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-neon-green rounded-full animate-pulse" />
          <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-muted-foreground rounded-full" />
        </div>

        {/* Stations List */}
        <div className="space-y-3 max-h-[400px] overflow-y-auto">
          {filteredStations.map((station) => (
            <div
              key={station.id}
              onClick={() => onSelectStation(station.id === selectedStation ? null : station.id)}
              className={`rounded-xl border p-4 cursor-pointer transition-all ${
                station.id === selectedStation
                  ? "border-neon-green bg-neon-green/10"
                  : "border-border bg-background/50 hover:border-neon-green/50"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-foreground">{station.name}</h3>
                    {station.recommended && (
                      <span className="text-xs px-2 py-0.5 rounded bg-neon-green/20 text-neon-green border border-neon-green/30">
                        RECOMMENDED
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 font-bold">{station.distance_km} km away</p>
                </div>
                {station.fast && <Zap className="h-4 w-4 text-neon-amber" />}
              </div>
              <div className="flex items-center gap-2 mb-3">
                {station.connector.map((conn) => (
                  <span key={conn} className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground">
                    {conn}
                  </span>
                ))}
              </div>
              {station.id === selectedStation && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleNavigate(station)
                  }}
                  className="w-full px-3 py-2 text-xs font-mono rounded bg-neon-green/20 border border-neon-green text-neon-green hover:bg-neon-green/30 transition-all flex items-center justify-center gap-2"
                >
                  <Navigation className="h-3 w-3" />
                  NAVIGATE (SIMULATED)
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
