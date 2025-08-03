export const scaffoldConfig = {
  targetNetworks: [
    {
      id: 80001,
      name: "Mumbai",
      nativeCurrency: { name: "MATIC", symbol: "MATIC", decimals: 18 },
      rpcUrls: {
        default: { http: ["https://rpc-mumbai.maticvigil.com"] },
        public: { http: ["https://rpc-mumbai.maticvigil.com"] },
      },
      blockExplorers: {
        default: { name: "PolygonScan", url: "https://mumbai.polygonscan.com" },
      },
      testnet: true,
    },
  ],
  pollingInterval: 30000,
  alchemyApiKey: process.env.NEXT_PUBLIC_ALCHEMY_API_KEY,
  walletConnectProjectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID,
  onlyLocalBurnerWallet: false,
  walletAutoConnect: true,
} as const

export const contracts = {
  InvestmentContract: {
    address: "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d4d4",
    abi: [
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
        name: "getProperty",
        outputs: [
          { name: "totalAmount", type: "uint256" },
          { name: "raisedAmount", type: "uint256" },
          { name: "isActive", type: "bool" },
        ],
        stateMutability: "view",
        type: "function",
      },
    ],
  },
  USDTContract: {
    address: "0x326C977E6efc84E512bB9C30f76E30c160eD06FB",
    abi: [
      {
        inputs: [
          { name: "spender", type: "address" },
          { name: "amount", type: "uint256" },
        ],
        name: "approve",
        outputs: [{ name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [{ name: "account", type: "address" }],
        name: "balanceOf",
        outputs: [{ name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function",
      },
    ],
  },
} as const
