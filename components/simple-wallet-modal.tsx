"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wallet, Loader2, CheckCircle2, AlertCircle, User, Globe, LogOut } from "lucide-react"

interface SimpleWalletModalProps {
  isOpen: boolean
  onClose: () => void
}

// Simulación simple de Web3Auth sin las dependencias problemáticas
interface MockWeb3AuthState {
  isConnected: boolean
  isLoading: boolean
  user: {
    name?: string
    email?: string
    profileImage?: string
    verifier: string
  } | null
  address: string | null
  balance: string | null
  error: string | null
}

export function SimpleWalletModal({ isOpen, onClose }: SimpleWalletModalProps) {
  const [state, setState] = useState<MockWeb3AuthState>({
    isConnected: false,
    isLoading: false,
    user: null,
    address: null,
    balance: null,
    error: null,
  })

  const handleConnect = async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))

    try {
      // Simular conexión
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Simular datos de usuario conectado
      setState({
        isConnected: true,
        isLoading: false,
        user: {
          name: "Usuario Demo",
          email: "demo@example.com",
          profileImage: "/placeholder.svg?height=40&width=40",
          verifier: "google",
        },
        address: "0x1234567890123456789012345678901234567890",
        balance: "0.5000",
        error: null,
      })
    } catch (error: any) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: error.message || "Error al conectar",
      }))
    }
  }

  const handleDisconnect = () => {
    setState({
      isConnected: false,
      isLoading: false,
      user: null,
      address: null,
      balance: null,
      error: null,
    })
    onClose()
  }

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  const getProviderIcon = (verifier: string) => {
    switch (verifier) {
      case "google":
        return "🔍"
      case "facebook":
        return "📘"
      case "twitter":
        return "🐦"
      default:
        return "👤"
    }
  }

  if (state.isConnected && state.user) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Wallet className="w-5 h-5 mr-2" />
              Cuenta Conectada
            </DialogTitle>
            <DialogDescription>Gestiona tu conexión y revisa tu información</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Información del Usuario */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">{getProviderIcon(state.user.verifier)}</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">{state.user.name || "Usuario"}</div>
                    <div className="text-sm text-gray-600 flex items-center">
                      {getProviderIcon(state.user.verifier)} {state.user.verifier}
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700">
                    Conectado
                  </Badge>
                </div>

                {state.user.email && (
                  <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                    <span>{state.user.email}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Dirección:</span>
                    <span className="font-mono">{formatAddress(state.address!)}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Red:</span>
                    <Badge variant="default">Polygon Mumbai</Badge>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Balance MATIC:</span>
                    <span className="font-semibold">{state.balance || "0.0000"}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Balance USDT:</span>
                    <span className="font-semibold">1,250.00</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Acciones */}
            <div className="space-y-2">
              <Button variant="destructive" className="w-full" onClick={handleDisconnect}>
                <LogOut className="w-4 h-4 mr-2" />
                Desconectar
              </Button>
            </div>

            {state.error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{state.error}</AlertDescription>
              </Alert>
            )}
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Wallet className="w-5 h-5 mr-2" />
            Conectar Wallet
          </DialogTitle>
          <DialogDescription>Inicia sesión con tu cuenta favorita para acceder a la plataforma</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Información sobre Web3Auth */}
          <Alert>
            <User className="h-4 w-4" />
            <AlertDescription>
              Conecta usando Google, Facebook, Twitter y más. No necesitas instalar extensiones.
            </AlertDescription>
          </Alert>

          {/* Características */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span>Login Social</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span>Sin Extensiones</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span>Wallet Automática</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span>Seguro</span>
            </div>
          </div>

          {/* Botón de Conexión */}
          <Card className="cursor-pointer hover:bg-gray-50 transition-colors">
            <CardContent className="p-4">
              <Button className="w-full" onClick={handleConnect} disabled={state.isLoading}>
                {state.isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Conectando...
                  </>
                ) : (
                  <>
                    <Globe className="w-4 h-4 mr-2" />
                    Conectar con Web3Auth
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Información adicional */}
          <div className="text-sm text-gray-600 space-y-2">
            <p>• Elige entre Google, Facebook, Twitter, Discord y más</p>
            <p>• Tu wallet se crea automáticamente</p>
            <p>• Transacciones seguras en blockchain</p>
          </div>

          {state.error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}

          <div className="text-center">
            <Button variant="ghost" onClick={onClose}>
              Cancelar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
