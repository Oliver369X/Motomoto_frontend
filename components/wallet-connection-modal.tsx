"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useScaffold } from "@/components/scaffold-provider"
import { useToast } from "@/hooks/use-toast"

interface WalletConnectionModalProps {
  isOpen: boolean
  onClose: () => void
}

const walletOptions = [
  {
    id: "metamask",
    name: "MetaMask",
    icon: "🦊",
    description: "Conectar usando MetaMask",
  },
  {
    id: "web3auth",
    name: "Web3Auth",
    icon: "🔐",
    description: "Conectar con email o redes sociales",
  },
  {
    id: "walletconnect",
    name: "WalletConnect",
    icon: "📱",
    description: "Escanear con tu wallet móvil",
  },
  {
    id: "coinbase",
    name: "Coinbase Wallet",
    icon: "🔵",
    description: "Conectar con Coinbase Wallet",
  },
]

export function WalletConnectionModal({ isOpen, onClose }: WalletConnectionModalProps) {
  const [isConnecting, setIsConnecting] = useState(false)
  const [connectingWallet, setConnectingWallet] = useState<string | null>(null)
  const { connect } = useScaffold()
  const { toast } = useToast()

  const handleConnect = async (walletId: string) => {
    setIsConnecting(true)
    setConnectingWallet(walletId)

    try {
      toast({
        title: "🔄 Conectando Wallet",
        description: `Conectando con ${walletOptions.find((w) => w.id === walletId)?.name}...`,
      })

      await connect(walletId)

      toast({
        title: "🎉 ¡Wallet Conectada!",
        description: "Tu wallet se ha conectado exitosamente",
      })

      onClose()
    } catch (error) {
      toast({
        title: "❌ Error de Conexión",
        description: "No se pudo conectar la wallet. Intenta nuevamente.",
        variant: "destructive",
      })
    } finally {
      setIsConnecting(false)
      setConnectingWallet(null)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <span className="text-2xl">🦛</span>
            <span>Conectar Wallet</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <p className="text-sm text-gray-600 mb-4">
            Elige tu método preferido para conectar tu wallet y comenzar a invertir
          </p>

          {walletOptions.map((wallet) => (
            <Button
              key={wallet.id}
              variant="outline"
              className="w-full justify-start h-auto p-4 hover:bg-purple-50 hover:border-purple-200 bg-transparent"
              onClick={() => handleConnect(wallet.id)}
              disabled={isConnecting}
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{wallet.icon}</span>
                <div className="text-left">
                  <div className="font-medium">{wallet.name}</div>
                  <div className="text-sm text-gray-500">{wallet.description}</div>
                </div>
                {isConnecting && connectingWallet === wallet.id && (
                  <div className="ml-auto">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-600"></div>
                  </div>
                )}
              </div>
            </Button>
          ))}

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-start space-x-2">
              <span className="text-blue-600">ℹ️</span>
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">Powered by Scaffold-ETH ⚡</p>
                <p>Conectando a Mumbai Testnet para demostración</p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
