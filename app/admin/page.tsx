"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Home, DollarSign, FileText, CheckCircle, XCircle, Clock, Eye, Edit, AlertTriangle } from "lucide-react"

// Datos de ejemplo para el admin
const adminStats = {
  totalUsers: 156,
  pendingKyc: 12,
  activeProperties: 6,
  totalFunded: 312000,
  pendingApplications: 3,
}

const kycApplications = [
  {
    id: "1",
    user: "María González",
    email: "maria@example.com",
    userType: "investor",
    submittedDate: "2024-12-20",
    status: "pending",
  },
  {
    id: "2",
    user: "Carlos Rodríguez",
    email: "carlos@example.com",
    userType: "owner",
    submittedDate: "2024-12-19",
    status: "pending",
  },
]

const propertyApplications = [
  {
    id: "1",
    property: "Casa en Calacoto",
    owner: "Ana Pérez",
    requestedAmount: 75000,
    appraisedValue: 156250,
    ltv: 48,
    submittedDate: "2024-12-18",
    status: "pending",
  },
  {
    id: "2",
    property: "Departamento en Sopocachi",
    owner: "Luis Morales",
    requestedAmount: 45000,
    appraisedValue: 93750,
    ltv: 48,
    submittedDate: "2024-12-15",
    status: "reviewing",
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
        <Badge variant="outline" className="bg-green-50 text-green-700">
          <CheckCircle className="w-3 h-3 mr-1" />
          Aprobado
        </Badge>
      )
    case "rejected":
      return (
        <Badge variant="destructive">
          <XCircle className="w-3 h-3 mr-1" />
          Rechazado
        </Badge>
      )
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Panel de Administración</h1>
          <p className="text-gray-600">Gestiona usuarios, propiedades y verificaciones KYC</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Usuarios</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{adminStats.totalUsers}</div>
              <p className="text-xs text-muted-foreground">Registrados en la plataforma</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">KYC Pendientes</CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{adminStats.pendingKyc}</div>
              <p className="text-xs text-muted-foreground">Requieren verificación</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Propiedades Activas</CardTitle>
              <Home className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{adminStats.activeProperties}</div>
              <p className="text-xs text-muted-foreground">En el marketplace</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Financiado</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${adminStats.totalFunded.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">USDT en préstamos</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Solicitudes</CardTitle>
              <FileText className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{adminStats.pendingApplications}</div>
              <p className="text-xs text-muted-foreground">Pendientes de revisión</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="kyc" className="space-y-6">
          <TabsList>
            <TabsTrigger value="kyc">Verificaciones KYC</TabsTrigger>
            <TabsTrigger value="properties">Solicitudes de Préstamo</TabsTrigger>
            <TabsTrigger value="users">Gestión de Usuarios</TabsTrigger>
          </TabsList>

          <TabsContent value="kyc" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Verificaciones KYC Pendientes</CardTitle>
                <CardDescription>Revisa y aprueba las verificaciones de identidad</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {kycApplications.map((application) => (
                    <div key={application.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-medium">{application.user}</div>
                          <div className="text-sm text-gray-600">{application.email}</div>
                          <div className="text-xs text-gray-500">
                            {application.userType === "investor" ? "Inversionista" : "Propietario"} •{" "}
                            {application.submittedDate}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        {getStatusBadge(application.status)}
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          Revisar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="properties" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Solicitudes de Préstamo</CardTitle>
                <CardDescription>Gestiona las solicitudes de financiamiento de propiedades</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {propertyApplications.map((application) => (
                    <div key={application.id} className="border rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-semibold text-lg">{application.property}</h3>
                          <p className="text-sm text-gray-600">Propietario: {application.owner}</p>
                        </div>
                        {getStatusBadge(application.status)}
                      </div>

                      <div className="grid md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <div className="text-sm text-gray-600">Monto Solicitado</div>
                          <div className="font-semibold">${application.requestedAmount.toLocaleString()} USDT</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Valor Tasado</div>
                          <div className="font-semibold">${application.appraisedValue.toLocaleString()} USDT</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">LTV</div>
                          <div className="font-semibold">{application.ltv}%</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Fecha</div>
                          <div className="font-semibold">{application.submittedDate}</div>
                        </div>
                      </div>

                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          Ver Detalles
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-2" />
                          Editar
                        </Button>
                        <Button size="sm">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Aprobar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Gestión de Usuarios</CardTitle>
                <CardDescription>Administra los usuarios de la plataforma</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Gestión de Usuarios</h3>
                  <p className="text-gray-600 mb-4">Funcionalidad en desarrollo para administrar usuarios</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
