"use client"

import { useEffect, useState, useRef } from "react"

export interface ChargingStation {
  id: string
  name: string
  lat: number
  lon: number
  distance_km: number
  connector: string[]
  fast: boolean
  recommended: boolean
}

export interface BatteryData {
  timestamp: string
  battery_id: string
  battery_percent: number
  bhi: number
  bhi_history?: Array<{
    t: string
    value: number
  }>
  range_km: number
  time_remaining_min: number
  last_charge: string
  temperature_c: number
  voltage_v: number
  current_a: number
  soc_percent: number
  cycle_count?: number
  capacity_kwh?: number
  health_percent?: number
  warranty_years_remaining?: number
  consumption_breakdown?: {
    drive: number
    ac: number
    infotainment: number
    other: number
  }
  risk_counts?: {
    low: number
    medium: number
    high: number
  }
  anomalies: Array<{
    id: string
    type: string
    severity: "low" | "medium" | "high"
    desc: string
    timestamp: string
  }>
  alerts: Array<{
    id: string
    severity: "low" | "medium" | "high"
    message: string
    timestamp: string
    acknowledged: boolean
  }>
  recommendation: {
    text: string
    confidence: number
    applied?: boolean
  }
  recommendation_history?: Array<{
    text: string
    confidence: number
    applied: boolean
    timestamp: string
  }>
  actionable_insights: string[]
  charging_stations: ChargingStation[]
  metrics_history?: Array<{
    timestamp: string
    voltage: number
    current: number
    temperature: number
  }>
}

export function useWebSocket(url: string) {
  const [data, setData] = useState<BatteryData | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const wsRef = useRef<WebSocket | null>(null)
  const reconnectTimeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    function connect() {
      try {
        const ws = new WebSocket(url)
        wsRef.current = ws

        ws.onopen = () => {
          console.log("[v0] WebSocket connected")
          setIsConnected(true)
        }

        ws.onmessage = (event) => {
          try {
            const parsedData = JSON.parse(event.data)
            setData(parsedData)
          } catch (error) {
            console.error("[v0] Failed to parse WebSocket message:", error)
          }
        }

        // Updated error handling
        ws.onerror = () => {
          // Silently handle error - connection status is shown in UI
          setIsConnected(false)
        }

        ws.onclose = () => {
          console.log("[v0] WebSocket disconnected - will retry in 5s")
          setIsConnected(false)

          // Updated reconnect timeout
          reconnectTimeoutRef.current = setTimeout(() => {
            connect()
          }, 5000)
        }
      } catch (error) {
        console.error("[v0] Failed to create WebSocket:", error)
        setIsConnected(false)
      }
    }

    connect()

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current)
      }
      if (wsRef.current) {
        wsRef.current.close()
      }
    }
  }, [url])

  return { data, isConnected }
}
