"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import { walletService, type WalletState } from "@/lib/web3/wallet"

interface Web3ContextType extends WalletState {
  connect: () => Promise<void>
  disconnect: () => void
  switchNetwork: () => Promise<void>
}

const Web3Context = createContext<Web3ContextType | null>(null)

export function Web3Provider({ children }: { children: React.ReactNode }) {
  const [walletState, setWalletState] = useState<WalletState>(walletService.getState())

  useEffect(() => {
    const unsubscribe = walletService.subscribe(setWalletState)
    return unsubscribe
  }, [])

  const connect = async () => {
    await walletService.connect()
  }

  const disconnect = () => {
    walletService.disconnect()
  }

  const switchNetwork = async () => {
    await walletService.switchToCorrectNetwork()
  }

  const value: Web3ContextType = {
    ...walletState,
    connect,
    disconnect,
    switchNetwork,
  }

  return <Web3Context.Provider value={value}>{children}</Web3Context.Provider>
}

export function useWeb3() {
  const context = useContext(Web3Context)
  if (!context) {
    throw new Error("useWeb3 must be used within Web3Provider")
  }
  return context
}
