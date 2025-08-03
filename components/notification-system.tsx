"use client"

import { useState, useEffect } from "react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { X, CheckCircle2, AlertCircle, Info, AlertTriangle } from "lucide-react"

interface Notification {
  id: string
  type: "success" | "error" | "info" | "warning"
  title: string
  message: string
  duration?: number
}

export function NotificationSystem() {
  const [notifications, setNotifications] = useState<Notification[]>([])

  const addNotification = (notification: Omit<Notification, "id">) => {
    const id = Math.random().toString(36).substr(2, 9)
    const newNotification = { ...notification, id }

    setNotifications((prev) => [...prev, newNotification])

    if (notification.duration !== 0) {
      setTimeout(() => {
        removeNotification(id)
      }, notification.duration || 5000)
    }
  }

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const getIcon = (type: Notification["type"]) => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="h-4 w-4" />
      case "error":
        return <AlertCircle className="h-4 w-4" />
      case "warning":
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <Info className="h-4 w-4" />
    }
  }

  const getVariant = (type: Notification["type"]) => {
    switch (type) {
      case "error":
        return "destructive"
      default:
        return "default"
    }
  }

  // Ejemplo de uso - esto se llamaría desde otros componentes
  useEffect(() => {
    // Simular notificaciones de ejemplo
    const timer = setTimeout(() => {
      addNotification({
        type: "info",
        title: "Bienvenido",
        message: "Explora las oportunidades de inversión disponibles",
        duration: 3000,
      })
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (notifications.length === 0) return null

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
      {notifications.map((notification) => (
        <Alert key={notification.id} variant={getVariant(notification.type)} className="shadow-lg border">
          {getIcon(notification.type)}
          <div className="flex-1">
            <div className="font-medium">{notification.title}</div>
            <AlertDescription>{notification.message}</AlertDescription>
          </div>
          <Button variant="ghost" size="sm" className="h-auto p-1" onClick={() => removeNotification(notification.id)}>
            <X className="h-4 w-4" />
          </Button>
        </Alert>
      ))}
    </div>
  )
}
