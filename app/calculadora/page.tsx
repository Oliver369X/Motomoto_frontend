"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calculator, TrendingUp, Download, Share } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

export default function CalculadoraPage() {
  const [investment, setInvestment] = useState([5000])
  const [interestRate, setInterestRate] = useState([11])
  const [term, setTerm] = useState([36])
  const [frequency, setFrequency] = useState("monthly")

  // Cálculos
  const monthlyRate = interestRate[0] / 100 / 12
  const monthlyReturn = (investment[0] * interestRate[0]) / 100 / 12
  const totalReturn = (investment[0] * interestRate[0] * term[0]) / 100 / 12
  const finalAmount = investment[0] + totalReturn

  // Datos para gráficos
  const generateChartData = () => {
    const data = []
    const accumulated = investment[0]

    for (let month = 0; month <= term[0]; month++) {
      data.push({
        month,
        capital: investment[0],
        interest: month * monthlyReturn,
        total: investment[0] + month * monthlyReturn,
      })
    }
    return data
  }

  const chartData = generateChartData()

  const scenarios = [
    { name: "Conservador", rate: 9, color: "#10B981" },
    { name: "Moderado", rate: 11, color: "#3B82F6" },
    { name: "Agresivo", rate: 13, color: "#8B5CF6" },
  ]

  const scenarioData = scenarios.map((scenario) => ({
    name: scenario.name,
    monthly: (investment[0] * scenario.rate) / 100 / 12,
    annual: (investment[0] * scenario.rate) / 100,
    total: investment[0] + (investment[0] * scenario.rate * term[0]) / 100 / 12,
    color: scenario.color,
  }))

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Calculadora de Inversión Avanzada</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Simula diferentes escenarios de inversión y visualiza el crecimiento de tu capital
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Panel de Control */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calculator className="w-5 h-5 mr-2" />
                  Parámetros de Inversión
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label>Monto de Inversión (USDT)</Label>
                  <Input
                    type="number"
                    value={investment[0]}
                    onChange={(e) => setInvestment([Number.parseInt(e.target.value) || 0])}
                    className="text-lg font-semibold"
                  />
                  <Slider
                    value={investment}
                    onValueChange={setInvestment}
                    max={50000}
                    min={100}
                    step={100}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>$100</span>
                    <span>$50,000</span>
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
                  <Label>Plazo (Meses)</Label>
                  <Input
                    type="number"
                    value={term[0]}
                    onChange={(e) => setTerm([Number.parseInt(e.target.value) || 0])}
                    className="text-lg font-semibold"
                  />
                  <Slider value={term} onValueChange={setTerm} max={60} min={12} step={6} className="w-full" />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>12 meses</span>
                    <span>60 meses</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Frecuencia de Pago</Label>
                  <Select value={frequency} onValueChange={setFrequency}>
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
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <h4 className="font-semibold">Resumen</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Rendimiento Mensual:</span>
                      <span className="font-semibold">${monthlyReturn.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Ganancia Total:</span>
                      <span className="font-semibold text-green-600">${totalReturn.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span>Monto Final:</span>
                      <span className="text-lg font-bold text-green-600">${finalAmount.toFixed(2)}</span>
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
            <Tabs defaultValue="growth" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="growth">Crecimiento</TabsTrigger>
                <TabsTrigger value="scenarios">Escenarios</TabsTrigger>
                <TabsTrigger value="breakdown">Desglose</TabsTrigger>
              </TabsList>

              <TabsContent value="growth" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Crecimiento de la Inversión</CardTitle>
                    <CardDescription>Evolución del capital y ganancias a lo largo del tiempo</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip
                            formatter={(value, name) => [
                              `$${Number(value).toFixed(2)}`,
                              name === "capital" ? "Capital" : name === "interest" ? "Intereses" : "Total",
                            ]}
                          />
                          <Line type="monotone" dataKey="capital" stroke="#94A3B8" strokeWidth={2} name="capital" />
                          <Line type="monotone" dataKey="interest" stroke="#10B981" strokeWidth={2} name="interest" />
                          <Line type="monotone" dataKey="total" stroke="#3B82F6" strokeWidth={3} name="total" />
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
                    <CardDescription>Compara diferentes tasas de rendimiento para tu inversión</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={scenarioData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip formatter={(value) => [`$${Number(value).toFixed(2)}`, "Ganancia Total"]} />
                          <Bar dataKey="total" fill="#3B82F6" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mt-6">
                      {scenarioData.map((scenario, index) => (
                        <div key={scenario.name} className="text-center p-4 border rounded-lg">
                          <div className="font-semibold text-lg">{scenario.name}</div>
                          <div className="text-sm text-gray-600 mb-2">{scenarios[index].rate}% anual</div>
                          <div className="text-2xl font-bold text-green-600">${scenario.total.toFixed(0)}</div>
                          <div className="text-sm text-gray-600">+${scenario.annual.toFixed(0)} ganancia</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="breakdown" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Desglose Detallado</CardTitle>
                    <CardDescription>Análisis completo de tu inversión</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold">Información de la Inversión</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span>Capital Inicial:</span>
                            <span className="font-semibold">${investment[0].toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Tasa de Interés:</span>
                            <span className="font-semibold">{interestRate[0]}% anual</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Plazo:</span>
                            <span className="font-semibold">{term[0]} meses</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Frecuencia:</span>
                            <span className="font-semibold">
                              {frequency === "monthly" ? "Mensual" : frequency === "quarterly" ? "Trimestral" : "Anual"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-semibold">Resultados Financieros</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span>Rendimiento Mensual:</span>
                            <span className="font-semibold text-green-600">${monthlyReturn.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Rendimiento Anual:</span>
                            <span className="font-semibold text-green-600">
                              ${((investment[0] * interestRate[0]) / 100).toFixed(2)}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Ganancia Total:</span>
                            <span className="font-semibold text-green-600">${totalReturn.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between border-t pt-3">
                            <span className="font-semibold">Monto Final:</span>
                            <span className="text-xl font-bold text-green-600">${finalAmount.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold mb-2">Análisis de Rentabilidad</h4>
                      <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">ROI Total:</span>
                          <div className="text-lg font-bold text-blue-600">
                            {((totalReturn / investment[0]) * 100).toFixed(1)}%
                          </div>
                        </div>
                        <div>
                          <span className="text-gray-600">ROI Anualizado:</span>
                          <div className="text-lg font-bold text-blue-600">{interestRate[0]}%</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Tiempo de Duplicación:</span>
                          <div className="text-lg font-bold text-blue-600">
                            {(72 / interestRate[0]).toFixed(1)} años
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Call to Action */}
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">¿Te gustan estos números?</h3>
                <p className="text-gray-600 mb-4">
                  Explora oportunidades reales de inversión con rendimientos similares
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button size="lg" asChild>
                    <a href="/marketplace">Ver Oportunidades</a>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <a href="/auth/register">Crear Cuenta</a>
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
