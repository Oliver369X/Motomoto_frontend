import { Web3Auth } from "@web3auth/modal"
import { ADAPTER_EVENTS, type CONNECTED_EVENT_DATA } from "@web3auth/base"
import { EthereumPrivateKeyProvider } from "@web3auth/ethereum-provider"
import { WEB3AUTH_CONFIG, DEFAULT_CHAIN } from "./config"

export interface Web3AuthUser {
  email?: string
  name?: string
  profileImage?: string
  verifier: string
  verifierId: string
  typeOfLogin: string
}

export interface Web3AuthState {
  isInitialized: boolean
  isConnected: boolean
  isLoading: boolean
  user: Web3AuthUser | null
  provider: any
  address: string | null
  balance: string | null
  error: string | null
}

class Web3AuthService {
  private static instance: Web3AuthService
  private web3auth: Web3Auth | null = null
  private listeners: ((state: Web3AuthState) => void)[] = []
  private state: Web3AuthState = {
    isInitialized: false,
    isConnected: false,
    isLoading: false,
    user: null,
    provider: null,
    address: null,
    balance: null,
    error: null,
  }

  static getInstance(): Web3AuthService {
    if (!Web3AuthService.instance) {
      Web3AuthService.instance = new Web3AuthService()
    }
    return Web3AuthService.instance
  }

  async initialize(): Promise<void> {
    if (this.web3auth) {
      return
    }

    try {
      this.updateState({ isLoading: true, error: null })

      // Configurar el proveedor de Ethereum
      const privateKeyProvider = new EthereumPrivateKeyProvider({
        config: {
          chainConfig: DEFAULT_CHAIN,
        },
      })

      // Inicializar Web3Auth con configuración simplificada
      this.web3auth = new Web3Auth({
        clientId: WEB3AUTH_CONFIG.clientId,
        web3AuthNetwork: WEB3AUTH_CONFIG.web3AuthNetwork,
        privateKeyProvider,
        uiConfig: {
          appName: "InvestBolivia",
          defaultLanguage: "es",
          mode: "light",
          theme: {
            primary: "#3B82F6",
          },
        },
      })

      // Configurar event listeners de forma más segura
      this.setupEventListeners()

      // Inicializar el modal
      await this.web3auth.initModal()

      this.updateState({
        isInitialized: true,
        isLoading: false,
      })

      // Verificar si ya hay una sesión activa
      if (this.web3auth.connected) {
        await this.handleConnection()
      }
    } catch (error: any) {
      console.error("Error initializing Web3Auth:", error)
      this.updateState({
        isLoading: false,
        error: error.message || "Error al inicializar Web3Auth",
      })
    }
  }

  private setupEventListeners(): void {
    if (!this.web3auth) return

    try {
      this.web3auth.on(ADAPTER_EVENTS.CONNECTED, (data: CONNECTED_EVENT_DATA) => {
        console.log("Web3Auth connected:", data)
        this.handleConnection()
      })

      this.web3auth.on(ADAPTER_EVENTS.CONNECTING, () => {
        console.log("Web3Auth connecting...")
        this.updateState({ isLoading: true })
      })

      this.web3auth.on(ADAPTER_EVENTS.DISCONNECTED, () => {
        console.log("Web3Auth disconnected")
        this.handleDisconnection()
      })

      this.web3auth.on(ADAPTER_EVENTS.ERRORED, (error: any) => {
        console.error("Web3Auth error:", error)
        this.updateState({
          isLoading: false,
          error: error.message || "Error en Web3Auth",
        })
      })
    } catch (error) {
      console.warn("Error setting up event listeners:", error)
    }
  }

  private async handleConnection(): Promise<void> {
    if (!this.web3auth?.connected) return

    try {
      // Obtener información del usuario
      const user = await this.web3auth.getUserInfo()

      // Obtener el proveedor
      const provider = this.web3auth.provider

      // Obtener la dirección de la wallet
      const address = await this.getAddress(provider)

      // Obtener el balance
      const balance = await this.getBalance(provider, address)

      this.updateState({
        isConnected: true,
        isLoading: false,
        user: user as Web3AuthUser,
        provider,
        address,
        balance,
        error: null,
      })
    } catch (error: any) {
      console.error("Error handling connection:", error)
      this.updateState({
        isLoading: false,
        error: error.message || "Error al conectar",
      })
    }
  }

  private handleDisconnection(): void {
    this.updateState({
      isConnected: false,
      isLoading: false,
      user: null,
      provider: null,
      address: null,
      balance: null,
      error: null,
    })
  }

  async connect(): Promise<void> {
    if (!this.web3auth) {
      throw new Error("Web3Auth no está inicializado")
    }

    try {
      this.updateState({ isLoading: true, error: null })
      await this.web3auth.connect()
    } catch (error: any) {
      console.error("Error connecting:", error)
      this.updateState({
        isLoading: false,
        error: error.message || "Error al conectar",
      })
      throw error
    }
  }

  async disconnect(): Promise<void> {
    if (!this.web3auth) {
      return
    }

    try {
      this.updateState({ isLoading: true })
      await this.web3auth.logout()
    } catch (error: any) {
      console.error("Error disconnecting:", error)
      this.updateState({
        isLoading: false,
        error: error.message || "Error al desconectar",
      })
    }
  }

  private async getAddress(provider: any): Promise<string | null> {
    if (!provider) return null

    try {
      const accounts = await provider.request({
        method: "eth_accounts",
      })
      return accounts[0] || null
    } catch (error) {
      console.error("Error getting address:", error)
      return null
    }
  }

  private async getBalance(provider: any, address: string | null): Promise<string | null> {
    if (!provider || !address) return null

    try {
      const balance = await provider.request({
        method: "eth_getBalance",
        params: [address, "latest"],
      })

      // Convertir de Wei a Ether
      const balanceInEther = (Number.parseInt(balance, 16) / Math.pow(10, 18)).toFixed(4)
      return balanceInEther
    } catch (error) {
      console.error("Error getting balance:", error)
      return null
    }
  }

  async signMessage(message: string): Promise<string> {
    if (!this.state.provider || !this.state.address) {
      throw new Error("No hay conexión activa")
    }

    try {
      const signature = await this.state.provider.request({
        method: "personal_sign",
        params: [message, this.state.address],
      })
      return signature
    } catch (error: any) {
      throw new Error("Error al firmar mensaje: " + error.message)
    }
  }

  async sendTransaction(transaction: any): Promise<string> {
    if (!this.state.provider) {
      throw new Error("No hay conexión activa")
    }

    try {
      const txHash = await this.state.provider.request({
        method: "eth_sendTransaction",
        params: [transaction],
      })
      return txHash
    } catch (error: any) {
      throw new Error("Error al enviar transacción: " + error.message)
    }
  }

  private updateState(newState: Partial<Web3AuthState>): void {
    this.state = { ...this.state, ...newState }
    this.listeners.forEach((listener) => listener(this.state))
  }

  subscribe(listener: (state: Web3AuthState) => void): () => void {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener)
    }
  }

  getState(): Web3AuthState {
    return this.state
  }
}

export const web3AuthService = Web3AuthService.getInstance()
