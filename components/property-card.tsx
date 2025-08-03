"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ChevronLeft, ChevronRight, MapPin, DollarSign, Clock, TrendingUp } from "lucide-react"

interface Property {
  id: number
  title: string
  location: string
  price: number
  targetAmount?: number
  raisedAmount?: number
  expectedReturn: number
  duration: string
  status: "active" | "funded" | "completed"
  images: string[]
  description?: string
  propertyType?: string
  area?: number
  bedrooms?: number
  bathrooms?: number
  features?: string[]
  loanAmount?: number
  interestRate?: number
  ltv?: number
  fundingProgress?: number
  term?: number
}

interface PropertyCardProps {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Asegurarse de que siempre haya al menos una imagen
  const images =
    property.images && property.images.length > 0 ? property.images : ["/placeholder.svg?height=300&width=400"]

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length)
  }

  // Calcular el progreso de financiamiento
  const progress =
    property.fundingProgress ||
    (property.raisedAmount && property.targetAmount ? (property.raisedAmount / property.targetAmount) * 100 : 0)

  // Formatear el precio
  const formattedPrice = new Intl.NumberFormat("es-BO", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(property.price)

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
      {/* Image Gallery */}
      <div className="relative h-48 md:h-56 bg-gray-100">
        <Image
          src={images[currentImageIndex] || "/placeholder.svg"}
          alt={property.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Navigation arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.preventDefault()
                prevImage()
              }}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-1"
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => {
                e.preventDefault()
                nextImage()
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-1"
              aria-label="Siguiente imagen"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {/* Image indicators */}
        {images.length > 1 && (
          <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
            {images.map((_, index) => (
              <span
                key={index}
                className={`block h-1.5 w-1.5 rounded-full ${currentImageIndex === index ? "bg-white" : "bg-white/50"}`}
              />
            ))}
          </div>
        )}

        {/* Status badge */}
        <div className="absolute top-2 left-2">
          <Badge
            className={`${
              property.status === "funded"
                ? "bg-green-100 text-green-800"
                : property.status === "active"
                  ? "bg-blue-100 text-blue-800"
                  : "bg-gray-100 text-gray-800"
            }`}
          >
            {property.status === "funded" ? "Financiado" : property.status === "active" ? "En Fondeo" : "Completado"}
          </Badge>
        </div>

        {/* Hipoteca badge */}
        <div className="absolute top-2 right-2">
          <Badge variant="outline" className="bg-white/80 backdrop-blur-sm">
            🦛 Hipoteca
          </Badge>
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-1 line-clamp-1">{property.title}</h3>
        <div className="flex items-center text-gray-500 text-sm mb-3">
          <MapPin className="h-3.5 w-3.5 mr-1" />
          <span className="line-clamp-1">{property.location}</span>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <div className="text-xs text-gray-500 mb-0.5">Precio</div>
            <div className="font-semibold flex items-center">
              <DollarSign className="h-3.5 w-3.5 text-green-600 mr-0.5" />
              {formattedPrice}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-0.5">Retorno</div>
            <div className="font-semibold flex items-center">
              <TrendingUp className="h-3.5 w-3.5 text-blue-600 mr-0.5" />
              {property.expectedReturn}%
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-0.5">Duración</div>
            <div className="font-semibold flex items-center">
              <Clock className="h-3.5 w-3.5 text-purple-600 mr-0.5" />
              {property.duration}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-0.5">LTV</div>
            <div className="font-semibold">{property.ltv || 45}%</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Progreso</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </CardContent>

      <CardFooter className="px-4 pb-4 pt-0">
        <Link href={`/property/${property.id}`} className="w-full">
          <Button className="w-full bg-purple-600 hover:bg-purple-700">Ver Detalles</Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
