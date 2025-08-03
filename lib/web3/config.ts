// Configuración de Web3 y contratos
export const NETWORKS = {
  ETHEREUM_MAINNET: {
    chainId: "0x1",
    chainName: "Ethereum Mainnet",
    nativeCurrency: {
      name: "Ethereum",
      symbol: "ETH",
      decimals: 18,
    },
    rpcUrls: ["https://mainnet.infura.io/v3/YOUR_INFURA_KEY"],
    blockExplorerUrls: ["https://etherscan.io"],
  },
  POLYGON: {
    chainId: "0x89",
    chainName: "Polygon Mainnet",
    nativeCurrency: {
      name: "MATIC",
      symbol: "MATIC",
      decimals: 18,
    },
    rpcUrls: ["https://polygon-rpc.com"],
    blockExplorerUrls: ["https://polygonscan.com"],
  },
  BSC: {
    chainId: "0x38",
    chainName: "Binance Smart Chain",
    nativeCurrency: {
      name: "BNB",
      symbol: "BNB",
      decimals: 18,
    },
    rpcUrls: ["https://bsc-dataseed.binance.org"],
    blockExplorerUrls: ["https://bscscan.com"],
  },
  // Para desarrollo - Polygon Mumbai Testnet
  POLYGON_MUMBAI: {
    chainId: "0x13881",
    chainName: "Polygon Mumbai Testnet",
    nativeCurrency: {
      name: "MATIC",
      symbol: "MATIC",
      decimals: 18,
    },
    rpcUrls: ["https://rpc-mumbai.maticvigil.com"],
    blockExplorerUrls: ["https://mumbai.polygonscan.com"],
  },
}

// Direcciones de contratos (actualizar con las reales)
export const CONTRACT_ADDRESSES = {
  USDT: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F", // USDT en Polygon
  REAL_ESTATE_INVESTMENT: "0x...", // Tu contrato principal
  PROPERTY_TOKEN: "0x...", // Contrato de tokens de propiedades
}

// ABI del contrato USDT (simplificado)
export const USDT_ABI = [
  {
    constant: true,
    inputs: [{ name: "_owner", type: "address" }],
    name: "balanceOf",
    outputs: [{ name: "balance", type: "uint256" }],
    type: "function",
  },
  {
    constant: false,
    inputs: [
      { name: "_to", type: "address" },
      { name: "_value", type: "uint256" },
    ],
    name: "transfer",
    outputs: [{ name: "", type: "bool" }],
    type: "function",
  },
  {
    constant: false,
    inputs: [
      { name: "_spender", type: "address" },
      { name: "_value", type: "uint256" },
    ],
    name: "approve",
    outputs: [{ name: "", type: "bool" }],
    type: "function",
  },
  {
    constant: true,
    inputs: [
      { name: "_owner", type: "address" },
      { name: "_spender", type: "address" },
    ],
    name: "allowance",
    outputs: [{ name: "", type: "uint256" }],
    type: "function",
  },
]

// ABI del contrato de inversión inmobiliaria
export const REAL_ESTATE_ABI = [
  {
    inputs: [
      { name: "propertyId", type: "uint256" },
      { name: "amount", type: "uint256" },
    ],
    name: "invest",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ name: "propertyId", type: "uint256" }],
    name: "getPropertyDetails",
    outputs: [
      { name: "totalAmount", type: "uint256" },
      { name: "raisedAmount", type: "uint256" },
      { name: "interestRate", type: "uint256" },
      { name: "isActive", type: "bool" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      { name: "investor", type: "address" },
      { name: "propertyId", type: "uint256" },
    ],
    name: "getInvestmentAmount",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "propertyId", type: "uint256" }],
    name: "claimReturns",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
]

export const DEFAULT_NETWORK = process.env.NODE_ENV === "production" ? NETWORKS.POLYGON : NETWORKS.POLYGON_MUMBAI
