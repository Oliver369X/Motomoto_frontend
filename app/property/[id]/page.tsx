"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { MapPin, DollarSign, Shield, FileText, Calculator, ArrowLeft, Download, ExternalLink } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { TransactionSimulator } from "@/components/transaction-simulator"

// Datos de ejemplo para la propiedad con imágenes reales
const propertyData = {
  "1": {
    id: "1",
    title: "Casa Moderna en Equipetrol",
    location: "Av. San Martín #456, Equipetrol, Santa Cruz",
    loanAmount: 50000,
    interestRate: 11,
    ltv: 48,
    fundingProgress: 65.5,
    term: 36,
    minimumInvestment: 100,
    appraisedValue: 104166,
    contractPropertyId: 1,
    images: ["/properties/casa-1.jpg", "/properties/casa-2.png", "/properties/casa-3.png", "/properties/casa-4.png"],
    description:
      "Hermosa casa moderna de 3 dormitorios ubicada en la zona más exclusiva de Santa Cruz. Este inmueble cuenta con acabados de primera calidad, piscina privada, jardín amplio y garaje para 2 vehículos. Perfecta para familias que buscan comodidad y elegancia.",
    propertyType: "Casa",
    surface: 180.5,
    bedrooms: 3,
    bathrooms: 2,
    amenities: ["Piscina Privada", "Jardín", "Garaje 2 Autos", "Seguridad 24/7", "Área BBQ"],
    documents: [
      { name: "Informe de Tasación Profesional", type: "PDF", size: "2.3 MB" },
      { name: "Certificado de Verificación Legal", type: "PDF", size: "1.8 MB" },
      { name: "Modelo de Contrato de Préstamo", type: "PDF", size: "1.2 MB" },
      { name: "Dirección del Contrato Inteligente", type: "Link", size: "-" },
    ],
  },
}

