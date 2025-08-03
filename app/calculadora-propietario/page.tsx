"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Home, Download, Share } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import Link from "next/link"

export default function CalculadoraPropietarioPage() {
  const [propertyValue, setPropertyValue] = useState([100000])
  const [loanAmount, setLoanAmount] = useState([50000])
  const [interestRate, setInterestRate] = useState([11])
  const [loanTerm, setLoanTerm] = useState([36])
  const [paymentFrequency, setPaymentFrequency] = useState("monthly")

  // Cálculos
  const ltv = (loanAmount[0] / propertyValue[0]) * 100
  const monthlyRate = interestRate[0] / 100 / 12
  const totalPayments = loanTerm[0]

  // Fórmula de pago mensual
  const monthlyPayment =
    (loanAmount[0] * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments))) /
    (Math.pow(1 + monthlyRate, totalPayments) - 1)

  const totalInterest = monthlyPayment * totalPayments - loanAmount[0]
  const totalAmount = loanAmount[0] + totalInterest

  // Datos para gráficos
  const generateAmortizationData = () => {
    const data = []
    let remainingBalance = loanAmount[0]

    for (let month = 0; month <= loanTerm[0]; month++) {
      if (month === 0) {
        data.push({
          month,
          balance: remainingBalance,
          principal: 0,
          interest: 0,
          payment: 0,
        })
      } else {
        const interestPayment = remainingBalance * monthlyRate
        const principalPayment = monthlyPayment - interestPayment
        remainingBalance -= principalPayment

        data.push({
          month,
          balance: Math.max(0, remainingBalance),
          principal: principalPayment,
          interest: interestPayment,
          payment: monthlyPayment,
        })
      }
    }
    return data
  }

  const amortizationData = generateAmortizationData()

  // Comparación de escenarios
  const scenarios = [
    { name: "24 meses", months: 24, rate: 12 },
    { name: "36 meses", months: 36, rate: 11 },
    { name: "48 meses", months: 48, rate: 10.5 },
    { name: "60 meses", months: 60, rate: 10 },
  ]

  const scenarioData = scenarios.map((scenario) => {
    const monthlyRate = scenario.rate / 100 / 12
    const payment =
      (loanAmount[0] * (monthlyRate * Math.pow(1 + monthlyRate, scenario.months))) /
      (Math.pow(1 + monthlyRate, scenario.months) - 1)
    const totalInterest = payment * scenario.months - loanAmount[0]

    return {
      name: scenario.name,
      monthlyPayment: payment,
      totalInterest: totalInterest,
      totalAmount: loanAmount[0] + totalInterest,
    }
  })

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-4xl">🦛</span>
            </div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">Calculadora para Propietarios</h1>
              <p className="text-xl text-gray-600">Calcula los pagos de tu hipoteca y planifica tu financiamiento</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Panel de Control */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Home className="w-5 h-5 mr-2" />
                  Datos de tu Propiedad
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label>Valor de la Propiedad (USDT)</Label>
                  <Input
                    type="number"
                    value={propertyValue[0]}
                    onChange={(e) => setPropertyValue([Number.parseInt(e.target.value) || 0])}
                    className="text-lg font-semibold"
                  />
                  <Slider
                    value={propertyValue}
                    onValueChange={setPropertyValue}
                    max={500000}
                    min={50000}
                    step={5000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>$50K</span>
                    <span>$500K</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Monto del Préstamo (USDT)</Label>
                  <Input
                    type="number"
                    value={loanAmount[0]}
                    onChange={(e) => setLoanAmount([Number.parseInt(e.target.value) || 0])}
                    className="text-lg font-semibold"
                  />
                  <Slider
                    value={loanAmount}
                    onValueChange={setLoanAmount}
                    max={propertyValue[0] * 0.7}
                    min={10000}
                    step={1000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>$10K</span>
                    <span>${Math.round((propertyValue[0] * 0.7) / 1000)}K</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Tasa de Interés Anual (%)</Label>
                  <Input
                    type="number"
                    value={interestRate[0]}
                    onChange={(e) => setInterestRate([Number.parseFloat(e.target.value) || 0])}
                    step="0.1"
                    className="text-lg font-semibold"
                  />
                  <Slider
                    value={interestRate}
                    onValueChange={setInterestRate}
                    max={15}
                    min={8}
                    step={0.1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>8%</span>
                    <span>15%</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Plazo del Préstamo (Meses)</Label>
                  <Input
                    type="number"
                    value={loanTerm[0]}
                    onChange={(e) => setLoanTerm([Number.parseInt(e.target.value) || 0])}
                    className="text-lg font-semibold"
                  />
                  <Slider value={loanTerm} onValueChange={setLoanTerm} max={60} min={12} step={6} className="w-full" />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>12 meses</span>
                    <span>60 meses</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Frecuencia de Pago</Label>
                  <Select value={paymentFrequency} onValueChange={setPaymentFrequency}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Mensual</SelectItem>
                      <SelectItem value="quarterly">Trimestral</SelectItem>
                      <SelectItem value="annual">Anual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Resultados Rápidos */}
                <div className="bg-purple-50 rounded-lg p-4 space-y-3">
                  <h4 className="font-semibold text-purple-800">Resumen del Préstamo</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>LTV (Loan-to-Value):</span>
                      <span className="font-semibold">{ltv.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pago Mensual:</span>
                      <span className="font-semibold">${monthlyPayment.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total de Intereses:</span>
                      <span className="font-semibold text-red-600">${totalInterest.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span>Total a Pagar:</span>
                      <span className="text-lg font-bold text-purple-600">${totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Download className="w-4 h-4 mr-2" />
                    Exportar
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Share className="w-4 h-4 mr-2" />
                    Compartir
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Visualizaciones */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="amortization" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="amortization">Amortización</TabsTrigger>
                <TabsTrigger value="scenarios">Escenarios</TabsTrigger>
                <TabsTrigger value="breakdown">Desglose</TabsTrigger>
              </TabsList>

              <TabsContent value="amortization" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Tabla de Amortización</CardTitle>
                    <CardDescription>Evolución del saldo y pagos a lo largo del tiempo</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={amortizationData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip
                            formatter={(value, name) => [
                              `$${Number(value).toFixed(2)}`,
                              name === "balance"
                                ? "Saldo Pendiente"
                                : name === "principal"
                                  ? "Capital"
                                  : name === "interest"
                                    ? "Interés"
                                    : "Pago",
                            ]}
                          />
                          <Line type="monotone" dataKey="balance" stroke="#8B5CF6" strokeWidth={3} name="balance" />
                          <Line type="monotone" dataKey="principal" stroke="#10B981" strokeWidth={2} name="principal" />
                          <Line type="monotone" dataKey="interest" stroke="#EF4444" strokeWidth={2} name="interest" />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="scenarios" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Comparación de Escenarios</CardTitle>
                    <CardDescription>Compara diferentes plazos y tasas para tu préstamo</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={scenarioData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip formatter={(value) => [`$${Number(value).toFixed(2)}`, "Pago Mensual"]} />
                          <Bar dataKey="monthlyPayment" fill="#8B5CF6" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                      {scenarioData.map((scenario, index) => (
                        <div key={scenario.name} className="text-center p-4 border rounded-lg">
                          <div className="font-semibold text-lg">{scenario.name}</div>
                          <div className="text-sm text-gray-600 mb-2">{scenarios[index].rate}% anual</div>
                          <div className="text-xl font-bold text-purple-600">${scenario.monthlyPayment.toFixed(0)}</div>
                          <div className="text-sm text-gray-600">pago mensual</div>
                          <div className="text-sm text-red-600 mt-1">
                            +${scenario.totalInterest.toFixed(0)} intereses
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="breakdown" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Análisis Detallado</CardTitle>
                    <CardDescription>Desglose completo de tu préstamo hipotecario</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold">Información de la Propiedad</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span>Valor de la Propiedad:</span>
                            <span className="font-semibold">${propertyValue[0].toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Monto del Préstamo:</span>
                            <span className="font-semibold">${loanAmount[0].toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>LTV Ratio:</span>
                            <span className="font-semibold">{ltv.toFixed(1)}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Tasa de Interés:</span>
                            <span className="font-semibold">{interestRate[0]}% anual</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Plazo:</span>
                            <span className="font-semibold">{loanTerm[0]} meses</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-semibold">Análisis de Pagos</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span>Pago Mensual:</span>
                            <span className="font-semibold text-purple-600">${monthlyPayment.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Total de Pagos:</span>
                            <span className="font-semibold">{loanTerm[0]} pagos</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Total de Intereses:</span>
                            <span className="font-semibold text-red-600">${totalInterest.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Total a Pagar:</span>
                            <span className="font-semibold">${totalAmount.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between border-t pt-3">
                            <span className="font-semibold">Costo del Dinero:</span>
                            <span className="text-lg font-bold text-red-600">
                              {((totalInterest / loanAmount[0]) * 100).toFixed(1)}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold mb-2">Recomendaciones</h4>
                      <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">LTV Óptimo:</span>
                          <div className="text-lg font-bold text-blue-600">
                            {ltv <= 50 ? "Excelente" : ltv <= 60 ? "Bueno" : "Alto Riesgo"}
                          </div>
                        </div>
                        <div>
                          <span className="text-gray-600">Capacidad de Pago:</span>
                          <div className="text-lg font-bold text-blue-600">
                            {monthlyPayment <= 1500 ? "Cómodo" : monthlyPayment <= 3000 ? "Moderado" : "Exigente"}
                          </div>
                        </div>
                        <div>
                          <span className="text-gray-600">Plazo Recomendado:</span>
                          <div className="text-lg font-bold text-blue-600">
                            {loanTerm[0] <= 24 ? "Corto" : loanTerm[0] <= 36 ? "Ideal" : "Largo"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Call to Action */}
            <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">🦛</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">¿Necesitas liquidez de tu propiedad?</h3>
                <p className="text-gray-600 mb-4">
                  Solicita un préstamo respaldado por tu inmueble con las mejores condiciones del mercado
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button size="lg" className="bg-purple-600 hover:bg-purple-700" asChild>
                    <Link href="/solicitar-prestamo">Solicitar Préstamo</Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link href="/marketplace">Ver Oportunidades</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
