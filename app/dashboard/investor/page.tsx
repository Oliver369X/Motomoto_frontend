"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, DollarSign, PieChart, Calendar, Download, Eye, ArrowUpRight, ArrowDownRight } from "lucide-react"
import Link from "next/link"

// Datos de ejemplo del portafolio
const portfolioData = {
  totalInvested: 15000,
  totalEarnings: 1650,
  monthlyReturn: 137.5,
  roi: 11,
  activeInvestments: 3,
}

const investments = [
  {
    id: "1",
    property: "Departamento en Equipetrol",
    amount: 5000,
    interestRate: 11,
    monthlyReturn: 45.83,
    totalEarnings: 550,
    status: "active",
    startDate: "2024-01-15",
    endDate: "2027-01-15",
  },
  {
    id: "2",
    property: "Casa en Miraflores",
    amount: 7500,
    interestRate: 10.5,
    monthlyReturn: 65.63,
    totalEarnings: 787.5,
    status: "active",
    startDate: "2024-02-01",
    endDate: "2028-02-01",
  },
  {
    id: "3",
    property: "Oficina Comercial Centro",
    amount: 2500,
    interestRate: 12,
    monthlyReturn: 25,
    totalEarnings: 312.5,
    status: "active",
    startDate: "2024-03-10",
    endDate: "2026-03-10",
  },
]

const transactions = [
  {
    id: "1",
    type: "interest",
    amount: 45.83,
    property: "Departamento en Equipetrol",
    date: "2024-12-01",
    status: "completed",
  },
  {
    id: "2",
    type: "interest",
    amount: 65.63,
    property: "Casa en Miraflores",
    date: "2024-12-01",
    status: "completed",
  },
  {
    id: "3",
    type: "investment",
    amount: 2500,
    property: "Oficina Comercial Centro",
    date: "2024-03-10",
    status: "completed",
  },
  {
    id: "4",
    type: "interest",
    amount: 25,
    property: "Oficina Comercial Centro",
    date: "2024-12-01",
    status: "completed",
  },
]

export default function InvestorDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard del Inversionista</h1>
          <p className="text-gray-600">Gestiona tu portafolio de inversiones inmobiliarias</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Invertido</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${portfolioData.totalInvested.toLocaleString()} USDT</div>
              <p className="text-xs text-muted-foreground">En {portfolioData.activeInvestments} propiedades activas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ganancias Totales</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                ${portfolioData.totalEarnings.toLocaleString()} USDT
              </div>
              <p className="text-xs text-muted-foreground">+${portfolioData.monthlyReturn} este mes</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">ROI Promedio</CardTitle>
              <PieChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{portfolioData.roi}%</div>
              <p className="text-xs text-muted-foreground">Rendimiento anual</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Próximo Pago</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${portfolioData.monthlyReturn} USDT</div>
              <p className="text-xs text-muted-foreground">1 de Enero, 2025</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="investments" className="space-y-6">
          <TabsList>
            <TabsTrigger value="investments">Mis Inversiones</TabsTrigger>
            <TabsTrigger value="transactions">Historial</TabsTrigger>
            <TabsTrigger value="opportunities">Nuevas Oportunidades</TabsTrigger>
          </TabsList>

          <TabsContent value="investments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Portafolio Activo</CardTitle>
                <CardDescription>Tus inversiones actuales y su rendimiento</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {investments.map((investment) => (
                    <div key={investment.id} className="border rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-semibold text-lg">{investment.property}</h3>
                          <p className="text-sm text-gray-600">Inversión: ${investment.amount.toLocaleString()} USDT</p>
                        </div>
                        <Badge variant="outline" className="bg-green-50 text-green-700">
                          {investment.interestRate}% anual
                        </Badge>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        <div>
                          <div className="text-sm text-gray-600">Rendimiento Mensual</div>
                          <div className="font-semibold">${investment.monthlyReturn} USDT</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Ganancias Totales</div>
                          <div className="font-semibold text-green-600">${investment.totalEarnings} USDT</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Vencimiento</div>
                          <div className="font-semibold">{investment.endDate}</div>
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-600">Inicio: {investment.startDate}</div>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/property/${investment.id}`}>
                            <Eye className="w-4 h-4 mr-2" />
                            Ver Detalles
                          </Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Historial de Transacciones</CardTitle>
                  <CardDescription>Registro completo de tus inversiones y pagos recibidos</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Exportar CSV
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            transaction.type === "interest"
                              ? "bg-green-100 text-green-600"
                              : "bg-blue-100 text-blue-600"
                          }`}
                        >
                          {transaction.type === "interest" ? (
                            <ArrowDownRight className="w-5 h-5" />
                          ) : (
                            <ArrowUpRight className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <div className="font-medium">
                            {transaction.type === "interest" ? "Pago de Interés" : "Inversión"}
                          </div>
                          <div className="text-sm text-gray-600">{transaction.property}</div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div
                          className={`font-semibold ${
                            transaction.type === "interest" ? "text-green-600" : "text-blue-600"
                          }`}
                        >
                          {transaction.type === "interest" ? "+" : "-"}${transaction.amount} USDT
                        </div>
                        <div className="text-sm text-gray-600">{transaction.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="opportunities" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Nuevas Oportunidades</CardTitle>
                <CardDescription>Propiedades disponibles para inversión</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Explora Nuevas Inversiones</h3>
                  <p className="text-gray-600 mb-4">
                    Descubre propiedades verificadas con alto potencial de rendimiento
                  </p>
                  <Button asChild>
                    <Link href="/marketplace">Ver Marketplace</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
