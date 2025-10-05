'use client'

import { useState, useEffect } from 'react'
import { Cloud, Sun, CloudRain, CloudSnow, Wind, Droplets, MapPin, Loader2, Thermometer } from 'lucide-react'

interface WeatherData {
  location: string
  temperature: number
  condition: string
  description: string
  humidity: number
  windSpeed: number
  icon: string
}

interface WeatherComponentProps {
  className?: string
}

export function WeatherComponent({ className = "" }: WeatherComponentProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadWeather = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Get user's location or use default (Mumbai)
        const defaultLat = parseFloat(process.env.NEXT_PUBLIC_DEFAULT_LAT || "19.0760")
        const defaultLon = parseFloat(process.env.NEXT_PUBLIC_DEFAULT_LON || "72.8777")
        
        const weatherData = await fetchWeatherData(defaultLat, defaultLon)
        setWeather(weatherData)
      } catch (err) {
        console.error('Failed to load weather:', err)
        setError("Failed to fetch weather data")
      } finally {
        setLoading(false)
      }
    }

    loadWeather()
    
    // Set up auto-refresh interval (default 5 minutes)
    const interval = setInterval(loadWeather, parseInt(process.env.NEXT_PUBLIC_WEATHER_UPDATE_INTERVAL || "300000"))
    
    return () => clearInterval(interval)
  }, [])

  const fetchWeatherData = async (lat: number, lon: number): Promise<WeatherData> => {
    const apiKey = process.env.NEXT_PUBLIC_OPENWEATHERMAP_API_KEY

    if (!apiKey) {
      console.warn('OpenWeatherMap API key not found, using mock data')
      // Return mock data when API key is not available
      return {
        location: "Mumbai, IN",
        temperature: 28,
        condition: "partly-cloudy",
        description: "Partly Cloudy",
        humidity: 65,
        windSpeed: 12,
        icon: "partly-cloudy"
      }
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
      )

      if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`)
      }

      const data = await response.json()

      // Map OpenWeatherMap weather conditions to our simplified icons
      const getWeatherIcon = (weatherMain: string, weatherId: number): string => {
        switch (weatherMain.toLowerCase()) {
          case 'clear':
            return 'sunny'
          case 'clouds':
            return weatherId === 801 ? 'partly-cloudy' : 'cloudy'
          case 'rain':
          case 'drizzle':
            return 'rainy'
          case 'thunderstorm':
            return 'stormy'
          case 'snow':
            return 'snowy'
          case 'mist':
          case 'fog':
          case 'haze':
            return 'foggy'
          default:
            return 'partly-cloudy'
        }
      }

      const weatherData: WeatherData = {
        location: `${data.name}, ${data.sys.country}`,
        temperature: Math.round(data.main.temp),
        condition: data.weather[0].main.toLowerCase(),
        description: data.weather[0].description
          .split(' ')
          .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' '),
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
        icon: getWeatherIcon(data.weather[0].main, data.weather[0].id)
      }

      return weatherData
    } catch (err) {
      console.error('Weather API error:', err)
      
      // Return fallback data on error
      return {
        location: "Location unavailable",
        temperature: 25,
        condition: "partly-cloudy",
        description: "Weather unavailable",
        humidity: 60,
        windSpeed: 10,
        icon: "partly-cloudy"
      }
    }
  }

  const getWeatherIcon = (iconType: string) => {
    switch (iconType) {
      case "sunny":
        return <Sun className="h-6 w-6 text-yellow-500" />
      case "cloudy":
        return <Cloud className="h-6 w-6 text-gray-400" />
      case "rainy":
        return <CloudRain className="h-6 w-6 text-blue-400" />
      case "snowy":
        return <CloudSnow className="h-6 w-6 text-blue-200" />
      case "partly-cloudy":
      default:
        return <Cloud className="h-6 w-6 text-gray-300" />
    }
  }

  if (loading) {
    return (
      <div className={`${className}`}>
        <div className="rounded-xl border border-border bg-background/50 p-4">
          <div className="flex items-center justify-center">
            <Loader2 className="h-4 w-4 animate-spin text-neon-green" />
            <span className="ml-2 text-xs text-muted-foreground font-bold">Loading weather...</span>
          </div>
        </div>
      </div>
    )
  }

  if (error || !weather) {
    return (
      <div className={`${className}`}>
        <div className="rounded-xl border border-border bg-background/50 p-4">
          <div className="text-center">
            <Cloud className="h-6 w-6 text-gray-400 mx-auto mb-2" />
            <span className="text-xs text-muted-foreground font-bold">Weather unavailable</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`${className}`}>
      <div className="rounded-xl border border-border bg-background/50 p-4">
        <div className="space-y-3">
          {/* Location */}
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-neon-green" />
            <span className="text-xs text-muted-foreground font-bold">{weather.location}</span>
          </div>
          
          {/* Weather main info */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {getWeatherIcon(weather.icon)}
              <div>
                <div className="text-lg font-bold text-foreground">{weather.temperature}°C</div>
                <div className="text-xs text-muted-foreground font-bold">{weather.description}</div>
              </div>
            </div>
            
            {/* Additional details */}
            <div className="text-right">
              <div className="flex items-center gap-1 mb-1">
                <Droplets className="h-3 w-3 text-blue-400" />
                <span className="text-xs text-muted-foreground font-bold">{weather.humidity}%</span>
              </div>
              <div className="flex items-center gap-1">
                <Wind className="h-3 w-3 text-blue-400" />
                <span className="text-xs text-muted-foreground font-bold">{weather.windSpeed} km/h</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}