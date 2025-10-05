import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { Sidebar } from "@/components/sidebar"
import { NavbarWrapper } from "@/components/navbar-wrapper"
import { Toaster } from "@/components/ui/toaster"
import { PageTransition } from "@/components/page-transition"
import "./globals.css"

const dmSans = DM_Sans({ 
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-dm-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "ChargeIndia Dashboard",
  description: "Real-time Battery Health Monitoring System",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${dmSans.variable} font-sans antialiased`}>
        <div className="flex min-h-screen bg-background">
          <Sidebar />
          <div className="flex-1 flex flex-col">
            <NavbarWrapper />
            <div className="flex-1">
              <PageTransition>
                <Suspense fallback={null}>{children}</Suspense>
              </PageTransition>
            </div>
          </div>
        </div>
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
