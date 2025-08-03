import { CONTRACT_ADDRESSES, DEFAULT_CHAIN } from "./config"

export class Web3AuthContractService {
  private static instance: Web3AuthContractService

  static getInstance(): Web3AuthContractService {
    if (!Web3AuthContractService.instance) {
      Web3AuthContractService.instance = new Web3AuthContractService()
    }
    return Web3AuthContractService.instance
  }

  async getUSDTBalance(provider: any, address: string): Promise<string> {
    try {
      const contractAddresses = CONTRACT_ADDRESSES[DEFAULT_CHAIN.chainId as keyof typeof CONTRACT_ADDRESSES]
      if (!contractAddresses?.USDT) {
        throw new Error("Dirección de contrato USDT no configurada")
      }

      const data = this.encodeFunction("balanceOf", ["address"], [address])

      const result = await provider.request({
        method: "eth_call",
        params: [
          {
            to: contractAddresses.USDT,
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

  async approveUSDT(provider: any, spenderAddress: string, amount: string): Promise<string> {
    try {
      const contractAddresses = CONTRACT_ADDRESSES[DEFAULT_CHAIN.chainId as keyof typeof CONTRACT_ADDRESSES]
      if (!contractAddresses?.USDT) {
        throw new Error("Dirección de contrato USDT no configurada")
      }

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
            to: contractAddresses.USDT,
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

  async investInProperty(provider: any, propertyId: number, amount: string): Promise<string> {
    try {
      const contractAddresses = CONTRACT_ADDRESSES[DEFAULT_CHAIN.chainId as keyof typeof CONTRACT_ADDRESSES]
      if (!contractAddresses?.REAL_ESTATE_INVESTMENT) {
        throw new Error("Dirección de contrato de inversión no configurada")
      }

      const accounts = await provider.request({ method: "eth_accounts" })
      if (accounts.length === 0) {
        throw new Error("No hay cuentas conectadas")
      }

      // Primero aprobar USDT
      await this.approveUSDT(provider, contractAddresses.REAL_ESTATE_INVESTMENT, amount)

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
            to: contractAddresses.REAL_ESTATE_INVESTMENT,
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

  async waitForTransaction(provider: any, txHash: string): Promise<any> {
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
    // En producción, usar una librería como ethers.js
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

  private keccak256(data: string): string {
    // Implementación simplificada - en producción usar crypto-js o similar
    return (
      "0x" +
      Array.from(data)
        .map((c) => c.charCodeAt(0).toString(16))
        .join("")
        .padEnd(64, "0")
    )
  }
}

export const web3AuthContractService = Web3AuthContractService.getInstance()
