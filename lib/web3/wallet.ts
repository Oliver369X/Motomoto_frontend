import { DEFAULT_NETWORK } from "./config"

declare global {
  interface Window {
    ethereum?: any
  }
}

export interface WalletState {
  isConnected: boolean
  address: string | null
  chainId: string | null
  balance: string | null
}

export class WalletService {
  private static instance: WalletService
  private listeners: ((state: WalletState) => void)[] = []
  private state: WalletState = {
    isConnected: false,
    address: null,
    chainId: null,
    balance: null,
  }

  static getInstance(): WalletService {
    if (!WalletService.instance) {
      WalletService.instance = new WalletService()
    }
    return WalletService.instance
  }

  constructor() {
    if (typeof window !== "undefined" && window.ethereum) {
      this.setupEventListeners()
      this.checkConnection()
    }
  }

  private setupEventListeners() {
    if (!window.ethereum) return

    window.ethereum.on("accountsChanged", (accounts: string[]) => {
      if (accounts.length === 0) {
        this.disconnect()
      } else {
        this.updateState({ address: accounts[0] })
        this.updateBalance()
      }
    })

    window.ethereum.on("chainChanged", (chainId: string) => {
      this.updateState({ chainId })
      this.updateBalance()
    })

    window.ethereum.on("disconnect", () => {
      this.disconnect()
    })
  }

  private async checkConnection() {
    if (!window.ethereum) return

    try {
      const accounts = await window.ethereum.request({ method: "eth_accounts" })
      const chainId = await window.ethereum.request({ method: "eth_chainId" })

      if (accounts.length > 0) {
        this.updateState({
          isConnected: true,
          address: accounts[0],
          chainId,
        })
        await this.updateBalance()
      }
    } catch (error) {
      console.error("Error checking wallet connection:", error)
    }
  }

  async connect(): Promise<WalletState> {
    if (!window.ethereum) {
      throw new Error("MetaMask no está instalado")
    }

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      })

      const chainId = await window.ethereum.request({ method: "eth_chainId" })

      this.updateState({
        isConnected: true,
        address: accounts[0],
        chainId,
      })

      await this.updateBalance()
      await this.switchToCorrectNetwork()

      return this.state
    } catch (error: any) {
      if (error.code === 4001) {
        throw new Error("Usuario rechazó la conexión")
      }
      throw new Error("Error al conectar wallet: " + error.message)
    }
  }

  async switchToCorrectNetwork(): Promise<void> {
    if (!window.ethereum) return

    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: DEFAULT_NETWORK.chainId }],
      })
    } catch (switchError: any) {
      // Si la red no está agregada, la agregamos
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [DEFAULT_NETWORK],
          })
        } catch (addError) {
          throw new Error("Error al agregar la red")
        }
      } else {
        throw new Error("Error al cambiar de red")
      }
    }
  }

  private async updateBalance() {
    if (!this.state.address || !window.ethereum) return

    try {
      const balance = await window.ethereum.request({
        method: "eth_getBalance",
        params: [this.state.address, "latest"],
      })

      // Convertir de Wei a Ether
      const balanceInEther = (Number.parseInt(balance, 16) / Math.pow(10, 18)).toFixed(4)
      this.updateState({ balance: balanceInEther })
    } catch (error) {
      console.error("Error updating balance:", error)
    }
  }

  disconnect() {
    this.updateState({
      isConnected: false,
      address: null,
      chainId: null,
      balance: null,
    })
  }

  private updateState(newState: Partial<WalletState>) {
    this.state = { ...this.state, ...newState }
    this.listeners.forEach((listener) => listener(this.state))
  }

  subscribe(listener: (state: WalletState) => void) {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener)
    }
  }

  getState(): WalletState {
    return this.state
  }

  async signMessage(message: string): Promise<string> {
    if (!window.ethereum || !this.state.address) {
      throw new Error("Wallet no conectada")
    }

    try {
      const signature = await window.ethereum.request({
        method: "personal_sign",
        params: [message, this.state.address],
      })
      return signature
    } catch (error: any) {
      throw new Error("Error al firmar mensaje: " + error.message)
    }
  }
}

export const walletService = WalletService.getInstance()
