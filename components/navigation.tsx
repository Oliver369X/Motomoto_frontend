"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Home, Building, Calculator, LayoutDashboard, LogIn, Wallet } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function Navigation() {
  const pathname = usePathname()
  const { toast } = useToast()
  const [isConnected, setIsConnected] = useState(false)

  const handleConnect = () => {
    setIsConnected(true)
    toast({
      title: "Wallet conectada",
      description: "Tu wallet ha sido conectada exitosamente",
    })
  }

  const navItems = [
    { name: "Inicio", href: "/", icon: Home },
    { name: "Marketplace", href: "/marketplace", icon: Building },
    { name: "Calculadora", href: "/calculadora", icon: Calculator },
    { name: "Dashboard", href: "/dashboard/investor", icon: LayoutDashboard },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2 md:gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64">
              <div className="flex items-center gap-2 mb-8">
                <span className="text-2xl">🦛</span>
                <span className="font-bold text-xl">Hipoteca</span>
              </div>
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-2 text-sm ${
                        pathname === item.href ? "text-purple-600 font-medium" : "text-gray-600"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.name}
                    </Link>
                  )
                })}
                <div className="border-t my-2"></div>
                {isConnected ? (
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <Wallet className="h-4 w-4" />
                    <span>0x1a2...3b4c</span>
                  </div>
                ) : (
                  <Button onClick={handleConnect} className="bg-purple-600 hover:bg-purple-700 w-full">
                    <Wallet className="h-4 w-4 mr-2" />
                    Conectar Wallet
                  </Button>
                )}
              </nav>
            </SheetContent>
          </Sheet>
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🦛</span>
            <span className="font-bold text-xl hidden md:inline">Hipoteca</span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm ${pathname === item.href ? "text-purple-600 font-medium" : "text-gray-600"}`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {isConnected ? (
            <Button variant="outline" className="hidden md:flex bg-transparent">
              <Wallet className="h-4 w-4 mr-2 text-green-600" />
              <span className="text-xs">0x1a2...3b4c</span>
            </Button>
          ) : (
            <Button onClick={handleConnect} className="hidden md:flex bg-purple-600 hover:bg-purple-700">
              <Wallet className="h-4 w-4 mr-2" />
              Conectar Wallet
            </Button>
          )}
          {!isConnected && (
            <Link href="/auth/login">
              <Button variant="outline">
                <LogIn className="h-4 w-4 md:mr-2" />
                <span className="hidden md:inline">Iniciar Sesión</span>
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
