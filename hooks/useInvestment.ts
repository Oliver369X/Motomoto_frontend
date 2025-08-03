"use client"

import { useState } from "react"
import { contractService } from "@/lib/web3/contracts"
import { useWallet } from "./useWallet"

export function useInvestment() {
  const { address, isConnected } = useWallet()
  const [isInvesting, setIsInvesting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const invest = async (propertyId: number, amount: string) => {
    if (!isConnected || !address) {
      throw new Error("Wallet no conectada")
    }

    setIsInvesting(true)
    setError(null)

    try {
      // Verificar balance USDT
      const balance = await contractService.getUSDTBalance(address)
      if (Number.parseFloat(balance) < Number.parseFloat(amount)) {
        throw new Error("Balance USDT insuficiente")
      }

      // Realizar inversión
      const txHash = await contractService.investInProperty(propertyId, amount)

      // Esperar confirmación
      await contractService.waitForTransaction(txHash)

      return txHash
    } catch (err: any) {
      setError(err.message)
      throw err
    } finally {
      setIsInvesting(false)
    }
  }

  const claimReturns = async (propertyId: number) => {
    if (!isConnected || !address) {
      throw new Error("Wallet no conectada")
    }

    setIsInvesting(true)
    setError(null)

    try {
      const txHash = await contractService.claimReturns(propertyId)
      await contractService.waitForTransaction(txHash)
      return txHash
    } catch (err: any) {
      setError(err.message)
      throw err
    } finally {
      setIsInvesting(false)
    }
  }

  const getUserInvestment = async (propertyId: number) => {
    if (!address) return "0.00"

    try {
      return await contractService.getUserInvestment(address, propertyId)
    } catch (err) {
      console.error("Error getting user investment:", err)
      return "0.00"
    }
  }

  const getPropertyDetails = async (propertyId: number) => {
    try {
      return await contractService.getPropertyDetails(propertyId)
    } catch (err) {
      console.error("Error getting property details:", err)
      return null
    }
  }

  return {
    invest,
    claimReturns,
    getUserInvestment,
    getPropertyDetails,
    isInvesting,
    error,
  }
}
