"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Home, FileText, Camera, DollarSign, CheckCircle2, Upload, Loader2, AlertCircle } from "lucide-react"

export function LoanApplicationWizard() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    // Paso 1: Información básica
    propertyType: "",
    address: "",
    city: "",
    surface: "",
    bedrooms: "",
    bathrooms: "",
    description: "",

    // Paso 2: Información financiera
    requestedAmount: "",
    currentValue: "",
    monthlyIncome: "",

    // Paso 3: Documentos
    documents: [] as File[],

    // Paso 4: Fotos
    photos: [] as File[],
  })

  const steps = [
    { id: 1, title: "Información Básica", icon: Home },
    { id: 2, title: "Datos Financieros", icon: DollarSign },
    { id: 3, title: "Documentos", icon: FileText },
    { id: 4, title: "Fotos del Inmueble", icon: Camera },
    { id: 5, title: "Revisión", icon: CheckCircle2 },
  ]

  const progress = (currentStep / 5) * 100

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    // Simular envío
    await new Promise((resolve) => setTimeout(resolve, 3000))

    setIsSubmitting(false)
    alert("Solicitud enviada exitosamente. Te contactaremos en 24-48 horas.")
  }

  const handleFileUpload = (type: "documents" | "photos", files: FileList) => {
    const fileArray = Array.from(files)
    setFormData((prev) => ({
      ...prev,
      [type]: [...prev[type], ...fileArray],
    }))
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Solicitud de Préstamo</CardTitle>
            <CardDescription>Completa la información para obtener liquidez de tu inmueble</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Paso {currentStep} de 5</span>
                <span>{Math.round(progress)}% completado</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            {/* Steps Navigation */}
            <div className="flex justify-between">
              {steps.map((step) => (
                <div
                  key={step.id}
                  className={`flex flex-col items-center space-y-2 ${
                    step.id <= currentStep ? "text-blue-600" : "text-gray-400"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step.id <= currentStep ? "bg-blue-100" : "bg-gray-100"
                    }`}
                  >
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs text-center max-w-20">{step.title}</span>
                </div>
              ))}
            </div>

            {/* Step Content */}
            <div className="min-h-96">
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold">Información Básica del Inmueble</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Tipo de Propiedad</Label>
                      <Select
                        value={formData.propertyType}
                        onValueChange={(value) => setFormData({ ...formData, propertyType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona el tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="casa">Casa</SelectItem>
                          <SelectItem value="departamento">Departamento</SelectItem>
                          <SelectItem value="oficina">Oficina</SelectItem>
                          <SelectItem value="local">Local Comercial</SelectItem>
                          <SelectItem value="terreno">Terreno</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Ciudad</Label>
                      <Select
                        value={formData.city}
                        onValueChange={(value) => setFormData({ ...formData, city: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona la ciudad" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="santa-cruz">Santa Cruz</SelectItem>
                          <SelectItem value="la-paz">La Paz</SelectItem>
                          <SelectItem value="cochabamba">Cochabamba</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Dirección Completa</Label>
                    <Input
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="Ej: Av. San Martín #456, Equipetrol"
                    />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Superficie (m²)</Label>
                      <Input
                        type="number"
                        value={formData.surface}
                        onChange={(e) => setFormData({ ...formData, surface: e.target.value })}
                        placeholder="120"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Dormitorios</Label>
                      <Input
                        type="number"
                        value={formData.bedrooms}
                        onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                        placeholder="3"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Baños</Label>
                      <Input
                        type="number"
                        value={formData.bathrooms}
                        onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                        placeholder="2"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Descripción</Label>
                    <Textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe las características principales de tu inmueble..."
                      rows={4}
                    />
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold">Información Financiera</h3>

                  <Alert>
                    <DollarSign className="h-4 w-4" />
                    <AlertDescription>
                      Esta información nos ayuda a evaluar tu solicitud y determinar las mejores condiciones.
                    </AlertDescription>
                  </Alert>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Monto Solicitado (USDT)</Label>
                      <Input
                        type="number"
                        value={formData.requestedAmount}
                        onChange={(e) => setFormData({ ...formData, requestedAmount: e.target.value })}
                        placeholder="50000"
                      />
                      <p className="text-sm text-gray-600">Máximo 50% del valor de tasación</p>
                    </div>

                    <div className="space-y-2">
                      <Label>Valor Estimado del Inmueble (USDT)</Label>
                      <Input
                        type="number"
                        value={formData.currentValue}
                        onChange={(e) => setFormData({ ...formData, currentValue: e.target.value })}
                        placeholder="100000"
                      />
                      <p className="text-sm text-gray-600">Valor aproximado actual</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Ingresos Mensuales (Bs)</Label>
                    <Input
                      type="number"
                      value={formData.monthlyIncome}
                      onChange={(e) => setFormData({ ...formData, monthlyIncome: e.target.value })}
                      placeholder="15000"
                    />
                    <p className="text-sm text-gray-600">Para evaluar capacidad de pago</p>
                  </div>

                  {formData.requestedAmount && formData.currentValue && (
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Resumen Financiero</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>LTV (Loan-to-Value):</span>
                          <span className="font-medium">
                            {((Number(formData.requestedAmount) / Number(formData.currentValue)) * 100).toFixed(1)}%
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Pago Mensual Estimado:</span>
                          <span className="font-medium">
                            ${((Number(formData.requestedAmount) * 0.11) / 12).toFixed(2)} USDT
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold">Documentos Requeridos</h3>

                  <div className="grid gap-4">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                      <div className="text-center">
                        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <h4 className="font-medium mb-2">Sube tus documentos</h4>
                        <p className="text-sm text-gray-600 mb-4">
                          Folio Real, Impuestos, Certificado de Libertad de Gravámenes
                        </p>
                        <Input
                          type="file"
                          multiple
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => e.target.files && handleFileUpload("documents", e.target.files)}
                          className="max-w-xs mx-auto"
                        />
                      </div>
                    </div>

                    {formData.documents.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="font-medium">Documentos Subidos:</h4>
                        {formData.documents.map((file, index) => (
                          <div key={index} className="flex items-center justify-between p-2 border rounded">
                            <div className="flex items-center space-x-2">
                              <FileText className="w-4 h-4 text-blue-600" />
                              <span className="text-sm">{file.name}</span>
                            </div>
                            <Badge variant="outline">{(file.size / 1024 / 1024).toFixed(1)} MB</Badge>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Todos los documentos deben estar vigentes y ser legibles. Formatos aceptados: PDF, JPG, PNG.
                    </AlertDescription>
                  </Alert>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold">Fotos del Inmueble</h3>

                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                    <div className="text-center">
                      <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h4 className="font-medium mb-2">Sube fotos de tu propiedad</h4>
                      <p className="text-sm text-gray-600 mb-4">
                        Incluye fotos del exterior, interior, y áreas principales
                      </p>
                      <Input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={(e) => e.target.files && handleFileUpload("photos", e.target.files)}
                        className="max-w-xs mx-auto"
                      />
                    </div>
                  </div>

                  {formData.photos.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-medium">Fotos Subidas: {formData.photos.length}</h4>
                      <div className="grid grid-cols-3 gap-2">
                        {formData.photos.slice(0, 6).map((file, index) => (
                          <div
                            key={index}
                            className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center"
                          >
                            <Camera className="w-8 h-8 text-gray-400" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {currentStep === 5 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold">Revisión de Solicitud</h3>

                  <div className="grid gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Información del Inmueble</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex justify-between">
                          <span>Tipo:</span>
                          <span className="font-medium">{formData.propertyType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Ciudad:</span>
                          <span className="font-medium">{formData.city}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Superficie:</span>
                          <span className="font-medium">{formData.surface} m²</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Información Financiera</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex justify-between">
                          <span>Monto Solicitado:</span>
                          <span className="font-medium">${formData.requestedAmount} USDT</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Valor Estimado:</span>
                          <span className="font-medium">${formData.currentValue} USDT</span>
                        </div>
                        <div className="flex justify-between">
                          <span>LTV:</span>
                          <span className="font-medium">
                            {((Number(formData.requestedAmount) / Number(formData.currentValue)) * 100).toFixed(1)}%
                          </span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Documentos y Fotos</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex justify-between">
                          <span>Documentos:</span>
                          <span className="font-medium">{formData.documents.length} archivos</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Fotos:</span>
                          <span className="font-medium">{formData.photos.length} imágenes</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Alert>
                    <CheckCircle2 className="h-4 w-4" />
                    <AlertDescription>
                      Tu solicitud será revisada por nuestro equipo en 24-48 horas. Te contactaremos para coordinar la
                      tasación profesional.
                    </AlertDescription>
                  </Alert>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6 border-t">
              <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 1}>
                Anterior
              </Button>

              {currentStep < 5 ? (
                <Button onClick={handleNext}>Siguiente</Button>
              ) : (
                <Button onClick={handleSubmit} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    "Enviar Solicitud"
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
