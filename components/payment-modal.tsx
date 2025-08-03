"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Card, CardContent } from "@/components/ui/card"
import { DollarSign, Wallet, CheckCircle2, AlertCircle, Loader2, CreditCard } from "lucide-react"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  paymentAmount: number
  dueDate: string
  propertyName: string
}

export function PaymentModal({ isOpen, onClose, paymentAmount, dueDate, propertyName }: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<"wallet" | "bank">("wallet")
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "success" | "error">("idle")
  const [walletAddress, setWalletAddress] = useState("")

  const handlePayment = async () => {
    setIsProcessing(true)
    setPaymentStatus("processing")

    try {
      // Simular procesamiento de pago
      await new Promise((resolve) => setTimeout(resolve, 3000))

      setPaymentStatus("success")

      setTimeout(() => {
        onClose()
        setPaymentStatus("idle")
        setIsProcessing(false)
      }, 2000)
    } catch (error) {
      setPaymentStatus("error")
      setIsProcessing(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <DollarSign className="w-5 h-5 mr-2" />
            Realizar Pago
          </DialogTitle>
          <DialogDescription>Pago mensual para {propertyName}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Resumen del Pago */}
          <Card>
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monto a Pagar:</span>
                  <span className="text-2xl font-bold">${paymentAmount.toFixed(2)} USDT</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fecha de Vencimiento:</span>
                  <span className="font-medium">{dueDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Concepto:</span>
                  <span className="font-medium">Pago Mensual</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Método de Pago */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Método de Pago</Label>

            <div className="grid gap-3">
              <button
                onClick={() => setPaymentMethod("wallet")}
                className={`p-4 border rounded-lg text-left transition-colors ${
                  paymentMethod === "wallet" ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Wallet className="w-5 h-5 text-blue-600" />
                  <div>
                    <div className="font-medium">Wallet de Criptomonedas</div>
                    <div className="text-sm text-gray-600">Pago directo desde tu wallet</div>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setPaymentMethod("bank")}
                className={`p-4 border rounded-lg text-left transition-colors ${
                  paymentMethod === "bank" ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <CreditCard className="w-5 h-5 text-green-600" />
                  <div>
                    <div className="font-medium">Transferencia Bancaria</div>
                    <div className="text-sm text-gray-600">Transferencia a cuenta designada</div>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Detalles del Método Seleccionado */}
          {paymentMethod === "wallet" && (
            <div className="space-y-3">
              <Label htmlFor="wallet">Dirección de tu Wallet</Label>
              <Input
                id="wallet"
                placeholder="0x..."
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
              />
              <Alert>
                <Wallet className="h-4 w-4" />
                <AlertDescription>
                  Asegúrate de tener suficiente USDT en tu wallet para completar el pago.
                </AlertDescription>
              </Alert>
            </div>
          )}

          {paymentMethod === "bank" && (
            <Alert>
              <CreditCard className="h-4 w-4" />
              <AlertDescription>
                Te enviaremos los datos bancarios por email para realizar la transferencia.
              </AlertDescription>
            </Alert>
          )}

          {/* Estados de Pago */}
          {paymentStatus === "error" && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>Error al procesar el pago. Por favor intenta nuevamente.</AlertDescription>
            </Alert>
          )}

          {paymentStatus === "success" && (
            <Alert className="border-green-200 bg-green-50">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                ¡Pago procesado exitosamente! Recibirás una confirmación por email.
              </AlertDescription>
            </Alert>
          )}

          {/* Botones de Acción */}
          <div className="flex space-x-3">
            <Button variant="outline" className="flex-1 bg-transparent" onClick={onClose} disabled={isProcessing}>
              Cancelar
            </Button>
            <Button
              className="flex-1"
              onClick={handlePayment}
              disabled={isProcessing || (paymentMethod === "wallet" && !walletAddress)}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Procesando...
                </>
              ) : (
                <>
                  <DollarSign className="w-4 h-4 mr-2" />
                  Pagar ${paymentAmount.toFixed(2)}
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
