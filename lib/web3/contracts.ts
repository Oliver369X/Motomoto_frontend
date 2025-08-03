import { CONTRACT_ADDRESSES } from "./config"

declare global {
  interface Window {
    ethereum?: any
  }
}

export class ContractService {
  private static instance: ContractService

  static getInstance(): ContractService {
    if (!ContractService.instance) {
      ContractService.instance = new ContractService()
    }
    return ContractService.instance
  }

  private async getWeb3Provider() {
    if (!window.ethereum) {
      throw new Error("MetaMask no está disponible")
    }
    return window.ethereum
  }

  async getUSDTBalance(address: string): Promise<string> {
    try {
      const provider = await this.getWeb3Provider()

      const data = this.encodeFunction("balanceOf", ["address"], [address])

      const result = await provider.request({
        method: "eth_call",
        params: [
          {
            to: CONTRACT_ADDRESSES.USDT,
            data: data,
          },
          "latest",
        ],
      })

      // Convertir de Wei a USDT (6 decimales para USDT)
      const balance = Number.parseInt(result, 16) / Math.pow(10, 6)
      return balance.toFixed(2)
    } catch (error) {
      console.error("Error getting USDT balance:", error)
      return "0.00"
    }
  }

  async approveUSDT(spenderAddress: string, amount: string): Promise<string> {
    try {
      const provider = await this.getWeb3Provider()
      const accounts = await provider.request({ method: "eth_accounts" })

      if (accounts.length === 0) {
        throw new Error("No hay cuentas conectadas")
      }

      // Convertir amount a Wei (6 decimales para USDT)
      const amountInWei = Math.floor(Number.parseFloat(amount) * Math.pow(10, 6)).toString(16)

      const data = this.encodeFunction("approve", ["address", "uint256"], [spenderAddress, "0x" + amountInWei])

      const txHash = await provider.request({
        method: "eth_sendTransaction",
        params: [
          {
            from: accounts[0],
            to: CONTRACT_ADDRESSES.USDT,
            data: data,
            gas: "0x15F90", // 90000 gas
          },
        ],
      })

      return txHash
    } catch (error: any) {
      throw new Error("Error al aprobar USDT: " + error.message)
    }
  }

  async investInProperty(propertyId: number, amount: string): Promise<string> {
    try {
      const provider = await this.getWeb3Provider()
      const accounts = await provider.request({ method: "eth_accounts" })

      if (accounts.length === 0) {
        throw new Error("No hay cuentas conectadas")
      }

      // Primero aprobar USDT
      await this.approveUSDT(CONTRACT_ADDRESSES.REAL_ESTATE_INVESTMENT, amount)

      // Esperar un poco para que la aprobación se confirme
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Convertir amount a Wei (6 decimales para USDT)
      const amountInWei = Math.floor(Number.parseFloat(amount) * Math.pow(10, 6)).toString(16)

      const data = this.encodeFunction("invest", ["uint256", "uint256"], [propertyId.toString(), "0x" + amountInWei])

      const txHash = await provider.request({
        method: "eth_sendTransaction",
        params: [
          {
            from: accounts[0],
            to: CONTRACT_ADDRESSES.REAL_ESTATE_INVESTMENT,
            data: data,
            gas: "0x30D40", // 200000 gas
          },
        ],
      })

      return txHash
    } catch (error: any) {
      throw new Error("Error al invertir: " + error.message)
    }
  }

  async getPropertyDetails(propertyId: number) {
    try {
      const provider = await this.getWeb3Provider()

      const data = this.encodeFunction("getPropertyDetails", ["uint256"], [propertyId.toString()])

      const result = await provider.request({
        method: "eth_call",
        params: [
          {
            to: CONTRACT_ADDRESSES.REAL_ESTATE_INVESTMENT,
            data: data,
          },
          "latest",
        ],
      })

      // Decodificar resultado (simplificado)
      return this.decodePropertyDetails(result)
    } catch (error) {
      console.error("Error getting property details:", error)
      return null
    }
  }

