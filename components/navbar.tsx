"use client"

import { usePathname } from "next/navigation"

interface NavbarProps {
  isConnected?: boolean
  className?: string
}

export function Navbar({ isConnected = false, className = "" }: NavbarProps) {
  const pathname = usePathname()
  
  // Get page name from pathname
  const getPageName = (path: string) => {
    switch (path) {
      case "/home":
        return "Dashboard"
      case "/battery-details":
        return "Battery Details"
      case "/recommendations":
        return "Recommendations"
      case "/alerts":
        return "Alerts"
      default:
        return "Dashboard"
    }
  }

  const pageName = getPageName(pathname)

  return (
    <header className={`border-b border-border bg-panel-bg px-6 py-4 flex-shrink-0 ${className}`}>
      <div className="flex items-center justify-between">
        {/* Left side - Connection status */}
        <div className="flex items-center gap-2">
          <div
            className={`h-2 w-2 rounded-full ${isConnected ? "bg-neon-green" : "bg-amber"} ${!isConnected && "animate-pulse"}`}
          />
          <span className="text-sm text-muted-foreground">
            {isConnected ? "Live Data" : "Mock Data"}
          </span>
        </div>

        {/* Right side - Page name */}
        <div className="text-right">
          <h1 className="text-lg font-bold text-foreground">{pageName}</h1>
        </div>
      </div>
    </header>
  )
}