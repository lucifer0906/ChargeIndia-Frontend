"use client"

import { memo } from "react"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts"

interface BhiDataPoint {
  t: string
  value: number
}

interface BhiTrendChartProps {
  data: BhiDataPoint[]
}

export const BhiTrendChart = memo(function BhiTrendChart({ data }: BhiTrendChartProps) {
  const chartData = data.map((point) => ({
    time: new Date(point.t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    value: point.value,
  }))

  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" opacity={0.3} />
          <XAxis
            dataKey="time"
            stroke="#888"
            tick={{ fill: "#888", fontSize: 10 }}
            tickLine={{ stroke: "#888" }}
            interval="preserveStartEnd"
          />
          <YAxis
            stroke="#888"
            tick={{ fill: "#888", fontSize: 10 }}
            tickLine={{ stroke: "#888" }}
            domain={[0, 100]}
            label={{ value: "BHI %", angle: -90, position: "insideLeft", fill: "#888", fontSize: 10 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1a1a1a",
              border: "1px solid #10b981",
              borderRadius: "4px",
              fontSize: "12px",
            }}
            labelStyle={{ color: "#888" }}
            itemStyle={{ color: "#10b981" }}
            formatter={(value: number) => [`${value.toFixed(1)}%`, "BHI"]}
          />
          <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
})
