"use client"

import { useState, useEffect } from "react"
import { walletService, type WalletState } from "@/lib/web3/wallet"
import { contractService } from "@/lib/web3/contracts"

export function useWallet() {
  const [walletState, setWalletState] = useState<WalletState>(walletService.getState())
  const [usdtBalance, setUsdtBalance] = useState<string>("0.00")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const unsubscribe = walletService.subscribe(setWalletState)
    return unsubscribe
  }, [])

  useEffect(() => {
    if (walletState.isConnected && walletState.address) {
      updateUSDTBalance()
    }
  }, [walletState.isConnected, walletState.address])

  const connect = async () => {
    setIsLoading(true)
    setError(null)

    try {
      await walletService.connect()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const disconnect = () => {
    walletService.disconnect()
    setUsdtBalance("0.00")
  }

  const updateUSDTBalance = async () => {
    if (!walletState.address) return

    try {
      const balance = await contractService.getUSDTBalance(walletState.address)
      setUsdtBalance(balance)
    } catch (err) {
      console.error("Error updating USDT balance:", err)
    }
  }

  const switchNetwork = async () => {
    setIsLoading(true)
    setError(null)

    try {
      await walletService.switchToCorrectNetwork()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const signMessage = async (message: string) => {
    setIsLoading(true)
    setError(null)

    try {
      const signature = await walletService.signMessage(message)
      return signature
    } catch (err: any) {
      setError(err.message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return {
    ...walletState,
    usdtBalance,
    isLoading,
    error,
    connect,
    disconnect,
    switchNetwork,
    signMessage,
    updateUSDTBalance,
  }
}
