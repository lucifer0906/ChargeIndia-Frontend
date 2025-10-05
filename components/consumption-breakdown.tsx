"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

interface ConsumptionBreakdownProps {
  consumption: {
    drive: number
    ac: number
    infotainment: number
    other: number
  }
}

export function ConsumptionBreakdown({ consumption }: ConsumptionBreakdownProps) {
  const data = [
    { name: "Drive", value: consumption.drive, color: "#10b981" },
    { name: "AC/HVAC", value: consumption.ac, color: "#00bfff" },
    { name: "Infotainment", value: consumption.infotainment, color: "#a78bfa" },
    { name: "Other", value: consumption.other, color: "#ffa500" },
  ]

  return (
    <div className="rounded-xl border border-border bg-panel-bg p-6 fade-green-border transition-all duration-300" style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
      <h2 className="mb-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">
        BATTERY CONSUMPTION BY SYSTEM
      </h2>
      <div className="grid grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(props: any) => `${props.name}: ${(props.percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Breakdown List */}
        <div className="space-y-4">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-foreground font-bold">{item.name}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-32 bg-muted rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{ width: `${item.value}%`, backgroundColor: item.color }}
                  />
                </div>
                <span className="text-sm font-bold text-foreground w-12 text-right">{item.value}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
