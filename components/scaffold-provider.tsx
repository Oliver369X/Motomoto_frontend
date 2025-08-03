"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface ScaffoldContextType {
  isConnected: boolean
  address: string
  balance: number
  connect: (walletType: string) => Promise<void>
  disconnect: () => void
}

const ScaffoldContext = createContext<ScaffoldContextType | undefined>(undefined)

export function ScaffoldProvider({ children }: { children: ReactNode }) {
  const [isConnected, setIsConnected] = useState(false)
  const [address, setAddress] = useState("")
  const [balance, setBalance] = useState(0)

  // Simulate persistent connection
  useEffect(() => {
    const savedConnection = localStorage.getItem("hipoteca-wallet-connected")
    if (savedConnection === "true") {
      setIsConnected(true)
      setAddress("0x742d35Cc6634C0532925a3b8D4C9db96C4b4d4d4")
      setBalance(8441.25)
    }
  }, [])

  const connect = async (walletType: string) => {
    // Simulate connection delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsConnected(true)
    setAddress("0x742d35Cc6634C0532925a3b8D4C9db96C4b4d4d4")
    setBalance(8441.25)

    localStorage.setItem("hipoteca-wallet-connected", "true")
  }

  const disconnect = () => {
    setIsConnected(false)
    setAddress("")
    setBalance(0)
    localStorage.removeItem("hipoteca-wallet-connected")
  }

  return (
    <ScaffoldContext.Provider
      value={{
        isConnected,
        address,
        balance,
        connect,
        disconnect,
      }}
    >
      {children}
    </ScaffoldContext.Provider>
  )
}

export function useScaffold() {
  const context = useContext(ScaffoldContext)
  if (context === undefined) {
    throw new Error("useScaffold must be used within a ScaffoldProvider")
  }
  return context
}
