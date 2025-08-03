"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Upload, FileText, Camera, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"

interface KYCVerificationModalProps {
  isOpen: boolean
  onClose: () => void
}

export function KYCVerificationModal({ isOpen, onClose }: KYCVerificationModalProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState({
    idFront: null as File | null,
    idBack: null as File | null,
    selfie: null as File | null,
  })

  const steps = [
    { id: 1, title: "Documento de Identidad (Frente)", icon: FileText },
    { id: 2, title: "Documento de Identidad (Reverso)", icon: FileText },
    { id: 3, title: "Selfie de Verificación", icon: Camera },
    { id: 4, title: "Revisión y Envío", icon: CheckCircle2 },
  ]

  const handleFileUpload = (type: keyof typeof uploadedFiles, file: File) => {
    setUploadedFiles((prev) => ({ ...prev, [type]: file }))
  }

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleSubmit = async () => {
    setIsUploading(true)

    // Simular upload
    await new Promise((resolve) => setTimeout(resolve, 3000))

    setIsUploading(false)
    onClose()

    // Mostrar notificación de éxito
    alert("Documentos enviados exitosamente. Recibirás una confirmación en 24-48 horas.")
  }

  const progress = (currentStep / 4) * 100

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Verificación de Identidad (KYC)</DialogTitle>
          <DialogDescription>
            Para tu seguridad y cumplimiento regulatorio, necesitamos verificar tu identidad
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Paso {currentStep} de 4</span>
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
          <div className="min-h-64">
            {currentStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Sube la parte frontal de tu cédula</h3>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Arrastra tu archivo aquí o haz clic para seleccionar</p>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) handleFileUpload("idFront", file)
                    }}
                    className="max-w-xs mx-auto"
                  />
                  {uploadedFiles.idFront && <p className="text-green-600 mt-2">✓ {uploadedFiles.idFront.name}</p>}
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Sube la parte posterior de tu cédula</h3>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Arrastra tu archivo aquí o haz clic para seleccionar</p>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) handleFileUpload("idBack", file)
                    }}
                    className="max-w-xs mx-auto"
                  />
                  {uploadedFiles.idBack && <p className="text-green-600 mt-2">✓ {uploadedFiles.idBack.name}</p>}
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Toma una selfie para verificación</h3>
                <Alert>
                  <Camera className="h-4 w-4" />
                  <AlertDescription>
                    Asegúrate de que tu rostro esté bien iluminado y claramente visible
                  </AlertDescription>
                </Alert>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Sube una foto clara de tu rostro</p>
                  <Input
                    type="file"
                    accept="image/*"
                    capture="user"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) handleFileUpload("selfie", file)
                    }}
                    className="max-w-xs mx-auto"
                  />
                  {uploadedFiles.selfie && <p className="text-green-600 mt-2">✓ {uploadedFiles.selfie.name}</p>}
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Revisa tus documentos</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <span>Cédula (Frente)</span>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <span>Cédula (Reverso)</span>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Camera className="w-5 h-5 text-blue-600" />
                      <span>Selfie de Verificación</span>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Al enviar estos documentos, confirmas que la información es veraz y autoriza su verificación.
                  </AlertDescription>
                </Alert>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => (currentStep > 1 ? setCurrentStep(currentStep - 1) : onClose())}>
              {currentStep === 1 ? "Cancelar" : "Anterior"}
            </Button>

            {currentStep < 4 ? (
              <Button
                onClick={handleNext}
                disabled={
                  (currentStep === 1 && !uploadedFiles.idFront) ||
                  (currentStep === 2 && !uploadedFiles.idBack) ||
                  (currentStep === 3 && !uploadedFiles.selfie)
                }
              >
                Siguiente
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={isUploading}>
                {isUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  "Enviar Documentos"
                )}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
