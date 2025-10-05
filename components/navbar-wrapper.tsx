"use client"

import { useWebSocket } from "@/hooks/use-websocket"
import { Navbar } from "@/components/navbar"

export function NavbarWrapper() {
  const { isConnected } = useWebSocket("ws://localhost:8080")
  
  return <Navbar isConnected={isConnected} />
}