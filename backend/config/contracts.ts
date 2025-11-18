/**
 * Contract addresses and configuration for AlphaHash backend
 * Update these after deploying contracts to Hedera testnet/mainnet
 */

export const HEDERA_CONTRACTS = {
  testnet: {
    // AutoSwap contract - UPDATE after deployment
    autoSwapLimitSafe: "0x77A2ACfa6229286e8a078b638e2C5596B6Fbc9de",
    
    // Oracle contracts
    mockPriceOracle: "0xD7eC4f7ADb9E58b5fc28BafbC18d636D671d6bba",
    
    // Hedera system contracts
    saucerSwapRouter: "0x0000000000000000000000000000000000004ac0",
    pythContract: "0xA2aa501b19aff244D90cc15a4Cf739D2725B5729",
  },
  mainnet: {
    // AutoSwap contract - UPDATE after mainnet deployment
    autoSwapLimitSafe: "",
    
    // Oracle contracts
    mockPriceOracle: "",
    
    // Hedera system contracts
    saucerSwapRouter: "0x0000000000000000000000000000000000004ac0",
    pythContract: "0xA2aa501b19aff244D90cc15a4Cf739D2725B5729",
  },
} as const;

export const TOKEN_ADDRESSES = {
  testnet: {
    USDC: {
      address: "0x00000000000000000000000000000000000014F5",
      symbol: "USDC",
      decimals: 6,
    },
    SAUCE: {
      address: "0x0000000000000000000000000000000000120f46",
      symbol: "SAUCE",
      decimals: 18,
    },
    WHBAR: {
      address: "0x0000000000000000000000000000000000003aD2",
      symbol: "WHBAR",
      decimals: 8,
    },
  },
  mainnet: {
    USDC: {
      address: "0x000000000000000000000000000000000006f89a",
      symbol: "USDC",
      decimals: 6,
    },
    SAUCE: {
      address: "0x00000000000000000000000000000000000cf7f0",
      symbol: "SAUCE",
      decimals: 18,
    },
    WHBAR: {
      address: "0x0000000000000000000000000000000000163b5a",
      symbol: "WHBAR",
      decimals: 8,
    },
  },
} as const;

export const PYTH_PRICE_IDS = {
  HBAR_USD: "0x3728e591097635310e6341af53db8b7ee42da9b3a8d918f9463ce9cca886dfbd",
  USDT_USD: "0x2b89b9dc8fdf9f34709a5b106b472f0f39bb6ca9ce04b0fd7f2e971688e2e53b",
} as const;

/**
 * Get contract addresses for current network
 */
export function getContractAddresses() {
  const network = (process.env.HEDERA_NETWORK || "testnet").toLowerCase();
  const isMainnet = network === "mainnet";
  
  return {
    contracts: isMainnet ? HEDERA_CONTRACTS.mainnet : HEDERA_CONTRACTS.testnet,
    tokens: isMainnet ? TOKEN_ADDRESSES.mainnet : TOKEN_ADDRESSES.testnet,
    priceIds: PYTH_PRICE_IDS,
  };
}

/**
 * Get AutoSwap contract address with env override support
 */
export function getAutoSwapAddress(): string {
  // Allow env override
  const envOverride = process.env.AUTOSWAP_CONTRACT_ADDRESS;
  if (envOverride) return envOverride;
  
  const { contracts } = getContractAddresses();
  return contracts.autoSwapLimitSafe;
}

/**
 * Get token info by symbol
 */
export function getTokenInfo(symbol: string) {
  const { tokens } = getContractAddresses();
  const upperSymbol = symbol.toUpperCase();
  
  if (upperSymbol === "USDC") return tokens.USDC;
  if (upperSymbol === "SAUCE") return tokens.SAUCE;
  if (upperSymbol === "WHBAR") return tokens.WHBAR;
  
  throw new Error(`Unsupported token: ${symbol}. Supported: USDC, SAUCE, WHBAR`);
}
