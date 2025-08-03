import { CHAIN_NAMESPACES, WEB3AUTH_NETWORK } from "@web3auth/base"

// Configuración de Web3Auth
export const WEB3AUTH_CONFIG = {
  clientId: "BD4g8ccRideCYB8gGgkTKy1Jg1NveKO30zMOSEdoDYKeWPX4idUCTKezbmkhEhU8y3y1sZ0JAjbwTE0BE671iqUY",
  web3AuthNetwork: WEB3AUTH_NETWORK.SAPPHIRE_DEVNET, // Cambiar a SAPPHIRE_MAINNET en producción
}

// Configuración de chains soportadas
export const CHAIN_CONFIGS = {
  polygon: {
    chainNamespace: CHAIN_NAMESPACES.EIP155,
    chainId: "0x89", // Polygon Mainnet
    rpcTarget: "https://polygon-rpc.com",
    displayName: "Polygon Mainnet",
    blockExplorer: "https://polygonscan.com",
    ticker: "MATIC",
    tickerName: "Polygon",
    logo: "https://cryptologos.cc/logos/polygon-matic-logo.png",
  },
  polygonMumbai: {
    chainNamespace: CHAIN_NAMESPACES.EIP155,
    chainId: "0x13881", // Polygon Mumbai Testnet
    rpcTarget: "https://rpc-mumbai.maticvigil.com",
    displayName: "Polygon Mumbai Testnet",
    blockExplorer: "https://mumbai.polygonscan.com",
    ticker: "MATIC",
    tickerName: "Polygon",
    logo: "https://cryptologos.cc/logos/polygon-matic-logo.png",
  },
  bsc: {
    chainNamespace: CHAIN_NAMESPACES.EIP155,
    chainId: "0x38", // BSC Mainnet
    rpcTarget: "https://bsc-dataseed.binance.org",
    displayName: "Binance Smart Chain",
    blockExplorer: "https://bscscan.com",
    ticker: "BNB",
    tickerName: "Binance Coin",
    logo: "https://cryptologos.cc/logos/bnb-bnb-logo.png",
  },
}

// Chain por defecto (usar testnet en desarrollo)
export const DEFAULT_CHAIN = process.env.NODE_ENV === "production" ? CHAIN_CONFIGS.polygon : CHAIN_CONFIGS.polygonMumbai

// Configuración de contratos (actualizar con direcciones reales)
export const CONTRACT_ADDRESSES = {
  [CHAIN_CONFIGS.polygon.chainId]: {
    USDT: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F",
    REAL_ESTATE_INVESTMENT: "0x...", // Tu contrato en Polygon
  },
  [CHAIN_CONFIGS.polygonMumbai.chainId]: {
    USDT: "0x...", // USDT testnet en Mumbai
    REAL_ESTATE_INVESTMENT: "0x...", // Tu contrato en Mumbai testnet
  },
  [CHAIN_CONFIGS.bsc.chainId]: {
    USDT: "0x55d398326f99059fF775485246999027B3197955",
    REAL_ESTATE_INVESTMENT: "0x...", // Tu contrato en BSC
  },
}

// Configuración de proveedores de login social
export const LOGIN_PROVIDERS = {
  google: {
    name: "Google",
    verifier: "google",
    typeOfLogin: "google",
    clientId: "YOUR_GOOGLE_CLIENT_ID", // Opcional: para personalizar
  },
  facebook: {
    name: "Facebook",
    verifier: "facebook",
    typeOfLogin: "facebook",
    clientId: "YOUR_FACEBOOK_CLIENT_ID", // Opcional: para personalizar
  },
  twitter: {
    name: "Twitter",
    verifier: "twitter",
    typeOfLogin: "twitter",
    clientId: "YOUR_TWITTER_CLIENT_ID", // Opcional: para personalizar
  },
  discord: {
    name: "Discord",
    verifier: "discord",
    typeOfLogin: "discord",
    clientId: "YOUR_DISCORD_CLIENT_ID", // Opcional: para personalizar
  },
}
