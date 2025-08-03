"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Calculator, TrendingUp } from "lucide-react"
import Link from "next/link"

export function CalculatorWidget() {
  const [investment, setInvestment] = useState([1000])
  const [interestRate] = useState(11) // Tasa promedio de la plataforma

  const monthlyReturn = (investment[0] * interestRate) / 100 / 12
  const annualReturn = (investment[0] * interestRate) / 100

  return (
    <Card className="w-full max-w-md mx-auto shadow-xl">
      <CardHeader className="text-center">
        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Calculator className="w-6 h-6 text-green-600" />
        </div>
        <CardTitle className="text-2xl">Calcula tu Potencial</CardTitle>
        <CardDescription>Descubre cuánto podrías ganar invirtiendo en inmuebles</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label htmlFor="investment">Monto de Inversión (USDT)</Label>
          <div className="space-y-3">
            <Input
              id="investment"
              type="number"
              value={investment[0]}
              onChange={(e) => setInvestment([Number.parseInt(e.target.value) || 0])}
              className="text-lg font-semibold"
            />
            <Slider
              value={investment}
              onValueChange={setInvestment}
              max={10000}
              min={100}
              step={100}
              className="w-full"
            />
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Tasa Anual Promedio:</span>
            <span className="font-semibold text-green-600">{interestRate}%</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Ganancia Mensual:</span>
            <span className="font-semibold">${monthlyReturn.toFixed(2)} USDT</span>
          </div>

          <div className="flex justify-between items-center border-t pt-3">
            <span className="font-medium">Ganancia Anual:</span>
            <span className="text-xl font-bold text-green-600">${annualReturn.toFixed(2)} USDT</span>
          </div>
        </div>

        <Button className="w-full" size="lg" asChild>
          <Link href="/marketplace">
            <TrendingUp className="mr-2 w-4 h-4" />
            Ver Oportunidades Reales
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
