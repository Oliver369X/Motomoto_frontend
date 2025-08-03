"use client"

import { useState } from "react"
import { useWeb3Auth } from "./useWeb3Auth"
import { web3AuthContractService } from "@/lib/web3auth/contract-service"

export function useWeb3AuthInvestment() {
  const { isConnected, provider, address } = useWeb3Auth()
  const [isInvesting, setIsInvesting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const invest = async (propertyId: number, amount: string) => {
    if (!isConnected || !provider || !address) {
      throw new Error("Wallet no conectada")
    }

    setIsInvesting(true)
    setError(null)

    try {
      // Verificar balance USDT
      const balance = await web3AuthContractService.getUSDTBalance(provider, address)
      if (Number.parseFloat(balance) < Number.parseFloat(amount)) {
        throw new Error("Balance USDT insuficiente")
      }

      // Realizar inversión
      const txHash = await web3AuthContractService.investInProperty(propertyId, amount)

      // Esperar confirmación
      await web3AuthContractService.waitForTransaction(provider, txHash)

      return txHash
    } catch (err: any) {
      setError(err.message)
      throw err
    } finally {
      setIsInvesting(false)
    }
  }

  const getUSDTBalance = async () => {
    if (!provider || !address) return "0.00"

    try {
      return await web3AuthContractService.getUSDTBalance(provider, address)
    } catch (err) {
      console.error("Error getting USDT balance:", err)
      return "0.00"
    }
  }

  return {
    invest,
    getUSDTBalance,
    isInvesting,
    error,
  }
}
