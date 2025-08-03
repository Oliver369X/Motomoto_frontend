import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { ScaffoldProvider } from "@/components/scaffold-provider"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Hipoteca 🦛 - Plataforma de Inversión Inmobiliaria",
  description: "Invierte en propiedades inmobiliarias verificadas con tecnología blockchain. Powered by Scaffold-ETH.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <ScaffoldProvider>
          <Navigation />
          <main>{children}</main>
          <Toaster />
        </ScaffoldProvider>
      </body>
    </html>
  )
}
