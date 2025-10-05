"use client"

import { XAxis, YAxis, CartesianGrid, ResponsiveContainer, Area, AreaChart, Tooltip } from "recharts"
import { ChartContainer } from "@/components/ui/chart"
import { useState } from "react"

interface MetricsChartProps {
  data: Array<{
    timestamp: string
    voltage: number
    current: number
    temperature: number
  }>
}

const CustomTooltip = ({ active, payload, label, unit, metricLabel }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black/90 border border-white/20 rounded-lg p-3 shadow-xl backdrop-blur-sm">
        <p className="text-xs text-muted-foreground mb-1 font-mono">{label}</p>
        <p className="text-sm font-bold font-mono" style={{ color: payload[0].stroke }}>
          {metricLabel}: {payload[0].value.toFixed(2)} {unit}
        </p>
      </div>
    )
  }
  return null
}

export function MetricsChart({ data }: MetricsChartProps) {
  const [activeMetric, setActiveMetric] = useState<"voltage" | "current" | "temperature">("voltage")

  const chartData = data.map((d) => ({
    time: new Date(d.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    voltage: d.voltage,
    current: d.current,
    temperature: d.temperature,
  }))

  const latestData = data[data.length - 1]
  const previousData = data[data.length - 10] || data[0]

  const metrics = {
    voltage: {
      current: latestData.voltage,
      previous: previousData.voltage,
      label: "Voltage",
      unit: "V",
      color: "#22c55e",
      gradient: "from-green-500/20 to-transparent",
    },
    current: {
      current: latestData.current,
      previous: previousData.current,
      label: "Current",
      unit: "A",
      color: "#f59e0b",
      gradient: "from-amber-500/20 to-transparent",
    },
    temperature: {
      current: latestData.temperature,
      previous: previousData.temperature,
      label: "Temperature",
      unit: "°C",
      color: "#ef4444",
      gradient: "from-red-500/20 to-transparent",
    },
  }

  const currentMetric = metrics[activeMetric]
  const change = currentMetric.current - currentMetric.previous
  const changePercent = ((change / currentMetric.previous) * 100).toFixed(2)

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            {Object.entries(metrics).map(([key, metric]) => (
              <button
                key={key}
                onClick={() => setActiveMetric(key as typeof activeMetric)}
                className={`px-3 py-1 rounded text-xs font-mono transition-all ${
                  activeMetric === key
                    ? "bg-white/10 text-white"
                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                }`}
              >
                {metric.label}
              </button>
            ))}
          </div>
          <div className="text-3xl font-bold font-mono" style={{ color: currentMetric.color }}>
            {currentMetric.current.toFixed(2)}
            <span className="text-lg ml-1">{currentMetric.unit}</span>
          </div>
          <div className="text-sm text-muted-foreground font-mono mt-1">
            <span className={change >= 0 ? "text-green-500" : "text-red-500"}>
              {change >= 0 ? "+" : ""}
              {change.toFixed(2)} ({changePercent}%)
            </span>
            {" · last 60 readings"}
          </div>
        </div>
      </div>

      <ChartContainer
        config={{
          [activeMetric]: {
            label: currentMetric.label,
            color: currentMetric.color,
          },
        }}
        className="h-[280px] w-full"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`gradient-${activeMetric}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={currentMetric.color} stopOpacity={0.3} />
                <stop offset="100%" stopColor={currentMetric.color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.1} vertical={false} />
            <XAxis
              dataKey="time"
              stroke="hsl(var(--muted-foreground))"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
              tickMargin={8}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              domain={["auto", "auto"]}
            />
            <Tooltip
              content={<CustomTooltip unit={currentMetric.unit} metricLabel={currentMetric.label} />}
              cursor={{
                stroke: currentMetric.color,
                strokeWidth: 1,
                strokeDasharray: "4 4",
              }}
            />
            <Area
              type="monotone"
              dataKey={activeMetric}
              stroke={currentMetric.color}
              strokeWidth={2.5}
              fill={`url(#gradient-${activeMetric})`}
              dot={false}
              activeDot={{
                r: 4,
                fill: currentMetric.color,
                stroke: "#0A0A0A",
                strokeWidth: 2,
              }}
              style={{
                filter: `drop-shadow(0 0 4px ${currentMetric.color}40)`,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  )
}
