"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Home, DollarSign, Calendar, FileText, Clock, CheckCircle, AlertCircle, Plus } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { PaymentModal } from "@/components/payment-modal"

// Datos de ejemplo del propietario
const ownerData = {
  activeLoans: 1,
  totalBorrowed: 50000,
  monthlyPayment: 4583.33,
  nextPaymentDate: "2025-01-15",
  remainingBalance: 47500,
}

const loanApplications = [
  {
    id: "1",
    property: "Departamento en Equipetrol",
    requestedAmount: 50000,
    status: "funded",
    submittedDate: "2024-01-10",
    fundedDate: "2024-01-15",
    monthlyPayment: 4583.33,
    remainingPayments: 34,
    nextPayment: "2025-01-15",
  },
]

const paymentHistory = [
  {
    id: "1",
    amount: 4583.33,
    date: "2024-12-15",
    status: "paid",
    type: "monthly",
  },
  {
    id: "2",
    amount: 4583.33,
    date: "2024-11-15",
    status: "paid",
    type: "monthly",
  },
  {
    id: "3",
    amount: 4583.33,
    date: "2024-10-15",
    status: "paid",
    type: "monthly",
  },
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case "pending":
      return (
        <Badge variant="secondary">
          <Clock className="w-3 h-3 mr-1" />
          Pendiente
        </Badge>
      )
    case "reviewing":
      return (
        <Badge variant="default">
          <FileText className="w-3 h-3 mr-1" />
          En Revisión
        </Badge>
      )
    case "approved":
      return (
        <Badge variant="outline" className="bg-blue-50 text-blue-700">
          <CheckCircle className="w-3 h-3 mr-1" />
          Aprobado
        </Badge>
      )
    case "funded":
      return (
        <Badge variant="outline" className="bg-green-50 text-green-700">
          <CheckCircle className="w-3 h-3 mr-1" />
          Financiado
        </Badge>
      )
    case "rejected":
      return (
        <Badge variant="destructive">
          <AlertCircle className="w-3 h-3 mr-1" />
          Rechazado
        </Badge>
      )
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export default function OwnerDashboard() {
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [selectedLoan, setSelectedLoan] = useState<any>(null)

  const handlePaymentClick = (loan: any) => {
    setSelectedLoan(loan)
    setShowPaymentModal(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard del Propietario</h1>
            <p className="text-gray-600">Gestiona tus préstamos y solicitudes de liquidez</p>
          </div>
          <Button asChild>
            <Link href="/solicitar-prestamo">
              <Plus className="w-4 h-4 mr-2" />
              Nueva Solicitud
            </Link>
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Préstamos Activos</CardTitle>
              <Home className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{ownerData.activeLoans}</div>
              <p className="text-xs text-muted-foreground">Propiedades financiadas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Prestado</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${ownerData.totalBorrowed.toLocaleString()} USDT</div>
              <p className="text-xs text-muted-foreground">Capital recibido</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pago Mensual</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${ownerData.monthlyPayment.toLocaleString()} USDT</div>
              <p className="text-xs text-muted-foreground">Próximo: {ownerData.nextPaymentDate}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Saldo Pendiente</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${ownerData.remainingBalance.toLocaleString()} USDT</div>
              <p className="text-xs text-muted-foreground">Por pagar</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="loans" className="space-y-6">
          <TabsList>
            <TabsTrigger value="loans">Mis Préstamos</TabsTrigger>
            <TabsTrigger value="payments">Historial de Pagos</TabsTrigger>
            <TabsTrigger value="applications">Solicitudes</TabsTrigger>
          </TabsList>

          <TabsContent value="loans" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Préstamos Activos</CardTitle>
                <CardDescription>Gestiona tus préstamos y realiza pagos</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {loanApplications
                    .filter((loan) => loan.status === "funded")
                    .map((loan) => (
                      <div key={loan.id} className="border rounded-lg p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="font-semibold text-lg">{loan.property}</h3>
                            <p className="text-sm text-gray-600">
                              Préstamo: ${loan.requestedAmount.toLocaleString()} USDT
                            </p>
                          </div>
                          {getStatusBadge(loan.status)}
                        </div>

                        <div className="grid md:grid-cols-3 gap-4 mb-4">
                          <div>
                            <div className="text-sm text-gray-600">Pago Mensual</div>
                            <div className="font-semibold">${loan.monthlyPayment} USDT</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-600">Pagos Restantes</div>
                            <div className="font-semibold">{loan.remainingPayments}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-600">Próximo Pago</div>
                            <div className="font-semibold">{loan.nextPayment}</div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span>Progreso del Préstamo</span>
                            <span>{Math.round(((36 - loan.remainingPayments) / 36) * 100)}%</span>
                          </div>
                          <Progress value={((36 - loan.remainingPayments) / 36) * 100} className="h-2" />
                        </div>

                        <div className="flex justify-end mt-4">
                          <Button onClick={() => handlePaymentClick(loan)}>
                            <DollarSign className="w-4 h-4 mr-2" />
                            Realizar Pago
                          </Button>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Historial de Pagos</CardTitle>
                <CardDescription>Registro de todos tus pagos realizados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentHistory.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-medium">Pago Mensual</div>
                          <div className="text-sm text-gray-600">Departamento en Equipetrol</div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="font-semibold">${payment.amount} USDT</div>
                        <div className="text-sm text-gray-600">{payment.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Historial de Solicitudes</CardTitle>
                <CardDescription>Todas tus solicitudes de préstamo</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {loanApplications.map((application) => (
                    <div key={application.id} className="border rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-semibold">{application.property}</h3>
                          <p className="text-sm text-gray-600">
                            Solicitado: ${application.requestedAmount.toLocaleString()} USDT
                          </p>
                        </div>
                        {getStatusBadge(application.status)}
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Fecha de Solicitud:</span>
                          <span className="ml-2 font-medium">{application.submittedDate}</span>
                        </div>
                        {application.fundedDate && (
                          <div>
                            <span className="text-gray-600">Fecha de Financiamiento:</span>
                            <span className="ml-2 font-medium">{application.fundedDate}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        {selectedLoan && (
          <PaymentModal
            isOpen={showPaymentModal}
            onClose={() => setShowPaymentModal(false)}
            paymentAmount={selectedLoan.monthlyPayment}
            dueDate={selectedLoan.nextPayment}
            propertyName={selectedLoan.property}
          />
        )}
      </div>
    </div>
  )
}
