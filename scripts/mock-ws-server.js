// Mock WebSocket Server for ChargeIndia Dashboard
// Run with: node scripts/mock-ws-server.js

const WebSocket = require("ws")

const wss = new WebSocket.Server({ port: 8080 })

console.log("🔋 ChargeIndia Mock WebSocket Server running on ws://localhost:8080")

// Simulation state
let updateCount = 0
let baseTemp = 38.5
let baseVoltage = 52.0
let baseSoc = 75
let batteryPercent = 86
let anomalyCounter = 1
let alertCounter = 1
let bhiHistory = []

// Calculate BHI based on battery metrics
function calculateBHI(temp, voltage, soc) {
  const tempNorm = Math.max(0, Math.min(100, (temp - 20) * 2))
  const voltageNorm = Math.max(0, Math.min(100, Math.abs(voltage - 52) * 10))
  const socNorm = soc

  const bhi = Math.max(0, Math.min(100, 100 - (0.5 * tempNorm + 0.3 * voltageNorm + 0.2 * (100 - socNorm))))

  return Math.round(bhi * 10) / 10
}

// Calculate range and time remaining based on battery percent
function calculateRangeAndTime(batteryPercent) {
  const baseRange = 400 // km at 100%
  const range = Math.round((batteryPercent / 100) * baseRange)
  
  // Assume average consumption of 20 km/h for time remaining
  const timeRemaining = Math.round((range / 20) * 60) // minutes
  
  return { range, timeRemaining }
}

// Generate metrics history
function generateMetricsHistory() {
  const history = []
  for (let i = 59; i >= 0; i--) {
    history.push({
      timestamp: new Date(Date.now() - i * 5000).toISOString(),
      voltage: baseVoltage + Math.sin(i / 10) * 2,
      current: 15.8 + Math.cos(i / 8) * 2.5,
      temperature: baseTemp + Math.sin(i / 12) * 3.5,
    })
  }
  return history
}

// Mock charging stations
const chargingStations = [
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
    lon: 72.90,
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
]

