"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Wallet,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Copy,
  RefreshCw,
  User,
  Mail,
  Globe,
  LogOut,
} from "lucide-react"
import { useWeb3Auth } from "@/hooks/useWeb3Auth"
import { useWeb3AuthInvestment } from "@/hooks/useWeb3AuthInvestment"
import { DEFAULT_CHAIN } from "@/lib/web3auth/config"

interface Web3AuthConnectionModalProps {
  isOpen: boolean
  onClose: () => void
}

export function Web3AuthConnectionModal({ isOpen, onClose }: Web3AuthConnectionModalProps) {
  const { isInitialized, isConnected, isLoading, user, address, balance, error, connect, disconnect } = useWeb3Auth()

  const { getUSDTBalance } = useWeb3AuthInvestment()
  const [usdtBalance, setUsdtBalance] = useState("0.00")
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (isConnected && address) {
      updateUSDTBalance()
    }
  }, [isConnected, address])

  const updateUSDTBalance = async () => {
    try {
      const balance = await getUSDTBalance()
      setUsdtBalance(balance)
    } catch (error) {
      console.error("Error updating USDT balance:", error)
    }
  }

  const handleConnect = async () => {
    try {
      await connect()
    } catch (err) {
      console.error("Connection error:", err)
    }
  }

  const handleDisconnect = async () => {
    try {
      await disconnect()
      onClose()
    } catch (err) {
      console.error("Disconnect error:", err)
    }
  }

  const copyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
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
      case "discord":
        return "💬"
      case "github":
        return "🐙"
      default:
        return "👤"
    }
  }

  if (!isInitialized) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Wallet className="w-5 h-5 mr-2" />
              Inicializando Web3Auth
            </DialogTitle>
          </DialogHeader>
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  if (isConnected && user) {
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
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={user.profileImage || "/placeholder.svg"} alt={user.name} />
                    <AvatarFallback>
                      {user.name?.charAt(0).toUpperCase() || getProviderIcon(user.verifier)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-semibold">{user.name || "Usuario"}</div>
                    <div className="text-sm text-gray-600 flex items-center">
                      {getProviderIcon(user.verifier)} {user.verifier}
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700">
                    Conectado
                  </Badge>
                </div>

                {user.email && (
                  <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                    <Mail className="w-4 h-4" />
                    <span>{user.email}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Dirección:</span>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono">{formatAddress(address!)}</span>
                      <Button variant="ghost" size="sm" onClick={copyAddress} className="h-6 w-6 p-0">
                        {copied ? <CheckCircle2 className="h-3 w-3 text-green-600" /> : <Copy className="h-3 w-3" />}
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Red:</span>
                    <Badge variant="default">{DEFAULT_CHAIN.displayName}</Badge>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Balance {DEFAULT_CHAIN.ticker}:</span>
                    <span className="font-semibold">{balance || "0.0000"}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Balance USDT:</span>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold">{usdtBalance}</span>
                      <Button variant="ghost" size="sm" onClick={updateUSDTBalance} className="h-6 w-6 p-0">
                        <RefreshCw className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Acciones */}
            <div className="space-y-2">
              <Button
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => window.open(`${DEFAULT_CHAIN.blockExplorer}/address/${address}`, "_blank")}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Ver en Explorer
              </Button>

              <Button variant="destructive" className="w-full" onClick={handleDisconnect}>
                <LogOut className="w-4 h-4 mr-2" />
                Desconectar
              </Button>
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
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
            Conectar con Web3Auth
          </DialogTitle>
          <DialogDescription>Inicia sesión con tu cuenta favorita para acceder a la plataforma</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Información sobre Web3Auth */}
          <Alert>
            <User className="h-4 w-4" />
            <AlertDescription>
              Web3Auth te permite conectarte usando Google, Facebook, Twitter y más. No necesitas instalar extensiones.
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
              <Button className="w-full" onClick={handleConnect} disabled={isLoading}>
                {isLoading ? (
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
            <p>• Transacciones seguras en {DEFAULT_CHAIN.displayName}</p>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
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