  async getUserInvestment(address: string, propertyId: number): Promise<string> {
    try {
      const provider = await this.getWeb3Provider()

      const data = this.encodeFunction("getInvestmentAmount", ["address", "uint256"], [address, propertyId.toString()])

      const result = await provider.request({
        method: "eth_call",
        params: [
          {
            to: CONTRACT_ADDRESSES.REAL_ESTATE_INVESTMENT,
            data: data,
          },
          "latest",
        ],
      })

      const amount = Number.parseInt(result, 16) / Math.pow(10, 6)
      return amount.toFixed(2)
    } catch (error) {
      console.error("Error getting user investment:", error)
      return "0.00"
    }
  }

  async claimReturns(propertyId: number): Promise<string> {
    try {
      const provider = await this.getWeb3Provider()
      const accounts = await provider.request({ method: "eth_accounts" })

      if (accounts.length === 0) {
        throw new Error("No hay cuentas conectadas")
      }

      const data = this.encodeFunction("claimReturns", ["uint256"], [propertyId.toString()])

      const txHash = await provider.request({
        method: "eth_sendTransaction",
        params: [
          {
            from: accounts[0],
            to: CONTRACT_ADDRESSES.REAL_ESTATE_INVESTMENT,
            data: data,
            gas: "0x15F90", // 90000 gas
          },
        ],
      })

      return txHash
    } catch (error: any) {
      throw new Error("Error al reclamar rendimientos: " + error.message)
    }
  }

  async waitForTransaction(txHash: string): Promise<any> {
    const provider = await this.getWeb3Provider()

    return new Promise((resolve, reject) => {
      const checkTransaction = async () => {
        try {
          const receipt = await provider.request({
            method: "eth_getTransactionReceipt",
            params: [txHash],
          })

          if (receipt) {
            if (receipt.status === "0x1") {
              resolve(receipt)
            } else {
              reject(new Error("Transacción falló"))
            }
          } else {
            // Seguir esperando
            setTimeout(checkTransaction, 2000)
          }
        } catch (error) {
          reject(error)
        }
      }

      checkTransaction()
    })
  }

  private encodeFunction(functionName: string, types: string[], values: any[]): string {
    // Implementación simplificada de encoding de funciones
    // En producción, usar una librería como ethers.js o web3.js
    const functionSignature = this.getFunctionSignature(functionName, types)
    const encodedParams = this.encodeParameters(types, values)
    return functionSignature + encodedParams.slice(2)
  }

  private getFunctionSignature(functionName: string, types: string[]): string {
    const signature = `${functionName}(${types.join(",")})`
    return this.keccak256(signature).slice(0, 10)
  }

  private encodeParameters(types: string[], values: any[]): string {
    // Implementación simplificada - en producción usar ethers.js
    let encoded = "0x"

    for (let i = 0; i < types.length; i++) {
      const type = types[i]
      const value = values[i]

      if (type === "uint256") {
        const hex =
          typeof value === "string" && value.startsWith("0x") ? value.slice(2) : Number.parseInt(value).toString(16)
        encoded += hex.padStart(64, "0")
      } else if (type === "address") {
        encoded += value.slice(2).padStart(64, "0")
      }
    }

    return encoded
  }

  private decodePropertyDetails(data: string) {
    // Implementación simplificada de decodificación
    // En producción usar ethers.js o web3.js
    const cleanData = data.slice(2)

    return {
      totalAmount: Number.parseInt(cleanData.slice(0, 64), 16) / Math.pow(10, 6),
      raisedAmount: Number.parseInt(cleanData.slice(64, 128), 16) / Math.pow(10, 6),
      interestRate: Number.parseInt(cleanData.slice(128, 192), 16) / 100,
      isActive: Number.parseInt(cleanData.slice(192, 256), 16) === 1,
    }
  }

  private keccak256(data: string): string {
    // Implementación simplificada - en producción usar crypto-js o similar
    // Por ahora retornamos un hash mock
    return (
      "0x" +
      Array.from(data)
        .map((c) => c.charCodeAt(0).toString(16))
        .join("")
        .padEnd(64, "0")
    )
  }
}

export const contractService = ContractService.getInstance()