// Generate realistic battery data
function generateBatteryData(scenario = "normal") {
  updateCount++

  // Apply scenario-based variations
  if (scenario === "temp_spike" && updateCount % 15 === 0) {
    baseTemp += 8 // Simulate temperature spike
  } else if (scenario === "voltage_drop" && updateCount % 20 === 0) {
    baseVoltage -= 3 // Simulate voltage drop
  } else if (scenario === "low_battery") {
    batteryPercent = Math.max(5, batteryPercent - 2)
    baseSoc = Math.max(10, baseSoc - 2)
  } else {
    // Normal drift
    baseTemp += (Math.random() - 0.5) * 0.5
    baseVoltage += (Math.random() - 0.5) * 0.2
    baseSoc += (Math.random() - 0.52) * 0.3 // Slight discharge trend
    batteryPercent += (Math.random() - 0.52) * 0.3
  }

  // Keep values in realistic ranges
  baseTemp = Math.max(20, Math.min(65, baseTemp))
  baseVoltage = Math.max(48, Math.min(54, baseVoltage))
  baseSoc = Math.max(10, Math.min(100, baseSoc))
  batteryPercent = Math.max(5, Math.min(100, batteryPercent))

  const bhi = calculateBHI(baseTemp, baseVoltage, baseSoc)
  
  // Update BHI history
  const now = new Date().toISOString()
  bhiHistory.push({ t: now, value: bhi })
  if (bhiHistory.length > 100) {
    bhiHistory.shift()
  }

  const { range, timeRemaining } = calculateRangeAndTime(batteryPercent)

  // Generate anomalies based on conditions
  const anomalies = []
  const alerts = []

  if (baseTemp > 50) {
    const anomaly = {
      id: `a${anomalyCounter++}`,
      type: "temp_spike",
      severity: baseTemp > 55 ? "high" : "medium",
      desc: `Temperature elevated to ${baseTemp.toFixed(1)}°C`,
      timestamp: new Date().toISOString(),
    }
    anomalies.push(anomaly)

    if (baseTemp > 55) {
      alerts.push({
        id: `alert${alertCounter++}`,
        severity: "high",
        message: `Critical temperature: ${baseTemp.toFixed(1)}°C detected`,
        timestamp: new Date().toISOString(),
        acknowledged: false,
      })
    }
  }

  if (baseVoltage < 50) {
    const anomaly = {
      id: `a${anomalyCounter++}`,
      type: "voltage_drop",
      severity: baseVoltage < 49 ? "high" : "medium",
      desc: `Voltage dropped to ${baseVoltage.toFixed(1)}V`,
      timestamp: new Date().toISOString(),
    }
    anomalies.push(anomaly)

    if (baseVoltage < 49) {
      alerts.push({
        id: `alert${alertCounter++}`,
        severity: "high",
        message: `Critical voltage drop: ${baseVoltage.toFixed(1)}V`,
        timestamp: new Date().toISOString(),
        acknowledged: false,
      })
    }
  }

  if (batteryPercent < 20) {
    anomalies.push({
      id: `a${anomalyCounter++}`,
      type: "low_soc",
      severity: batteryPercent < 15 ? "high" : "medium",
      desc: `Battery level critically low: ${batteryPercent.toFixed(1)}%`,
      timestamp: new Date().toISOString(),
    })
    
    if (batteryPercent < 15) {
      alerts.push({
        id: `alert${alertCounter++}`,
        severity: "high",
        message: `Critical battery level: ${batteryPercent.toFixed(1)}%`,
        timestamp: new Date().toISOString(),
        acknowledged: false,
      })
    }
  }

  // Generate recommendation based on BHI and conditions
  let recommendation = {
    text: "Battery operating normally",
    confidence: 0.95,
    applied: false,
  }

  if (bhi < 50) {
    recommendation = {
      text: "Immediate maintenance required - reduce load and inspect battery",
      confidence: 0.92,
      applied: false,
    }
  } else if (bhi < 80) {
    recommendation = {
      text: "Switch to slow charging mode and monitor temperature",
      confidence: 0.88,
      applied: false,
    }
  } else if (baseTemp > 45) {
    recommendation = {
      text: "Switch to slow charging due to high temperature",
      confidence: 0.86,
      applied: false,
    }
  }

  // Generate actionable insights
  const insights = []
  if (baseTemp > 45) {
    insights.push("Delay fast charging for 30 minutes")
  }
  if (baseVoltage < 51) {
    insights.push("Check battery connections and terminals")
  }
  if (batteryPercent < 30) {
    insights.push("Schedule charging within next 2 hours")
  }

  // Risk counts
  const riskCounts = {
    low: anomalies.filter(a => a.severity === "low").length + Math.floor(Math.random() * 5) + 8,
    medium: anomalies.filter(a => a.severity === "medium").length + Math.floor(Math.random() * 3) + 2,
    high: anomalies.filter(a => a.severity === "high").length,
  }

  return {
    timestamp: new Date().toISOString(),
    battery_id: "BATT-1023",
    battery_percent: Math.round(batteryPercent * 10) / 10,
    bhi,
    bhi_history: bhiHistory.slice(-20), // Last 20 readings
    range_km: range,
    time_remaining_min: timeRemaining,
    last_charge: "2025-10-02T20:15:00Z",
    temperature_c: Math.round(baseTemp * 10) / 10,
    voltage_v: Math.round(baseVoltage * 10) / 10,
    current_a: Math.round((12 + Math.random() * 8) * 10) / 10,
    soc_percent: Math.round(baseSoc * 10) / 10,
    cycle_count: 412 + Math.floor(updateCount / 100),
    capacity_kwh: 72,
    health_percent: Math.max(85, Math.min(95, 92 - (updateCount / 1000))),
    warranty_years_remaining: 3,
    consumption_breakdown: {
      drive: 70 + Math.floor(Math.random() * 10) - 5,
      ac: 15 + Math.floor(Math.random() * 10) - 5,
      infotainment: 10 + Math.floor(Math.random() * 5) - 2,
      other: 5 + Math.floor(Math.random() * 5) - 2,
    },
    risk_counts: riskCounts,
    anomalies,
    alerts,
    recommendation,
    recommendation_history: [
      {
        text: "Switch to trickle charging",
        confidence: 0.82,
        applied: false,
        timestamp: new Date(Date.now() - 120000).toISOString(),
      },
      {
        text: "Pause charging for 5 min",
        confidence: 0.75,
        applied: true,
        timestamp: new Date(Date.now() - 180000).toISOString(),
      },
    ],
    actionable_insights: insights,
    charging_stations: chargingStations,
    metrics_history: generateMetricsHistory(),
  }
}

wss.on("connection", (ws) => {
  console.log("✅ Client connected")

  // Send initial state
  ws.send(JSON.stringify(generateBatteryData("normal")))

  // Send updates every 2 seconds
  const interval = setInterval(() => {
    if (ws.readyState === WebSocket.OPEN) {
      // Cycle through scenarios for demo purposes
      let scenario = "normal"
      if (updateCount % 50 === 20) {
        scenario = "temp_spike"
        console.log("🔥 Simulating temperature spike...")
      } else if (updateCount % 50 === 35) {
        scenario = "voltage_drop"
        console.log("⚡ Simulating voltage drop...")
      } else if (updateCount % 100 === 80) {
        scenario = "low_battery"
        console.log("🪫 Simulating low battery scenario...")
      }

      const data = generateBatteryData(scenario)
      ws.send(JSON.stringify(data))
    }
  }, 2000)

  ws.on("close", () => {
    console.log("❌ Client disconnected")
    clearInterval(interval)
  })

  ws.on("error", (error) => {
    console.error("WebSocket error:", error)
    clearInterval(interval)
  })
})

wss.on("error", (error) => {
  console.error("Server error:", error)
})

console.log("📊 Server will simulate:")
console.log("  - Normal operation with gradual drift")
console.log("  - Temperature spike every ~40 seconds")
console.log("  - Voltage drop every ~70 seconds")
console.log("  - Low battery scenario every ~200 seconds")
console.log("  - Critical alerts when thresholds exceeded")
console.log("  - Complete data contract with all required fields")
