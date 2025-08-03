"use client"

import { useState, useEffect } from "react"
import { web3AuthService, type Web3AuthState } from "@/lib/web3auth/web3auth-service"

export function useWeb3Auth() {
  const [state, setState] = useState<Web3AuthState>(web3AuthService.getState())

  useEffect(() => {
    // Inicializar Web3Auth cuando el componente se monta
    const initializeWeb3Auth = async () => {
      if (!state.isInitialized) {
        await web3AuthService.initialize()
      }
    }

    initializeWeb3Auth()

    // Suscribirse a cambios de estado
    const unsubscribe = web3AuthService.subscribe(setState)
    return unsubscribe
  }, [])

  const connect = async () => {
    try {
      await web3AuthService.connect()
    } catch (error) {
      console.error("Error connecting:", error)
    }
  }

  const disconnect = async () => {
    try {
      await web3AuthService.disconnect()
    } catch (error) {
      console.error("Error disconnecting:", error)
    }
  }

  const signMessage = async (message: string) => {
    try {
      return await web3AuthService.signMessage(message)
    } catch (error) {
      console.error("Error signing message:", error)
      throw error
    }
  }

  const sendTransaction = async (transaction: any) => {
    try {
      return await web3AuthService.sendTransaction(transaction)
    } catch (error) {
      console.error("Error sending transaction:", error)
      throw error
    }
  }

  return {
    ...state,
    connect,
    disconnect,
    signMessage,
    sendTransaction,
  }
}
