"use client"

import { useState, useEffect, useRef } from 'react'

interface CountUpOptions {
  duration?: number // Animation duration in milliseconds
  easing?: (t: number) => number // Easing function
  onComplete?: () => void // Callback when animation completes
  startOnMount?: boolean // Whether to start animation immediately
}

export function useCountUp(
  targetValue: number,
  options: CountUpOptions = {}
) {
  const {
    duration = 1000,
    easing = (t: number) => t * t * (3 - 2 * t), // Smooth ease-in-out
    onComplete,
    startOnMount = true
  } = options

  const [displayValue, setDisplayValue] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const animationRef = useRef<number>()
  const startTimeRef = useRef<number>()
  const startValueRef = useRef(0)

  const animate = (timestamp: number) => {
    if (!startTimeRef.current) {
      startTimeRef.current = timestamp
      startValueRef.current = displayValue
    }

    const elapsed = timestamp - startTimeRef.current
    const progress = Math.min(elapsed / duration, 1)
    const easedProgress = easing(progress)

    const currentValue = startValueRef.current + (targetValue - startValueRef.current) * easedProgress

    setDisplayValue(currentValue)

    if (progress < 1) {
      animationRef.current = requestAnimationFrame(animate)
    } else {
      setIsAnimating(false)
      setDisplayValue(targetValue)
      onComplete?.()
    }
  }

  const startAnimation = () => {
    if (isAnimating) return

    setIsAnimating(true)
    startTimeRef.current = undefined
    animationRef.current = requestAnimationFrame(animate)
  }

  const resetAnimation = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }
    setIsAnimating(false)
    setDisplayValue(0)
    startTimeRef.current = undefined
  }

  useEffect(() => {
    if (startOnMount && targetValue > 0) {
      // Small delay to allow for component mount
      const timer = setTimeout(() => {
        startAnimation()
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [targetValue, startOnMount])

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return {
    displayValue,
    isAnimating,
    startAnimation,
    resetAnimation
  }
}

// Utility function for formatting display values
export function formatCountUpValue(value: number, decimals: number = 1): string {
  return value.toFixed(decimals)
}