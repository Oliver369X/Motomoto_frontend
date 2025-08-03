"use client"

import { useState, useEffect } from "react"
import { PropertyCard } from "@/components/property-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, MapPin, DollarSign, TrendingUp } from "lucide-react"
import { PropertyCardSkeleton } from "@/components/loading-states"

interface Property {
  id: number
  title: string
  location: string
  price: number
  targetAmount: number
  raisedAmount: number
  expectedReturn: number
  duration: string
  status: "active" | "funded" | "completed"
  images: string[]
  description: string
  propertyType: string
  area: number
  bedrooms?: number
  bathrooms?: number
  features: string[]
}

const MOCK_PROPERTIES: Property[] = [
  {
    id: 1,
    title: "Departamento Moderno Equipetrol",
    location: "Equipetrol, Santa Cruz",
    price: 180000,
    targetAmount: 180000,
    raisedAmount: 126000,
    expectedReturn: 12.5,
    duration: "24 meses",
    status: "active",
    images: [
      "/properties/equipetrol-dept-1.png",
      "/properties/equipetrol-dept-2.png",
      "/properties/equipetrol-dept-3.png",
    ],
    description: "Moderno departamento en la zona más exclusiva de Santa Cruz",
    propertyType: "Departamento",
    area: 120,
    bedrooms: 3,
    bathrooms: 2,
    features: ["Piscina", "Gimnasio", "Seguridad 24/7", "Parqueadero"],
  },
  {
    id: 2,
    title: "Casa Familiar Miraflores",
    location: "Miraflores, La Paz",
    price: 250000,
    targetAmount: 250000,
    raisedAmount: 175000,
    expectedReturn: 15.2,
    duration: "36 meses",
    status: "active",
    images: [
      "/properties/miraflores-casa-1.png",
      "/properties/miraflores-casa-2.png",
      "/properties/miraflores-casa-3.png",
    ],
    description: "Hermosa casa familiar con vista panorámica de La Paz",
    propertyType: "Casa",
    area: 200,
    bedrooms: 4,
    bathrooms: 3,
    features: ["Jardín", "Garaje doble", "Vista panorámica", "Chimenea"],
  },
  {
    id: 3,
    title: "Oficina Comercial Calacoto",
    location: "Calacoto, La Paz",
    price: 120000,
    targetAmount: 120000,
    raisedAmount: 120000,
    expectedReturn: 18.0,
    duration: "18 meses",
    status: "funded",
    images: [
      "/properties/calacoto-oficina-1.png",
      "/properties/calacoto-oficina-2.png",
      "/properties/calacoto-oficina-3.png",
    ],
    description: "Oficina comercial en el corazón financiero de La Paz",
    propertyType: "Oficina",
    area: 80,
    features: ["Aire acondicionado", "Internet fibra óptica", "Recepción", "Sala de reuniones"],
  },
  {
    id: 4,
    title: "Departamento Achumani",
    location: "Achumani, La Paz",
    price: 95000,
    targetAmount: 95000,
    raisedAmount: 47500,
    expectedReturn: 14.8,
    duration: "30 meses",
    status: "active",
    images: ["/properties/achumani-dept-1.png", "/properties/achumani-dept-2.png", "/properties/achumani-dept-3.png"],
    description: "Acogedor departamento en zona residencial tranquila",
    propertyType: "Departamento",
    area: 85,
    bedrooms: 2,
    bathrooms: 2,
    features: ["Balcón", "Parqueadero", "Portero eléctrico", "Área verde"],
  },
  {
    id: 5,
    title: "Local Comercial Centro",
    location: "Centro, Santa Cruz",
    price: 85000,
    targetAmount: 85000,
    raisedAmount: 68000,
    expectedReturn: 16.5,
    duration: "24 meses",
    status: "active",
    images: ["/properties/centro-local-1.png", "/properties/centro-local-2.png", "/properties/centro-local-3.png"],
    description: "Local comercial estratégicamente ubicado en el centro",
    propertyType: "Local Comercial",
    area: 60,
    features: ["Vitrina amplia", "Baño privado", "Depósito", "Fácil acceso"],
  },
  {
    id: 6,
    title: "Casa Quinta Urubó",
    location: "Urubó, Santa Cruz",
    price: 320000,
    targetAmount: 320000,
    raisedAmount: 96000,
    expectedReturn: 13.2,
    duration: "48 meses",
    status: "active",
    images: ["/properties/urubo-quinta-1.png", "/properties/urubo-quinta-2.png", "/properties/urubo-quinta-3.png"],
    description: "Exclusiva casa quinta con amplios espacios verdes",
    propertyType: "Casa Quinta",
    area: 350,
    bedrooms: 5,
    bathrooms: 4,
    features: ["Piscina", "Quincho", "Cancha deportiva", "Jardín amplio"],
  },
]

