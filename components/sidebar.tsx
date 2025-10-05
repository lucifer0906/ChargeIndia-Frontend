"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Home, Battery, Lightbulb, AlertTriangle } from "lucide-react"

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { href: "/home", label: "HOME", icon: Home },
    { href: "/battery-details", label: "BATTERY DETAILS", icon: Battery },
    { href: "/recommendations", label: "RECOMMENDATIONS", icon: Lightbulb },
    { href: "/alerts", label: "ALERTS", icon: AlertTriangle },
  ]

  return (
    <aside
      className={`border-r border-sidebar-border bg-sidebar-bg transition-all duration-300 ease-in-out ${
        collapsed ? "w-[80px]" : "w-[240px]"
      }`}
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-sidebar-border p-6">
          {!collapsed && <h1 className="text-lg font-bold tracking-tight text-neon-green">ChargeIndia</h1>}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="rounded-lg p-2 hover:bg-panel-bg transition-colors"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            ) : (
              <ChevronLeft className="h-5 w-5 text-muted-foreground" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 p-4">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-neon-green/20 text-neon-green border border-neon-green/30"
                    : "text-muted-foreground hover:bg-panel-bg hover:text-foreground"
                }`}
                title={collapsed ? item.label : undefined}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}
