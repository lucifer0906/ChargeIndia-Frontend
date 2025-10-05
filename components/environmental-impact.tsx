'use client'

import { useState, useEffect } from 'react'
import { Leaf, TreePine, Info } from 'lucide-react'
import { useWebSocket } from '@/hooks/use-websocket'

interface EnvironmentalImpactProps {
  co2Saved?: number // in tons
  treesEquivalent?: number
  targetCo2?: number // target in tons
  className?: string
}

export function EnvironmentalImpact({ 
  co2Saved = 1.2, 
  treesEquivalent = 18, 
  targetCo2 = 2,
  className = "" 
}: EnvironmentalImpactProps) {
  const { isConnected } = useWebSocket("ws://localhost:8080")
  
  // Animation states
  const [animatedCo2, setAnimatedCo2] = useState(0.001) // Start from 1kg (0.001 tons)
  const [animatedTrees, setAnimatedTrees] = useState(0)
  const [animatedProgress, setAnimatedProgress] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)

  const progressPercentage = Math.min((co2Saved / targetCo2) * 100, 100)
  const remainingCo2 = Math.max(targetCo2 - animatedCo2, 0)

  // Animation effect
  useEffect(() => {
    if (!hasAnimated) {
      setHasAnimated(true)
      
      const animationDuration = 2000 // 2 seconds
      const startTime = Date.now()
      const startCo2 = 0.001 // 1kg in tons
      
      const animate = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / animationDuration, 1)
        
        // Easing function for smooth animation
        const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)
        const easedProgress = easeOutCubic(progress)
        
        // Animate CO2 value
        const currentCo2 = startCo2 + (co2Saved - startCo2) * easedProgress
        setAnimatedCo2(currentCo2)
        
        // Animate trees (proportional to CO2)
        const currentTrees = Math.round(treesEquivalent * easedProgress)
        setAnimatedTrees(currentTrees)
        
        // Animate progress bar
        const currentProgress = progressPercentage * easedProgress
        setAnimatedProgress(currentProgress)
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      
      // Start animation after a small delay
      setTimeout(() => {
        requestAnimationFrame(animate)
      }, 300)
    }
  }, [co2Saved, treesEquivalent, progressPercentage, hasAnimated])

  return (
    <div className={`rounded-xl border border-border bg-panel-bg p-6 fade-green-border relative transition-all duration-300 ${className}`} style={{ boxShadow: '0 4px 20px rgba(0, 255, 157, 0.08)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 157, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 157, 0.08)'}>
      {/* LIVE Indicator for Environmental Impact */}
      {isConnected && (
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <div className="h-1.5 w-1.5 bg-neon-green rounded-full animate-pulse"></div>
          <span className="text-xs font-bold text-neon-green animate-pulse">LIVE</span>
        </div>
      )}
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          ENVIRONMENTAL IMPACT
        </h2>
        <Info className="h-4 w-4 text-muted-foreground" />
      </div>

      {/* Main CO2 Achievement */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Leaf className="h-6 w-6 text-neon-green" />
          <span className="text-2xl font-bold text-neon-green">
            {animatedCo2 < 0.01 
              ? `${(animatedCo2 * 1000).toFixed(0)}kg` 
              : `${animatedCo2.toFixed(2)} tons`} CO₂ Saved
          </span>
        </div>
        
        {/* Trees Equivalent */}
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <span className="text-sm font-bold">Equivalent to planting {animatedTrees} trees</span>
          <TreePine className="h-4 w-4 text-neon-green" />
        </div>
      </div>

      {/* Progress Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-muted-foreground">
            Progress to {targetCo2} tons CO₂
          </span>
          <span className="text-sm font-bold text-neon-green">
            {Math.round(animatedProgress)}%
          </span>
        </div>

        {/* Progress Bar */}
        <div className="relative h-3 bg-border rounded-full overflow-hidden">
          <div 
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-neon-green to-green-400 transition-all duration-200 ease-out"
            style={{ width: `${animatedProgress}%` }}
          />
        </div>

        {/* Remaining */}
        <div className="text-left">
          <span className="text-sm font-bold text-muted-foreground">
            {remainingCo2.toFixed(1)} tons to go
          </span>
        </div>
      </div>
    </div>
  )
}