export default function MarketplacePage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [sortBy, setSortBy] = useState("price")

  useEffect(() => {
    // Simular carga de datos
    const timer = setTimeout(() => {
      setProperties(MOCK_PROPERTIES)
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || property.propertyType.toLowerCase() === filterType.toLowerCase()
    return matchesSearch && matchesType
  })

  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sortBy) {
      case "price":
        return a.price - b.price
      case "return":
        return b.expectedReturn - a.expectedReturn
      case "progress":
        return b.raisedAmount / b.targetAmount - a.raisedAmount / a.targetAmount
      default:
        return 0
    }
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white">
        <div className="container mx-auto px-4 py-8">
          {/* Header Skeleton */}
          <div className="text-center mb-8">
            <div className="h-10 w-64 bg-gray-200 rounded-md mx-auto mb-4 animate-pulse"></div>
            <div className="h-6 w-96 max-w-full bg-gray-200 rounded-md mx-auto animate-pulse"></div>
          </div>

          {/* Stats Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg p-6 shadow-sm border border-purple-100">
                <div className="flex items-center">
                  <div className="h-8 w-8 bg-gray-200 rounded-full mr-3 animate-pulse"></div>
                  <div>
                    <div className="h-4 w-24 bg-gray-200 rounded-md mb-2 animate-pulse"></div>
                    <div className="h-6 w-16 bg-gray-200 rounded-md animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Filters Skeleton */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-purple-100 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-10 bg-gray-200 rounded-md animate-pulse"></div>
              ))}
            </div>
          </div>

          {/* Properties Grid Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <PropertyCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🦛 Marketplace Hipoteca</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Descubre oportunidades de inversión inmobiliaria verificadas con tecnología Scaffold-ETH
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-purple-100">
            <div className="flex items-center">
              <MapPin className="h-8 w-8 text-purple-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Propiedades Activas</p>
                <p className="text-2xl font-bold text-gray-900">
                  {properties.filter((p) => p.status === "active").length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-purple-100">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-green-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Capital Invertido</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${properties.reduce((sum, p) => sum + p.raisedAmount, 0).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-purple-100">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Retorno Promedio</p>
                <p className="text-2xl font-bold text-gray-900">
                  {(properties.reduce((sum, p) => sum + p.expectedReturn, 0) / properties.length).toFixed(1)}%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-purple-100 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Buscar propiedades..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger>
                <SelectValue placeholder="Tipo de propiedad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los tipos</SelectItem>
                <SelectItem value="departamento">Departamento</SelectItem>
                <SelectItem value="casa">Casa</SelectItem>
                <SelectItem value="oficina">Oficina</SelectItem>
                <SelectItem value="local comercial">Local Comercial</SelectItem>
                <SelectItem value="casa quinta">Casa Quinta</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="price">Precio</SelectItem>
                <SelectItem value="return">Retorno</SelectItem>
                <SelectItem value="progress">Progreso</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="w-full bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              Más Filtros
            </Button>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* Empty State */}
        {sortedProperties.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🦛</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No se encontraron propiedades</h3>
            <p className="text-gray-600">Intenta ajustar tus filtros de búsqueda</p>
          </div>
        )}

        {/* Scaffold-ETH Badge */}
        <div className="text-center mt-12 pt-8 border-t border-purple-100">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full">
            <span className="text-sm font-medium text-gray-700">⚡ Powered by Scaffold-ETH</span>
          </div>
        </div>
      </div>
    </div>
  )
}