export default function PropertyDetailPage() {
  const params = useParams()
  const propertyId = params.id as string
  const property = propertyData[propertyId as keyof typeof propertyData]

  const [investmentAmount, setInvestmentAmount] = useState(1000)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showTransactionModal, setShowTransactionModal] = useState(false)

  // Simulamos el estado de conexión
  const isConnected = true // Cambiado a true para mostrar funcionalidad
  const userDisplayName = "Juan Pérez"
  const usdtBalance = "2,500.00"

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Propiedad no encontrada</h1>
          <Button asChild>
            <Link href="/marketplace">Volver al Marketplace</Link>
          </Button>
        </div>
      </div>
    )
  }

  const monthlyReturn = (investmentAmount * property.interestRate) / 100 / 12
  const totalReturn = (investmentAmount * property.interestRate) / 100

  const canInvest =
    isConnected &&
    Number.parseFloat(usdtBalance.replace(",", "")) >= investmentAmount &&
    investmentAmount >= property.minimumInvestment

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center space-x-4 mb-4">
            <Button variant="outline" size="sm" asChild>
              <Link href="/marketplace">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Volver
              </Link>
            </Button>
            <div className="flex space-x-2">
              <Badge variant="default" className="bg-purple-600">
                En Fondeo
              </Badge>
              <Badge variant="outline">
                <Shield className="w-3 h-3 mr-1" />
                LTV {property.ltv}%
              </Badge>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <span className="text-3xl">🦛</span>
                <h1 className="text-3xl font-bold text-gray-900">{property.title}</h1>
              </div>
              <div className="flex items-center text-gray-600 mb-4">
                <MapPin className="w-4 h-4 mr-2" />
                {property.location}
              </div>

              <div className="grid md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">${property.loanAmount.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Monto del Préstamo</div>
                </div>

                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{property.interestRate}%</div>
                  <div className="text-sm text-gray-600">Tasa Anual</div>
                </div>

                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{property.term}</div>
                  <div className="text-sm text-gray-600">Meses</div>
                </div>

                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">Mensual</div>
                  <div className="text-sm text-gray-600">Rendimientos</div>
                </div>
              </div>
            </div>

            {/* Investment Widget */}
            <div className="lg:col-span-1">
              <Card className="sticky top-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calculator className="w-5 h-5 mr-2" />
                    Calculadora de Inversión
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Estado de conexión */}
                  {isConnected && (
                    <div className="bg-green-50 rounded-lg p-3">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span>Conectado como:</span>
                        <span className="font-semibold">{userDisplayName}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>Balance USDT:</span>
                        <span className="font-semibold">{usdtBalance}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>Red:</span>
                        <span className="font-semibold">Polygon Mumbai</span>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progreso de Fondeo</span>
                      <span className="font-medium">{property.fundingProgress}%</span>
                    </div>
                    <Progress value={property.fundingProgress} className="h-3" />
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <Label htmlFor="investment">Monto a Invertir (USDT)</Label>
                    <Input
                      id="investment"
                      type="number"
                      value={investmentAmount}
                      onChange={(e) => setInvestmentAmount(Number.parseInt(e.target.value) || 0)}
                      min={property.minimumInvestment}
                      className="text-lg font-semibold"
                    />
                    <div className="text-xs text-gray-600">Inversión mínima: ${property.minimumInvestment} USDT</div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Rendimiento Mensual:</span>
                      <span className="font-semibold">${monthlyReturn.toFixed(2)} USDT</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Rendimiento Anual:</span>
                      <span className="font-semibold text-green-600">${totalReturn.toFixed(2)} USDT</span>
                    </div>
                  </div>

                  <Dialog open={showTransactionModal} onOpenChange={setShowTransactionModal}>
                    <DialogTrigger asChild>
                      <Button className="w-full bg-purple-600 hover:bg-purple-700" size="lg" disabled={!canInvest}>
                        <DollarSign className="w-4 h-4 mr-2" />
                        INVERTIR AHORA
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-3xl">
                      <DialogHeader>
                        <DialogTitle>Proceso de Inversión</DialogTitle>
                        <DialogDescription>Sigue el proceso paso a paso para completar tu inversión</DialogDescription>
                      </DialogHeader>

                      <TransactionSimulator
                        amount={investmentAmount}
                        propertyTitle={property.title}
                        onComplete={() => {
                          setTimeout(() => {
                            setShowTransactionModal(false)
                          }, 3000)
                        }}
                      />
                    </DialogContent>
                  </Dialog>

                  <div className="text-xs text-gray-500 text-center">
                    Transacciones seguras con tecnología Scaffold-ETH
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-4 mb-8">
          <div className="lg:col-span-3">
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <Image
                src={property.images[currentImageIndex] || "/placeholder.svg"}
                alt={`${property.title} - Imagen ${currentImageIndex + 1}`}
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-2">
            {property.images.map((image, index) => (
              <div
                key={index}
                className={`relative aspect-video rounded-lg overflow-hidden cursor-pointer border-2 ${
                  currentImageIndex === index ? "border-purple-500" : "border-transparent"
                }`}
                onClick={() => setCurrentImageIndex(index)}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${property.title} - Miniatura ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Information Tabs */}
        <Tabs defaultValue="description" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="description">Descripción</TabsTrigger>
            <TabsTrigger value="location">Localización</TabsTrigger>
            <TabsTrigger value="financial">Datos Financieros</TabsTrigger>
            <TabsTrigger value="documents">Documentos</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Descripción del Proyecto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 leading-relaxed">{property.description}</p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Características Principales</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Tipo de Propiedad:</span>
                        <span className="font-medium">{property.propertyType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Superficie:</span>
                        <span className="font-medium">{property.surface} m²</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Dormitorios:</span>
                        <span className="font-medium">{property.bedrooms}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Baños:</span>
                        <span className="font-medium">{property.bathrooms}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Amenidades</h4>
                    <div className="flex flex-wrap gap-2">
                      {property.amenities.map((amenity, index) => (
                        <Badge key={index} variant="secondary">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="location" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Ubicación y Análisis de Zona</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center mb-6">
                  <div className="text-center text-gray-500">
                    <MapPin className="w-12 h-12 mx-auto mb-2" />
                    <p>Mapa Interactivo</p>
                    <p className="text-sm">Equipetrol, Santa Cruz</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Análisis de la Zona</h4>
                  <p className="text-gray-700">
                    Equipetrol es considerada una de las zonas más exclusivas y de mayor plusvalía en Santa Cruz. La
                    zona cuenta con excelente conectividad, centros comerciales, restaurantes de alta gama, y servicios
                    médicos de primera calidad. La demanda de propiedades en esta área se mantiene constante, lo que
                    garantiza la liquidez del activo como garantía.
                  </p>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-medium mb-2">Servicios Cercanos</h5>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Centro Comercial Ventura Mall (500m)</li>
                        <li>• Hospital Japonés (1.2km)</li>
                        <li>• Colegio Anglo Americano (800m)</li>
                        <li>• Restaurantes y cafeterías (200m)</li>
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-medium mb-2">Transporte</h5>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Líneas de micros principales</li>
                        <li>• Acceso directo a 4to Anillo</li>
                        <li>• Aeropuerto Viru Viru (15 min)</li>
                        <li>• Centro de la ciudad (10 min)</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="financial" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Estructura Financiera</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Valor de Tasación:</span>
                      <span className="font-semibold">${property.appraisedValue.toLocaleString()} USDT</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Monto del Préstamo:</span>
                      <span className="font-semibold">${property.loanAmount.toLocaleString()} USDT</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Loan-to-Value (LTV):</span>
                      <span className="font-semibold text-green-600">{property.ltv}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tasa de Interés Anual:</span>
                      <span className="font-semibold">{property.interestRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Plazo del Préstamo:</span>
                      <span className="font-semibold">{property.term} meses</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Inversión Mínima:</span>
                      <span className="font-semibold">${property.minimumInvestment} USDT</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Ejemplo de Inversión</CardTitle>
                  <CardDescription>Simulación para una inversión de $1,000 USDT</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span>Capital Invertido:</span>
                      <span className="font-medium">$1,000 USDT</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Rendimiento Mensual:</span>
                      <span className="font-medium">$9.17 USDT</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Rendimiento Total (36 meses):</span>
                      <span className="font-medium text-green-600">$330 USDT</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span>Total a Recibir:</span>
                      <span className="text-green-600">$1,330 USDT</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Documentos de Verificación</CardTitle>
                <CardDescription>Todos los documentos han sido verificados por nuestro equipo legal</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {property.documents.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-8 h-8 text-purple-600" />
                        <div>
                          <div className="font-medium">{doc.name}</div>
                          <div className="text-sm text-gray-600">
                            {doc.type} {doc.size !== "-" && `• ${doc.size}`}
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        {doc.type === "Link" ? (
                          <>
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Ver
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4 mr-2" />
                            Descargar
                          </>
                        )}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
