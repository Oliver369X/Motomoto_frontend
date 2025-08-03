"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Clock, ExternalLink, Zap } from "lucide-react"

interface TransactionStep {
  id: number
  title: string
  description: string
  status: "pending" | "processing" | "completed"
  txHash?: string
  gasUsed?: string
  cost?: string
}

export function TransactionSimulator() {
  const [isRunning, setIsRunning] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [steps, setSteps] = useState<TransactionStep[]>([
    {
      id: 1,
      title: "Aprobar USDT",
      description: "Autorizando el smart contract para usar tus tokens USDT",
      status: "pending",
    },
    {
      id: 2,
      title: "Validar Inversión",
      description: "Verificando monto mínimo y disponibilidad de la propiedad",
      status: "pending",
    },
    {
      id: 3,
      title: "Ejecutar Inversión",
      description: "Transfiriendo fondos al contrato de inversión",
      status: "pending",
    },
    {
      id: 4,
      title: "Confirmar Transacción",
      description: "Esperando confirmación en la blockchain",
      status: "pending",
    },
  ])

  const generateTxHash = () => `0x${Math.random().toString(16).substr(2, 64)}`
  const generateGasUsed = () => `${Math.floor(Math.random() * 50000 + 21000).toLocaleString()}`
  const generateCost = () => `$${(Math.random() * 2 + 0.5).toFixed(2)}`

  const simulateTransaction = async () => {
    setIsRunning(true)
    setCurrentStep(0)

    // Reset all steps
    setSteps((prev) =>
      prev.map((step) => ({
        ...step,
        status: "pending" as const,
        txHash: undefined,
        gasUsed: undefined,
        cost: undefined,
      })),
    )

    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i)

      // Set current step to processing
      setSteps((prev) => prev.map((step, index) => (index === i ? { ...step, status: "processing" as const } : step)))

      // Simulate processing time
      await new Promise((resolve) => setTimeout(resolve, 2000 + Math.random() * 1000))

      // Complete current step
      setSteps((prev) =>
        prev.map((step, index) =>
          index === i
            ? {
                ...step,
                status: "completed" as const,
                txHash: generateTxHash(),
                gasUsed: generateGasUsed(),
                cost: generateCost(),
              }
            : step,
        ),
      )
    }

    setIsRunning(false)
  }

  const getStepIcon = (step: TransactionStep, index: number) => {
    if (step.status === "completed") {
      return <CheckCircle className="w-5 h-5 text-green-600" />
    } else if (step.status === "processing") {
      return <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-600"></div>
    } else {
      return (
        <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center text-xs font-medium text-gray-500">
          {index + 1}
        </div>
      )
    }
  }

  const getStepBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completado</Badge>
      case "processing":
        return <Badge className="bg-blue-100 text-blue-800">Procesando...</Badge>
      default:
        return <Badge variant="outline">Pendiente</Badge>
    }
  }

  const progress = (steps.filter((s) => s.status === "completed").length / steps.length) * 100

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Zap className="w-5 h-5 text-yellow-500" />
          <span>Simulador de Transacciones</span>
          <Badge variant="outline" className="ml-auto">
            Scaffold-ETH ⚡
          </Badge>
        </CardTitle>
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Progreso de Transacción</span>
            <span>{Math.round(progress)}% Completado</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Transaction Steps */}
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-start space-x-4 p-4 rounded-lg border bg-gray-50">
              <div className="flex-shrink-0 mt-1">{getStepIcon(step, index)}</div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900">{step.title}</h4>
                  {getStepBadge(step.status)}
                </div>

                <p className="text-sm text-gray-600 mb-2">{step.description}</p>

                {step.status === "completed" && step.txHash && (
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <span>TX Hash:</span>
                      <code className="bg-gray-200 px-1 rounded">
                        {step.txHash.slice(0, 10)}...{step.txHash.slice(-6)}
                      </code>
                      <a
                        href={`https://mumbai.polygonscan.com/tx/${step.txHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span>Gas: {step.gasUsed}</span>
                      <span>Costo: {step.cost}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Control Button */}
        <div className="flex justify-center">
          <Button
            onClick={simulateTransaction}
            disabled={isRunning}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8"
          >
            {isRunning ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Simulando Transacción...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Iniciar Simulación</span>
              </div>
            )}
          </Button>
        </div>

        {/* Network Info */}
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 text-sm text-blue-800">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
            <span className="font-medium">Red: Mumbai Testnet (Polygon)</span>
          </div>
          <p className="text-xs text-blue-600 mt-1">
            Simulación realista de transacciones en blockchain usando Scaffold-ETH
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
